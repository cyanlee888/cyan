/* Simulated voice input for the advisor's existing message composer. */
(() => {
  'use strict';

  const mounted = new WeakMap();

  function mount(chat, {sendQuestion, getSource, getSuggestions, onModeChange}) {
    if (mounted.has(chat)) return mounted.get(chat);
    const record = chat.querySelector('[data-cc-voice-record]');
    const cancel = chat.querySelector('[data-cc-voice-cancel]');
    const finish = chat.querySelector('[data-cc-voice-finish]');
    const toggle = chat.querySelector('[data-cc-input-toggle]');
    const hint = chat.querySelector('[data-cc-input-hint]');
    const prompts = chat.querySelector('[data-cc-voice-prompts]');
    const input = chat.querySelector('.cc-compose input');
    let lastQuestion = '';

    function setMode(mode) {
      chat.dataset.ccInputMode = mode;
      const toggleLabel = mode === 'keyboard' ? 'Use voice input' : 'Use keyboard';
      toggle.setAttribute('aria-label', toggleLabel);
      toggle.title = toggleLabel;
      hint.textContent = mode === 'recording' ? 'Voice demo · Pick a sample or tap Done' : 'Suggested questions';
      onModeChange(mode);
    }

    function sampleLabels() {
      const cadence = 'We can study twice a week';
      const price = 'How much is it?';
      let suggestions = (getSuggestions() || []).filter(label => typeof label === 'string' && label.trim() && label !== lastQuestion);
      if (getSource() === 'plans') {
        if (!lastQuestion) suggestions = [cadence, price];
        else if (lastQuestion === cadence) suggestions = [price, ...suggestions];
      }
      if (!suggestions.length) {
        suggestions = ['How does a lesson work?', 'My child is a beginner'].filter(label => label !== lastQuestion);
      }
      return [...new Set(suggestions)].slice(0, 2);
    }

    function refresh(message) {
      if (typeof message === 'string') lastQuestion = message.trim();
      if (!chat.dataset.ccInputMode) return;
      const labels = sampleLabels();
      if (prompts.children.length === labels.length && labels.every((label, i) => prompts.children[i].textContent === label)) return;
      const hadFocus = prompts.contains(document.activeElement);
      prompts.replaceChildren(...labels.map(label => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'cc-voice-prompt';
        button.dataset.ccVoicePrompt = '';
        button.textContent = label;
        return button;
      }));
      if (hadFocus) prompts.firstElementChild?.focus({preventScroll:true});
    }

    function start() {
      setMode('voice');
      refresh('');
    }

    function stop() {
      delete chat.dataset.ccInputMode;
      onModeChange(null);
    }

    function appendTranscription(label) {
      const draft = input.value;
      const space = draft && !/\s$/.test(draft) ? ' ' : '';
      const addition = space + label;
      const room = input.maxLength < 0 ? addition.length : Math.max(0, input.maxLength - draft.length);
      input.value = draft + addition.slice(0, room);
      setMode('keyboard');
      input.dispatchEvent(new Event('input', {bubbles:true}));
      input.focus({preventScroll:true});
      input.setSelectionRange(input.value.length, input.value.length);
    }

    record.type = cancel.type = finish.type = toggle.type = 'button';
    record.addEventListener('click', () => {
      if (chat.dataset.ccInputMode !== 'voice') return;
      setMode('recording');
      finish.focus({preventScroll:true});
    });
    cancel.addEventListener('click', () => {
      if (chat.dataset.ccInputMode !== 'recording') return;
      setMode('voice');
      record.focus({preventScroll:true});
    });
    finish.addEventListener('click', () => {
      if (chat.dataset.ccInputMode !== 'recording') return;
      const sample = prompts.firstElementChild;
      if (sample) appendTranscription(sample.textContent);
    });
    toggle.addEventListener('click', () => {
      const mode = chat.dataset.ccInputMode;
      if (!mode) return;
      if (mode === 'keyboard') {
        setMode('voice');
      } else {
        setMode('keyboard');
        input.focus({preventScroll:true});
      }
    });
    prompts.addEventListener('click', event => {
      const button = event.target.closest('[data-cc-voice-prompt]');
      const mode = chat.dataset.ccInputMode;
      if (!button || !mode) return;
      const label = button.textContent;
      if (mode === 'recording') {
        appendTranscription(label);
      } else {
        sendQuestion(label);
      }
    });

    const api = {start, stop, refresh};
    mounted.set(chat, api);
    return api;
  }

  window.CCAdvisorVoice = {mount};
})();
