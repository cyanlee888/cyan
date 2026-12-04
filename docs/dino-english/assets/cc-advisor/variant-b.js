/* Plan B adds Max to the native onboarding questions. The app owns every route and answer. */
(() => {
  'use strict';

  const steps = new Map([
    ['screen-operator', 'operator'], ['screen-name', 'name'], ['screen-age', 'age'],
    ['screen-placement', 'placement'], ['screen-goal-value', 'goal']
  ]);
  const wave = 'assets/v220/parent-journey/max-wave.png';
  const portrait = 'assets/teacher-max.png';
  const greetingPoster = 'assets/v220/parent-journey/max-first-lesson/poster.png';
  const coachFrames = 'assets/cc-advisor/max-coach-mouth.png';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let device, frame, welcome, flight, questionScreen;
  let questionAudio = null;
  let registrationPending = false;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function teacherImage(src, className) {
    const image = element('img', className);
    image.alt = '';
    image.src = src;
    image.draggable = false;
    return image;
  }

  function coach(screen, step) {
    if (screen.querySelector('.cc-coach-prompt')) return;
    const title = screen.querySelector('.scroll-body h1.title');
    if (!title) return;
    const hint = title.nextElementSibling?.matches('p.hint') ? title.nextElementSibling : null;
    const heldFocus = document.activeElement === title;
    const prompt = element('div', 'cc-coach-prompt');
    const copy = element('div', 'cc-coach-copy');
    const figure = element('div', 'cc-coach-portrait');
    figure.setAttribute('aria-hidden', 'true');
    const frames = element('span', 'cc-coach-frames');
    figure.append(teacherImage(portrait), frames);
    title.before(prompt);
    // Keep the original heading and hint. Native wording, IDs and ARIA references stay live.
    title.classList.add('cc-coach-question');
    copy.append(title);
    if (hint) copy.append(hint);
    prompt.append(copy, figure);
    screen.dataset.ccCoachStep = step;
    screen.classList.add('cc-coached');
    if (heldFocus) title.focus({preventScroll:true});
  }

  function stopFlight() {
    if (!flight) return;
    const {animation, image, screen} = flight;
    flight = null;
    animation.cancel();
    image.remove();
    screen.classList.remove('cc-coach-moves');
  }

  function stopQuestionAudio() {
    if (!questionAudio) return;
    const {audio, prompt} = questionAudio;
    questionAudio = null;
    audio.pause();
    prompt.removeAttribute('data-cc-speaking');
  }

  function speakQuestion(screen) {
    if (document.hidden || screen !== questionScreen || !screen?.classList.contains('active')) return;
    const prompt = screen.querySelector('.cc-coach-prompt');
    const step = steps.get(screen.id);
    if (!prompt || !step) return;
    stopQuestionAudio();

    // Fixed recordings use a relationship word for the learner. Entered names stay on screen.
    const subject = !isParentVoice() ? 'self' : step === 'goal' && ageBandFor(profile.age) === '13+' ? 'teen' : 'child';
    const clip = step === 'operator' ? step : `${step}-${subject}`;
    const audio = new Audio(`assets/cc-advisor/max-onboarding/${clip}.mp3`);
    const request = {audio, prompt};
    questionAudio = request;
    const finish = () => { if (questionAudio === request) stopQuestionAudio(); };
    audio.onplaying = () => {
      if (questionAudio !== request) { audio.pause(); return; }
      prompt.setAttribute('data-cc-speaking', '');
    };
    audio.onended = audio.onerror = finish;
    audio.play().catch(finish);
  }

  function welcomeAvatarBounds(layer, image) {
    const canvas = layer.querySelector('.pj-max-actor.is-ready canvas');
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      // Same 576-square crop as the question avatar, in the PAG's 1440-square coordinates.
      return {left:rect.left + rect.width * 432 / 1440,top:rect.top + rect.height * 150 / 1440,
        width:rect.width * 576 / 1440,height:rect.height * 576 / 1440};
    }
    const rect = image.getBoundingClientRect();
    const size = rect.width * .51;
    return {left:rect.left + rect.width * .54 - size / 2,top:rect.top + rect.height * .25 - size / 2,
      width:size,height:size};
  }

  function flyToCorner(from, screen) {
    const destination = screen.querySelector('.cc-coach-portrait');
    if (!destination?.animate || reducedMotion.matches) return false;
    const to = destination.getBoundingClientRect();
    if (!from.width || !from.height || !to.width || !to.height) return false;
    const bounds = device.getBoundingClientRect();
    const sx = bounds.width / device.offsetWidth || 1;
    const sy = bounds.height / device.offsetHeight || 1;
    const ratio = Math.min(to.width / from.width, to.height / from.height);
    const dx = (to.left + (to.width - from.width * ratio) / 2 - from.left) / sx;
    const dy = (to.top + (to.height - from.height * ratio) / 2 - from.top) / sy;
    const copy = destination.cloneNode(true);
    copy.classList.add('cc-intro-flight');
    Object.assign(copy.style, {
      position:'absolute', pointerEvents:'none', transformOrigin:'top left',
      left:(from.left - bounds.left) / sx - device.clientLeft + device.scrollLeft + 'px',
      top:(from.top - bounds.top) / sy - device.clientTop + device.scrollTop + 'px',
      width:from.width / sx + 'px', height:from.height / sy + 'px'
    });
    device.append(copy);
    screen.classList.add('cc-coach-moves');
    const animation = copy.animate([{transform:'none'}, {transform:'translate(' + dx + 'px,' + dy + 'px) scale(' + ratio + ')'}], {
      duration:420, easing:'cubic-bezier(.32,.02,.22,1)', fill:'forwards'
    });
    flight = {image:copy, screen, animation};
    animation.onfinish = () => {
      stopFlight();
      speakQuestion(screen);
    };
    return true;
  }

  function mountTeacherMotion(stage, {className, asset, width, height = width}) {
    const frameTime = 1000 / 24;
    const canvas = element('canvas', className);
    canvas.width = width;
    canvas.height = height;
    canvas.setAttribute('aria-hidden', 'true');
    const context = canvas.getContext('2d');
    stage.append(canvas);

    const frames = new Image();
    let frameRequest = 0, decoded;

    function prepare() {
      if (reducedMotion.matches) return;
      if (!decoded) {
        frames.src = 'assets/cc-advisor/' + asset;
        decoded = frames.decode().then(() => true, () => false);
      }
      return decoded;
    }

    function stop() {
      cancelAnimationFrame(frameRequest);
      frameRequest = 0;
      stage.removeAttribute('data-cc-motion-playing');
    }

    function play({started = performance.now(), holdLast = false, loop = false} = {}) {
      stop();
      prepare();
      const columns = frames.naturalWidth / width;
      const rows = frames.naturalHeight / height;
      if (reducedMotion.matches || !context || !frames.complete ||
          !columns || !rows || !Number.isInteger(columns) || !Number.isInteger(rows)) return 0;
      const frameCount = columns * rows;
      const duration = frameCount * frameTime;
      if (canvas.parentNode !== stage) stage.append(canvas);
      let lastFrame = -1;
      function draw(now) {
        const elapsed = now - started;
        if (!canvas.isConnected || (!loop && !holdLast && elapsed >= duration)) { stop(); return; }
        const time = loop ? elapsed % duration : elapsed;
        const frame = Math.min(frameCount - 1, Math.max(0, Math.floor(time / frameTime)));
        if (frame !== lastFrame) {
          context.clearRect(0, 0, width, height);
          context.drawImage(frames, frame % columns * width, Math.floor(frame / columns) * height, width, height, 0, 0, width, height);
          lastFrame = frame;
        }
        if (loop || !holdLast || frame < frameCount - 1) frameRequest = requestAnimationFrame(draw);
      }
      draw(performance.now());
      stage.setAttribute('data-cc-motion-playing', '');
      return duration;
    }

    reducedMotion.addEventListener('change', stop);
    return {prepare, play, stop, destroy() {
      stop();
      reducedMotion.removeEventListener('change', stop);
      canvas.remove();
    }};
  }

  function mountAdvisorPortrait(stage, portrait) {
    const motion = mountTeacherMotion(stage, {className:'cc-advisor-motion', asset:'max-advisor-reply.webp', width:320});
    // The still and the talking frames share a crop from Max's original PAG.
    const poster = new Image();
    poster.onload = () => { portrait.src = poster.src; };
    return {...motion, prepare() {
      if (!poster.src) poster.src = 'assets/cc-advisor/max-advisor-rest.webp';
      return motion.prepare();
    }, destroy() {
      poster.onload = null;
      motion.destroy();
    }};
  }

  function mountInvitePortrait(stage) {
    return mountTeacherMotion(stage, {className:'cc-invite-motion', asset:'max-class-speech.webp', width:288, height:340});
  }

  function containedTeacherBounds(image, bottomAligned = false) {
    if (!image?.naturalWidth) return null;
    const box = image.getBoundingClientRect();
    const scale = Math.min(box.width / image.naturalWidth, box.height / image.naturalHeight);
    if (!scale) return null;
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    return {left:box.left + (box.width - width) / 2,
      top:box.top + (box.height - height) * (bottomAligned ? 1 : .5), width, height};
  }

  function mountClassCue(visual, button) {
    const motion = mountTeacherMotion(visual, {className:'cc-class-teacher-motion', asset:'max-class-speech.webp', width:288, height:340});
    const restPose = new Image();
    let image = null, animation = null;
    const isVisible = () => !document.hidden && button.getClientRects().length > 0;

    function prepare() {
      if (getTeacher().id !== 'max' || reducedMotion.matches) return;
      if (!restPose.src) restPose.src = 'assets/cc-advisor/max-class-rest.webp';
      return motion.prepare();
    }

    function clearFlight() {
      animation?.cancel();
      animation = null;
      image?.remove();
      image = null;
      visual.removeAttribute('data-cc-max-moving');
    }

    function stop() {
      clearFlight();
      window.CCMaxVoice.stop(visual);
    }

    function speakCue() {
      if (!isVisible()) return;
      window.CCMaxVoice.play(visual, 'max-home-class-cue', {
        onPlaying() {
          if (!isVisible() || getTeacher().id !== 'max') return;
          visual.setAttribute('data-cc-max-speaking', '');
          const started = performance.now();
          const render = () => {
            if (!visual.hasAttribute('data-cc-max-speaking') || !isVisible() || getTeacher().id !== 'max') return 0;
            const duration = motion.play({started, holdLast:true});
            const still = visual.querySelector(':scope > img');
            if (duration && restPose.naturalWidth && still) still.src = restPose.src;
            return duration;
          };
          if (!render()) prepare()?.then(ready => { if (ready) render(); });
        },
        onStop() {
          visual.removeAttribute('data-cc-max-speaking');
          motion.stop();
        }
      });
    }

    function returnToClass(teacher, navigate) {
      stop();
      const from = containedTeacherBounds(teacher);
      navigate();
      const maxIsClassTeacher = getTeacher().id === 'max';
      const to = maxIsClassTeacher ? containedTeacherBounds(visual.querySelector('img'), true)
        : button.querySelector('img').getBoundingClientRect();
      if (!from || !to?.width || !to.height || reducedMotion.matches || !teacher.animate || !isVisible()) {
        speakCue();
        return;
      }
      const ratio = Math.min(to.width / from.width, to.height / from.height);
      const dx = to.left + (to.width - from.width * ratio) / 2 - from.left;
      const dy = to.top + (to.height - from.height * ratio) / 2 - from.top;
      image = teacher.cloneNode();
      image.className = 'cc-class-max-flight';
      Object.assign(image.style, {left:from.left + 'px', top:from.top + 'px',
        width:from.width + 'px', height:from.height + 'px', transformOrigin:'top left'});
      document.body.append(image);
      if (maxIsClassTeacher) visual.setAttribute('data-cc-max-moving', '');
      animation = image.animate([{transform:'none'}, {
        transform:`translate(${dx}px, ${dy}px) scale(${ratio})`, opacity:maxIsClassTeacher ? 1 : .15
      }], {duration:520, easing:'cubic-bezier(.3,.05,.25,1)', fill:'forwards'});
      animation.onfinish = () => {
        clearFlight();
        speakCue();
      };
    }

    window.addEventListener('pagehide', stop);
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
    return {prepare, returnToClass, stop};
  }

  function dismissWelcome(continueHere) {
    if (!welcome) return;
    const {layer, image, screen, previousInert} = welcome;
    welcome = null;
    const from = welcomeAvatarBounds(layer, image);
    window.V220_MAX_ENTRY?.stop(layer);
    layer.remove();
    screen.inert = previousInert;
    screen.classList.remove('cc-intro-covered');
    if (continueHere && screen.classList.contains('active')) {
      if (!flyToCorner(from, screen)) speakQuestion(screen);
      screen.querySelector('.cc-coach-question')?.focus({preventScroll:true});
    }
  }

  function introduce(screen) {
    const layer = element('section', 'cc-intro');
    layer.id = 'cc-b-welcome';
    layer.setAttribute('role', 'dialog');
    layer.setAttribute('aria-modal', 'true');
    layer.setAttribute('aria-labelledby', 'cc-intro-title');
    layer.setAttribute('aria-describedby', 'cc-intro-description');
    const scene = element('div', 'cc-intro-scene');
    const image = teacherImage(wave, 'cc-intro-max');
    const motion = element('div', 'cc-intro-motion');
    motion.dataset.maxEntry = '';
    motion.dataset.mediaState = 'loading';
    const actor = element('div', 'pj-max-actor');
    actor.setAttribute('aria-hidden', 'true');
    const canvas = element('canvas');
    canvas.width = canvas.height = 720;
    actor.append(teacherImage(greetingPoster), canvas);
    motion.append(actor);
    scene.append(image, motion);
    const copy = element('div', 'cc-intro-copy');
    const title = element('h2', '', 'Hi, I’m Max!');
    title.id = 'cc-intro-title';
    const description = element('p', '', 'I’ll be your child’s English teacher. Tell me a little about them so I can choose a starting point for their first lesson.');
    description.id = 'cc-intro-description';
    const start = element('button', 'cc-intro-start', 'Let’s get started');
    start.type = 'button';
    start.dataset.ccGetStarted = '';
    start.addEventListener('click', () => dismissWelcome(true));
    copy.append(title, description, start);
    layer.append(scene, copy);
    layer.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        dismissWelcome(true);
      } else if (event.key === 'Tab') {
        event.preventDefault();
        start.focus();
      }
    });
    welcome = {layer, image, screen, previousInert:screen.inert};
    screen.inert = true;
    screen.classList.add('cc-intro-covered');
    device.append(layer);
    start.focus({preventScroll:true});
    if (!reducedMotion.matches) {
      window.V220_MAX_ENTRY?.mount(layer, {
        isVisible:()=>layer.isConnected && screen.classList.contains('active') && frame.style.display !== 'none' && !document.hidden,
        audioPath:'assets/cc-advisor/max-hello.mp3',
        resetPoseOnEnd:true
      });
    }
  }

  function sync() {
    const active = frame.style.display === 'none' ? null : device.querySelector(':scope > .screen.active');
    if (welcome && welcome.screen !== active) dismissWelcome(false);
    if (flight && flight.screen !== active) stopFlight();
    const step = steps.get(active?.id);
    const nextQuestion = step ? active : null;
    const changed = nextQuestion !== questionScreen;
    if (changed) {
      stopQuestionAudio();
      questionScreen = nextQuestion;
    }
    if (!active || active.id === 'screen-welcome') {
      registrationPending = false;
      return;
    }
    if (!step) return;
    coach(active, step);
    if (registrationPending) {
      registrationPending = false;
      if (step === 'operator') {
        introduce(active);
        return;
      }
    }
    if (changed && !welcome && !flight) speakQuestion(active);
  }

  // Older demo builds wrote a separate guided route into browser history.
  function discardRetiredRoute() {
    const state = {...history.state};
    const url = new URL(location.href);
    // b-entry and b-schedule now describe real native pre-class pages for the advisor.
    const retired = ['b-intro', 'b-operator', 'b-name', 'b-age', 'b-placement', 'b-goal', 'b-loading', 'b-plan'];
    const origin = state.ccRoute?.origin;
    const oldFlow = 'ccBFlow' in state || 'ccBView' in state || !!origin?.companion;
    const guidedRoute = !origin?.native && (retired.includes(origin?.source) || oldFlow && origin?.source?.startsWith('b-'));
    const hashSource = url.hash.match(/^#(?:advisor-|cc-page-)(.+)$/)?.[1];
    const oldHash = url.hash.startsWith('#max-') || !origin?.native && (retired.includes(hashSource) || oldFlow && hashSource?.startsWith('b-'));
    if (!(oldFlow || guidedRoute || oldHash)) return;
    delete state.ccBFlow;
    delete state.ccBView;
    if (guidedRoute) delete state.ccRoute;
    else if (origin?.companion) {
      state.ccRoute = {...state.ccRoute, origin:{...origin}};
      delete state.ccRoute.origin.companion;
    }
    if (oldHash) url.hash = '';
    history.replaceState(state, '', url);
  }

  function start() {
    if (device) return;
    device = document.getElementById('device-portrait');
    frame = document.getElementById('wrap-portrait');
    profile.teacherId = 'max';
    demoState.marketRoute = 'other';
    document.body.classList.add('cc-variant-b');
    if (!reducedMotion.matches) {
      const sprite = new Image();
      sprite.addEventListener('load', () => {
        document.body.classList.add('cc-coach-media-ready');
      }, {once:true});
      sprite.src = coachFrames;
    }
    discardRetiredRoute();
    window.addEventListener('popstate', discardRetiredRoute);
    window.addEventListener('pagehide', stopQuestionAudio);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopQuestionAudio();
    });
    document.addEventListener('demo:account-registered', () => { registrationPending = true; });
    const observer = new MutationObserver(sync);
    for (const screen of device.querySelectorAll(':scope > .screen')) {
      observer.observe(screen, {attributes:true, attributeFilter:['class']});
    }
    observer.observe(frame, {attributes:true, attributeFilter:['style']});
    sync();
  }

  function previewIntro() {
    registrationPending = true;
    enterPortrait();
    showPortraitScreen('screen-operator');
    sync();
  }

  window.CCVariantB = {start, previewIntro, mountClassCue, mountAdvisorPortrait, mountInvitePortrait};
})();
