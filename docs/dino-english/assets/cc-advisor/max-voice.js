(() => {
  'use strict';

  const narrationRate = 1.15;
  let current = null;

  function stop(owner) {
    if (!current || (owner && current.owner !== owner)) return;
    const {audio, onStop, retry} = current;
    current = null;
    document.removeEventListener('click', retry);
    audio.pause();
    onStop?.();
  }

  function play(owner, clip, {onPlaying, onStop} = {}) {
    if (document.hidden) return;
    stop();
    const audio = new Audio(`assets/cc-advisor/${clip}.mp3`);
    audio.defaultPlaybackRate = narrationRate;
    audio.playbackRate = narrationRate;
    const request = {owner, audio, onStop, retry:() => start(false)};
    current = request;

    function finish() {
      if (current === request) stop(owner);
    }
    function start(canRetry) {
      if (current !== request) return;
      audio.play().catch(error => {
        if (current !== request) return;
        if (canRetry && error.name === 'NotAllowedError') {
          document.addEventListener('click', request.retry, {once:true});
        } else {
          finish();
        }
      });
    }
    audio.onplaying = () => {
      if (current === request) onPlaying?.();
    };
    audio.onended = audio.onerror = finish;
    start(true);
  }

  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  window.addEventListener('pagehide', () => stop());
  window.CCMaxVoice = {play, stop};
})();
