/* Simulated voice input for the advisor's existing message composer. */
(() => {
  'use strict';

  const mounted = new WeakMap();
  const recordingFailures = {
    interrupted: ['录音中断，可以再录一次。', 'Recording was interrupted. Please record again.'],
    'no-speech': ['没听清，可以再说一次。', 'I didn’t catch that. Please try again.'],
    transcription: ['语音暂时无法转成文字。', 'Your recording couldn’t be transcribed. Please try again.']
  };

  function mount(chat, {sendQuestion, getVoiceSample, getSuggestions, isBusy, onModeChange, onRecordingError, language, maxSuggestions = 2, recordingFailure}) {
    if (mounted.has(chat)) return mounted.get(chat);
    const record = chat.querySelector('[data-cc-voice-record]');
    const cancel = chat.querySelector('[data-cc-voice-cancel]');
    const finish = chat.querySelector('[data-cc-voice-finish]');
    const toggle = chat.querySelector('[data-cc-input-toggle]');
    const hint = chat.querySelector('[data-cc-input-hint]');
    const recordingHint = chat.querySelector('[data-cc-recording-hint]');
    const recordingRemaining = chat.querySelector('[data-cc-recording-remaining]');
    const prompts = chat.querySelector('[data-cc-voice-prompts]');
    const input = chat.querySelector('.cc-compose input');
    const zh = language === 'zh-CN';
    const recordingLimitSeconds = 30;
    let recordingDeadline = 0;
    let recordingTimer;
    let interruptionTimer;
    let nextFailure = Object.hasOwn(recordingFailures, recordingFailure) ? recordingFailure : null;

    if (recordingRemaining && zh) {
      chat.querySelector('[data-cc-recording-status]').textContent = '录音中…';
      recordingRemaining.setAttribute('aria-label', '录音剩余时长');
      cancel.textContent = '取消';
      cancel.setAttribute('aria-label', '取消录音');
      finish.textContent = '完成';
      finish.setAttribute('aria-label', '结束录音');
    }

    function clearRecordingTimer() {
      clearTimeout(recordingTimer);
      clearTimeout(interruptionTimer);
      recordingDeadline = 0;
    }

    function showRecordingError(code) {
      onRecordingError?.(code ? recordingFailures[code][zh ? 0 : 1] : '');
    }

    function updateRecordingTimer() {
      const millisecondsLeft = recordingDeadline - performance.now();
      if (millisecondsLeft <= 0) {
        finishRecording();
        return;
      }
      const secondsLeft = Math.ceil(millisecondsLeft / 1000);
      recordingRemaining.textContent = '0:' + String(secondsLeft).padStart(2, '0');
      recordingTimer = setTimeout(updateRecordingTimer, millisecondsLeft - (secondsLeft - 1) * 1000);
    }

    function refresh() {
      const mode = chat.dataset.ccInputMode;
      if (!mode) return;
      const labels = getSuggestions().slice(0, maxSuggestions);
      const busy = isBusy();
      record.disabled = busy;
      const recording = mode === 'recording';
      const recordingText = zh ? '模拟录音 · 完成后直接发送示例' : 'Voice demo · Done sends a sample';
      const recordingInPromptArea = recording && !recordingHint;
      hint.hidden = !labels.length && !recordingInPromptArea;
      hint.textContent = recordingInPromptArea ? recordingText : (zh ? '推荐问题' : 'Suggested questions');
      if (recordingHint) {
        recordingHint.hidden = !recording;
        recordingHint.textContent = recordingRemaining
          ? (zh ? '模拟录音 · 倒计时结束后自动发送示例' : 'Voice demo · Sends a sample when time runs out')
          : recordingText;
      }
      if (prompts.children.length !== labels.length || labels.some((label, i) => prompts.children[i].textContent !== label)) {
        const hadFocus = prompts.contains(document.activeElement);
        prompts.replaceChildren(...labels.map(label => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'cc-voice-prompt';
          button.dataset.ccVoicePrompt = '';
          button.textContent = label;
          return button;
        }));
        if (hadFocus && !labels.length) (mode === 'keyboard' ? input : record).focus({preventScroll:true});
      }
      const promptsLocked = busy || (recording && Boolean(recordingHint));
      for (const button of prompts.children) button.disabled = promptsLocked;
    }

    function setMode(mode) {
      if (mode !== 'recording') clearRecordingTimer();
      chat.dataset.ccInputMode = mode;
      const toggleLabel = mode === 'keyboard' ? 'Use voice input' : 'Use keyboard';
      toggle.setAttribute('aria-label', toggleLabel);
      toggle.title = toggleLabel;
      onModeChange(mode);
      refresh();
    }

    function start(mode) {
      showRecordingError();
      setMode(mode === 'keyboard' ? mode : 'voice');
    }

    function stop() {
      clearRecordingTimer();
      showRecordingError();
      delete chat.dataset.ccInputMode;
      onModeChange(null);
    }

    function finishRecording(transcription) {
      if (chat.dataset.ccInputMode !== 'recording') return;
      const failure = nextFailure;
      nextFailure = null;
      setMode('voice');
      showRecordingError(failure);
      const question = failure ? '' : (transcription ?? getVoiceSample())?.trim();
      if (question) sendQuestion(question);
      else record.focus({preventScroll:true});
    }

    record.addEventListener('click', () => {
      if (chat.dataset.ccInputMode !== 'voice' || isBusy()) return;
      showRecordingError();
      setMode('recording');
      if (recordingRemaining) {
        recordingDeadline = performance.now() + recordingLimitSeconds * 1000;
        updateRecordingTimer();
      }
      if (nextFailure === 'interrupted') interruptionTimer = setTimeout(finishRecording, 1500);
      finish.focus({preventScroll:true});
    });
    cancel.addEventListener('click', () => {
      if (chat.dataset.ccInputMode !== 'recording') return;
      setMode('voice');
      record.focus({preventScroll:true});
    });
    finish.addEventListener('click', () => finishRecording());
    toggle.addEventListener('click', () => {
      const mode = chat.dataset.ccInputMode;
      if (!mode) return;
      showRecordingError();
      if (mode === 'keyboard') setMode('voice');
      else {
        setMode('keyboard');
        input.focus({preventScroll:true});
      }
    });
    prompts.addEventListener('click', event => {
      const button = event.target.closest('[data-cc-voice-prompt]');
      const mode = chat.dataset.ccInputMode;
      if (!button || button.disabled || !mode || isBusy()) return;
      if (mode === 'recording') finishRecording(button.textContent);
      else {
        showRecordingError();
        sendQuestion(button.textContent);
      }
    });

    const api = {start, stop, refresh};
    mounted.set(chat, api);
    return api;
  }

  window.CCAdvisorVoice = {mount};
})();
