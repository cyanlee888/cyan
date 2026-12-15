/* Live Dino (Atmee). Loaded only when the page is opened with ?live=1.
 *
 * After the mic tap on home, the pre-made Dino greets as usual. Meanwhile this
 * asks our backend for a live session (about 15 to 20 seconds), joins its room,
 * and when the live Dino can talk, fades his video in at the spot where the
 * pre-made Dino stands on the talk screen. He is on only in the talk lobby:
 * opening a room or leaving the talk ends the session, and coming back to the
 * lobby starts a new one.
 *
 * In live mode the pre-made Dino is silent: his built-in browser voice is off
 * and his speech bubble is hidden, so the live Dino is the only one talking.
 *
 * The backend is backend/src/atmee/session-routes.ts: POST /api/session and
 * POST /api/session/<id>/end. This file never sees the Atmee key.
 *
 * The video frame is 384 x 672. Shown at left 89, top 0, 343 x 600 on the
 * 1280 x 600 stage, its background lines up with the meadow background B1,
 * which is shown behind him whatever place Dino was in on home.
 */
(function () {
  'use strict';
  var LK = window.LivekitClient;
  var talk = document.getElementById('talk');
  if (!LK || !talk) return;

  // The pre-made Dino talks with the browser's built-in voice. In live mode the
  // live Dino is the only voice, so that built-in voice is switched off: its
  // greeting, its "tap a picture" nudges and its goodbye would all talk over him.
  try {
    var synth = window.speechSynthesis;
    if (synth) { synth.cancel(); synth.speak = function () {}; }
  } catch (e) {}

  var css = document.createElement('style');
  css.textContent =
    '#liveDino{position:absolute;left:89px;top:0;width:343px;height:600px;z-index:6;opacity:0;pointer-events:none;' +
    'transition:opacity .6s;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 7%,#000 93%,transparent 100%);' +
    'mask-image:linear-gradient(to right,transparent 0,#000 7%,#000 93%,transparent 100%)}' +
    '#liveDino video{width:100%;height:100%;object-fit:fill;display:block}' +
    '#liveBg{position:absolute;left:0;top:0;width:1280px;height:600px;object-fit:cover;opacity:0;transition:opacity .6s;pointer-events:none}' +
    '#talk[data-live] #liveBg{opacity:1}' +
    '#talk[data-live] #liveDino{opacity:1}' +
    '#talk[data-live] #tdWrap{opacity:0}' +
    '#tdWrap{transition-property:left,opacity;transition-duration:0s,.6s}' +
    '#talk.ctx-lobby #bubble{display:none}' +
    '#liveNote{position:absolute;left:50%;top:10px;transform:translateX(-50%);z-index:20;font:600 13px/1.3 system-ui,sans-serif;' +
    'background:rgba(20,24,48,.72);color:#fff;padding:6px 12px;border-radius:999px;pointer-events:none;white-space:nowrap}' +
    '#liveNote.tap{pointer-events:auto;cursor:pointer;background:#ff8a3d}' +
    '#liveNote:empty{display:none}';
  document.head.appendChild(css);

  var box = document.createElement('div');
  box.id = 'liveDino';
  var video = document.createElement('video');
  video.autoplay = true; video.playsInline = true; video.muted = true;
  box.appendChild(video);
  var audio = document.createElement('audio');
  audio.autoplay = true;
  box.appendChild(audio);
  var note = document.createElement('div');
  note.id = 'liveNote';
  // The live Dino was built standing on the meadow (B1), so the talk screen shows the meadow while he is on.
  var bg = document.createElement('img');
  bg.id = 'liveBg'; bg.alt = ''; bg.src = 'assets/B1.jpg';
  var tbg = document.getElementById('tbg');
  tbg.parentNode.insertBefore(bg, tbg.nextSibling);
  talk.appendChild(box);
  talk.appendChild(note);

  var room = null, sessionId = null, run = 0, starting = false, mic = null, t0 = 0, resume = null;
  function say(text, tap) { note.textContent = text || ''; note.classList.toggle('tap', !!tap); }
  function log() { try { console.log.apply(console, ['[live-dino]'].concat([].slice.call(arguments))); } catch (e) {} }
  function secs() { return ((Date.now() - t0) / 1000).toFixed(1) + ' s'; }
  note.addEventListener('click', function () { if (resume) resume(); });

  var MESSAGES = {
    too_soon: 'Wait a few seconds, then try again',
    deployment_in_progress: 'Live Dino is updating. Try again shortly',
    avatar_busy: 'Dino is talking with someone else right now',
    no_capacity: 'Dino is waking up; try again in a minute',
    insufficient_credits: 'Out of Atmee credits',
    api_key_spend_cap_reached: 'Today\'s spend cap is used up',
    concurrent_session_limit: 'Too many talks at once',
    mic_denied: 'The microphone is not allowed for this page',
    arrival_timeout: 'Dino did not arrive',
  };

  function endOnServer(id) {
    if (!id) return;
    try { fetch('/api/session/' + id + '/end', { method: 'POST', keepalive: true }).catch(function () {}); } catch (e) {}
  }

  function stop(why) {
    run++;
    starting = false;
    talk.removeAttribute('data-live');
    say('');
    resume = null;
    var id = sessionId; sessionId = null;
    if (room) { try { Promise.resolve(room.disconnect()).catch(function () {}); } catch (e) {} room = null; }
    if (mic) { mic.getTracks().forEach(function (t) { t.stop(); }); mic = null; }
    video.srcObject = null; audio.srcObject = null;
    if (id) { endOnServer(id); log('ended', id, why || ''); }
  }

  async function start() {
    if (room || sessionId || starting) return;
    starting = true;
    var my = ++run;
    t0 = Date.now();
    say('Live Dino is on his way…');
    // Ask for the microphone inside the tap, while the browser still allows it.
    var stream = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    } catch (e) { log('mic refused', e && e.name); }
    if (my !== run) { if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); return; }
    mic = stream;

    var res, body;
    try {
      res = await fetch('/api/session', { method: 'POST' });
      body = await res.json().catch(function () { return {}; });
    } catch (e) {
      if (my === run) { log('start failed', e); stop('network'); say('Could not reach the server'); }
      return;
    }
    if (my !== run) {
      if (res.status === 201) endOnServer(body && body.sessionId);
      return;
    }
    starting = false;
    if (res.status !== 201) {
      log('start refused', res.status, body && body.error);
      stop('refused');
      say(MESSAGES[body && body.error] || ('Live Dino is not available (' + ((body && body.error) || res.status) + ')'));
      return;
    }
    sessionId = body.sessionId;
    log('session ready after', secs(), sessionId);

    var r = new LK.Room({ adaptiveStream: true, dynacast: true });
    room = r;
    var live = false;
    function reportAudio() {
      if (my !== run) return;
      if (!r.canPlaybackAudio) {
        resume = function () { r.startAudio().then(reportAudio, reportAudio); };
        say('Tap here to hear Dino', true);
        return;
      }
      resume = null;
      if (live) say(mic ? '' : "Dino can't hear you: the microphone is not allowed for this page");
      else say('Live Dino is on his way…');
    }
    function goLive() {
      if (live || my !== run) return;
      live = true;
      log('live after', secs());
      talk.setAttribute('data-live', '1');
      reportAudio();
    }
    r.on(LK.RoomEvent.TrackSubscribed, function (track) {
      if (my !== run) return;
      if (track.kind === LK.Track.Kind.Video) {
        video.addEventListener('playing', function () { if (my === run) { log('video playing after', secs()); goLive(); } }, { once: true });
        track.attach(video);
      } else if (track.kind === LK.Track.Kind.Audio) {
        track.attach(audio);
        log('voice arrived after', secs());
      }
    });
    r.on(LK.RoomEvent.AudioPlaybackStatusChanged, reportAudio);
    r.on(LK.RoomEvent.Disconnected, function (reason) {
      if (my !== run) return;
      log('room closed', reason);
      stop('disconnected');
      var stopped = run;
      say('Live Dino has gone; the talk time is up');
      setTimeout(function () { if (run === stopped) say(''); }, 4000);
    });
    try {
      await r.connect(body.serverUrl, body.userToken);
      if (my !== run) return;
      await r.startAudio().catch(function () {});
      if (my !== run) return;
      if (stream) await r.localParticipant.publishTrack(stream.getAudioTracks()[0], { source: LK.Track.Source.Microphone });
      if (my !== run) return;
      log(stream ? 'joined and microphone on after' : 'joined WITHOUT a microphone after', secs());
    } catch (e) {
      log('join failed', e);
      if (my === run) { stop('join failed'); say('Could not join Dino\'s room'); }
      return;
    }
    setTimeout(function () { if (my === run && !live) { stop('arrival timeout'); say(MESSAGES.arrival_timeout); } }, 90000);
  }

  // Follow the demo's own pages. The live Dino is on only in the talk lobby:
  // the talk screen is showing and no room (book, song, cartoon, game) is open.
  // Opening a room or leaving the talk ends the session, so nothing is billed
  // and he can't talk over a book or a song. Coming back to the lobby starts a
  // new session; the pre-made Dino covers the wait.
  var wasOn = false, pending = 0;
  function check() {
    var on = !talk.hidden && talk.classList.contains('ctx-lobby');
    if (on === wasOn) return;
    wasOn = on;
    clearTimeout(pending);
    if (!on) { stop(talk.hidden ? 'left the talk' : 'a room opened'); return; }
    // Wait a moment before starting: walking back from a room rebuilds the lobby.
    pending = setTimeout(function () { if (wasOn) start(); }, 400);
  }
  new MutationObserver(check).observe(talk, { attributes: true, attributeFilter: ['hidden', 'class'] });
  addEventListener('pagehide', function () { clearTimeout(pending); stop('page hidden'); });

  window.liveDino = { start: start, stop: stop };
  log('ready');
})();
