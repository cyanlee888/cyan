(() => {
  const foods = {
    apple: ['apple slices', /apple|蘋果|苹果/i],
    strawberries: ['strawberries', /strawberr|草莓/i],
    sandwich: ['a sandwich', /sandwich|三明治/i],
    banana: ['a banana', /banana|香蕉/i],
    watermelon: ['watermelon', /watermelon|西瓜/i],
    crackers: ['crackers', /cracker|餅乾|饼干/i],
  };
  const backgrounds = ['01-garden-gate', '02-snack-table', '03-meadow', '04-picnic-plates'];
  const openings = [
    'I brought a picnic blanket. Will you come with me?',
    'What looks good to you?',
    'There’s our blanket! What can you see from here?',
    'Two plates! One for you and one for me. What should I have?',
  ];
  const prompts = [
    'Look at that basket. Shall we take it?',
    'Would you like apple slices or strawberries?',
    'I can see a big tree. Shall we look down at our picnic?',
    'I like little sandwiches. Shall we put one on my plate?',
  ];
  const onward = [
    'Let’s see what we can pack.', 'Let’s find our picnic spot.',
    'Let’s look at our picnic.', 'I’d like a little sandwich. Let’s fill our plates.',
  ];
  const next = /^(?:next|yes|okay|ok|let.?s go|go on|show me|i.m ready|繼續|继续|好)[.! ]*$/i;
  const skip = /^(?:skip|skip it|no thanks|i.m done|跳過|跳过)[.! ]*$/i;
  const ready = /^(?:ready to eat|i.m ready to eat|let.?s eat|done|all done|that.s enough)[.! ]*$/i;
  const allFoods = /^(?:(?:(?:i (?:want|choose|would like)|can i (?:have|try)|let.s try)\s+)?(?:all(?: (?:of them|the foods|six(?: foods)?))?|everything|a little of everything)(?:,? please)?|(?:我)?(?:想)?(?:全都要|都要|要全部))[.!?。！ ]*$/i;
  const noFood = /^(?:none|nothing(?: for me)?|no food(?: for me)?|i (?:don.t want (?:anything|any food)|want nothing)|(?:我)?(?:什么|什麼)?(?:都)?不(?:想)?要(?:吃|食物)?)[.!?。！ ]*$/i;
  const decline = /^(?:no|no,? thanks|no,? thank you|不用(?:了)?|不要(?:了)?)[.!?。！ ]*$/i;
  const acceptShare = /^(?:please|share a sandwich|yes,? please|可以|好啊|好呀)[.!?。！ ]*$/i;
  const keepAll = /^(?:i (?:want to|will|.ll) keep (?:everything|it all)|i don.t want to share|no sharing|我想自己吃|我不想分享)[.!?。！ ]*$/i;
  const half = /\b(?:share|split|half|each)\b|一半|分一半|一起吃|分享/i;
  const recipients = [
    ['Mom', /\b(?:mom|mum|mother)\b|妈妈|媽媽/i],
    ['Dad', /\b(?:dad|father)\b|爸爸/i],
    ['your friend', /\b(?:friend|buddy)\b|朋友/i],
    ['your sister', /\bsister\b|姐姐|妹妹/i],
    ['your brother', /\bbrother\b|哥哥|弟弟/i],
    ['you', /\b(?:for me|to me|i.ll keep|i keep|my plate)\b|给我|給我|我自己/i],
    ['Dino', /\b(?:dino|for you|to you|with you|your plate)\b|给你|給你/i],
  ];
  const plateLimit = Object.keys(foods).length;
  const foodList = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });
  window.DinoPicnic = function openPicnic(host, assets, dinoImage, speak, onBack, tester) {
    let page = 0;
    let choice = null;
    let selection = null;
    const served = [];
    const shares = new Map();
    let sandwichOffer = false;
    let splitDinoSandwich = false;
    let turns = 0;
    let prompted = false;
    let ended = false;
    let active = true;
    let timer;
    let revision = 0;
    let recognizer;
    let listening = false;
    let speechPage = -1;

    host.innerHTML = `<div class="picnic-stage">
      <img class="picnic-background" alt="">
      <img class="picnic-dino" alt="Dino">
      <button class="picnic-dino-drop" type="button" aria-label="Put selected food on Dino’s plate" disabled></button>
      <button class="picnic-child-drop" type="button" aria-label="Put selected food on your plate" disabled></button>
      <div class="picnic-food"></div>
      <button class="picnic-back" type="button" aria-label="Back to islands"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <button class="picnic-ready" type="button" aria-label="Ready to eat" hidden><svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="m4 12 5 5L20 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    </div>`;
    tester.hidden = false;
    tester.innerHTML = `<div class="picnic-tools"><strong>Picnic tester</strong>
      <div class="picnic-pages" aria-label="Jump to page">
        ${['Gate','Food','Meadow','Plates','Serve','Share'].map((name,i)=>`<button type="button" data-page-index="${i}">${i+1} · ${name}</button>`).join('')}
      </div>
      <button class="picnic-reset" type="button">Restart</button></div>
      <div class="picnic-dialogue" role="status"></div>
      <div class="picnic-drag-hint" hidden></div>
      <div class="picnic-demo"><form>
        <input id="picnic-reply" aria-label="Child’s reply" autocomplete="off" maxlength="180" placeholder="Type a reply as the child">
        <button type="submit">Send</button>
        <button class="picnic-mic" type="button" aria-pressed="false">Test voice</button>
        <button class="picnic-no-food" type="button" hidden>No food for me</button>
        <span class="picnic-share-actions" hidden>
          <button class="picnic-accept-share" type="button">Yes, please</button>
          <button class="picnic-decline-share" type="button">No, thanks</button>
        </span>
        <button class="picnic-finish" type="button" hidden>All done</button>
      </form><div class="picnic-mic-status" aria-live="polite"></div></div>
      <button class="picnic-exit" type="button" hidden>Back to islands</button>`;
    const pick = (selector) => host.querySelector(selector) || tester.querySelector(selector);
    const pages = tester.querySelectorAll('[data-page-index]');
    function jump(index, reset = false) {
      interrupt();
      if (recognizer) {
        recognizer.onresult = recognizer.onend = recognizer.onerror = null;
        recognizer.abort();
        recognizer = null;
      }
      setListening(false);
      if (reset || index < 4 || ended || choice === 'none' && index === 4) {
        choice = null;
        served.length = 0;
        shares.clear();
        splitDinoSandwich = false;
      }
      ended = sandwichOffer = false;
      input.value = voiceStatus.textContent = '';
      transcript.hidden = mic.hidden = false;
      pick('.picnic-exit').hidden = pick('.picnic-share-actions').hidden = pick('.picnic-finish').hidden = true;
      openPage(index);
    }
    pages.forEach((button,i) => { button.onclick = () => jump(i); });
    pick('.picnic-reset').onclick = () => jump(0,true);
    const board = pick('.picnic-stage');
    const body = pick('.picnic-food');
    const caption = pick('.picnic-dialogue');
    const mic = pick('.picnic-mic');
    const transcript = pick('.picnic-demo');
    const input = pick('#picnic-reply');
    const voiceStatus = pick('.picnic-mic-status');
    const { dinoPlate, childPlate } = assets.positions;
    const dinoTarget = pick('.picnic-dino-drop');
    const childTarget = pick('.picnic-child-drop');
    dinoTarget.style.cssText = `left:${dinoPlate.x * 100}%;top:${(dinoPlate.y + .027) * 100}%`;
    childTarget.style.cssText = `left:${childPlate.x * 100}%;top:${(childPlate.y + .027) * 100}%`;
    dinoTarget.onclick = () => placeSelected('Dino');
    childTarget.onclick = () => placeSelected('child');
    pick('.picnic-dino').src = dinoImage;
    pick('.picnic-back').onclick = onBack;
    pick('.picnic-exit').onclick = onBack;
    pick('.picnic-ready').onclick = () => moveOn('Let’s tuck in!');
    pick('.picnic-no-food').onclick = skipFood;
    pick('.picnic-accept-share').onclick = () => answerSandwichOffer(true);
    pick('.picnic-decline-share').onclick = () => answerSandwichOffer(false);
    pick('.picnic-finish').onclick = () => finishVisit();

    function interrupt() {
      clearTimeout(timer);
      revision += 1;
      window.speechSynthesis?.cancel();
    }

    function afterLine(line, callback) {
      interrupt();
      const current = revision;
      caption.textContent = line;
      const voice = speak(line);
      const finish = () => {
        if (!active || current !== revision) return;
        clearTimeout(timer);
        revision += 1;
        callback?.();
      };
      if (voice) voice.addEventListener('end', finish, { once: true });
      if (callback) timer = setTimeout(finish, Math.min(8500, Math.max(1250, line.length * 65)));
    }

    function waitForReply() {
      if (listening || document.activeElement === input || ended || page > 3) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!active || listening || document.activeElement === input) return;
        if (prompted) {
          moveOn(onward[page]);
        } else {
          prompted = true;
          afterLine(prompts[page], waitForReply);
        }
      }, 18000);
    }

    function moveOn(line) {
      afterLine(line, () => {
        if (!listening) openPage(page + 1);
      });
    }

    function openPage(index) {
      page = index;
      selection = null;
      turns = 0;
      prompted = false;
      board.dataset.page = `${page + 1}`;
      pages.forEach((button,i) => button.setAttribute('aria-pressed', String(i === page)));
      const background = backgrounds[Math.min(index, 3)];
      pick('.picnic-background').src = assets.backgrounds[background];
      renderFood();
      if (page < 4) afterLine(openings[page], waitForReply);
      if (page === 4) {
        if (choice === 'none') {
          moveOn('Okay. Let’s sit down together.');
          return;
        }
        const invitation = choice === 'all' ? 'Let’s try a little of everything! Drag a food to either plate.' :
          choice ? `Can you drag ${foods[choice][0]} to one of our plates?` :
          'Choose a food and drag it to either plate.';
        afterLine(invitation);
      }
      if (page === 5) beginSharing();
    }

    function skipFood() {
      if (page !== 4) return;
      choice = 'none';
      selection = null;
      for (let i = served.length - 1; i >= 0; i--) {
        if (!shares.has(served[i])) served.splice(i, 1);
      }
      renderFood();
      moveOn('Okay. Let’s sit down together.');
    }

    function beginSharing() {
      sandwichOffer = !served.length || choice === 'none';
      pick('.picnic-share-actions').hidden = !sandwichOffer;
      pick('.picnic-finish').hidden = sandwichOffer;
      if (sandwichOffer) {
        afterLine('Would you like half of my sandwich? We can share it.');
        return;
      }
      const recap = shares.size ? 'We filled our picnic plates together!' :
        served.length === plateLimit ? 'A little of everything for you, and a sandwich for me!' :
        served.length === 1 && served[0] === 'sandwich' ? 'Two little sandwiches. One for you and one for me!' :
          `You chose ${foodList.format(served.map((food) => foods[food][0]))}. I chose a sandwich.`;
      afterLine(`${recap} You can drag food to my plate, or tell me who it’s for.`);
    }

    function answerSandwichOffer(yes) {
      if (!sandwichOffer || ended) return;
      sandwichOffer = false;
      pick('.picnic-share-actions').hidden = true;
      if (!yes) {
        finishVisit('Of course. We can just sit together. I liked coming here with you!');
        return;
      }
      splitDinoSandwich = true;
      renderFood();
      pick('.picnic-finish').hidden = false;
      afterLine('Here’s half for you, and I’ll keep half. One for you, one for me!');
    }

    function finishVisit(message = 'I liked having a picnic with you. See you on our next island!') {
      if (ended) return;
      ended = true;
      selection = null;
      afterLine(message);
      pick('.picnic-exit').hidden = false;
      pick('.picnic-finish').hidden = true;
      pick('.picnic-share-actions').hidden = true;
      mic.hidden = true;
      transcript.hidden = true;
      renderFood();
    }

    function shareReply(line) {
      if (sandwichOffer) {
        if (skip.test(line) || noFood.test(line) || decline.test(line) || ready.test(line) ||
            /\b(?:no|don.t|not)\b|不/i.test(line)) answerSandwichOffer(false);
        else if (next.test(line) || acceptShare.test(line) || /\b(?:yes|half|split|share)\b|一半|分享/i.test(line)) answerSandwichOffer(true);
        else afterLine('Would you like half of my sandwich? You can say yes or no.');
        return;
      }
      if (skip.test(line) || ready.test(line) || next.test(line) || decline.test(line) || noFood.test(line) || keepAll.test(line)) {
        finishVisit();
        return;
      }
      const clauses = line.split(/\s+(?:and|then)\s+|[，,；;]/i).filter((part) => part.trim());
      const who = (part) => recipients.find(([, pattern]) => pattern.test(part))?.[0];
      const plans = clauses.length > 1 && clauses.every((part) => who(part)) ? clauses : [line];
      const responses = [];
      for (const plan of plans) {
        const split = half.test(plan);
        const person = who(plan) || (split ? 'Dino' : null);
        const options = served.filter((food) => foods[food][1].test(plan));
        if (person === 'Dino' && split && foods.sandwich[1].test(plan) &&
            (!options.length || /your sandwich|你的三明治/i.test(plan))) {
          splitDinoSandwich = true;
          responses.push('Half my sandwich for you, and half for me.');
          continue;
        }
        if (!person) continue;
        for (const food of options) {
          const name = foods[food][0];
          if (person === 'you') {
            shares.delete(food);
            responses.push(`You can keep ${name}.`);
          } else {
            shares.set(food, { person, split });
            if (person === 'Dino') responses.push(split ? `Let’s share ${name}. Some for you and some for me.` : `You’re giving me ${name}. Thank you!`);
            else responses.push(split ? `Let’s split ${name}. Some for ${person}, and some for you.` : `Let’s save ${name} in the basket for ${person}.`);
          }
        }
      }
      if (responses.length) {
        selection = null;
        renderFood();
        afterLine(responses.join(' '));
      } else if (half.test(line) || /\b(?:give|save|for|keep)\b|给|給|留/i.test(line)) {
        afterLine('Which food would you like to share, and who is it for?');
      } else {
        afterLine('I’m glad we had a picnic. Is there anything you’d like to share, or are you all done?');
      }
    }

    function reply(value) {
      const line = value.trim();
      if (!line || ended) return;
      interrupt();
      const matches = Object.keys(foods).filter((food) => foods[food][1].test(line));
      const food = matches.length === 1 && !/\b(?:not|no|don.t|without)\b/i.test(line) ? matches[0] : null;
      turns += 1;
      if (page === 0) {
        if (turns === 1 && !next.test(line) && !skip.test(line) && /picnic|park|garden|family/i.test(line)) {
          afterLine('What do you like to bring on a picnic?', waitForReply);
        } else moveOn(onward[0]);
      } else if (page === 1) {
        if (noFood.test(line) || decline.test(line)) {
          choice = 'none';
          moveOn(`Okay, we can still have a picnic together. ${onward[1]}`);
        } else if (allFoods.test(line)) {
          choice = 'all';
          moveOn(`A little of everything for you! ${onward[1]}`);
        } else if (food) {
          choice = food;
          moveOn(`${foods[food][0]} for you! ${onward[1]}`);
        } else if (next.test(line) || skip.test(line)) {
          moveOn(onward[1]);
        } else {
          prompted = true;
          afterLine(matches.length > 1 ? 'Which one would you like for your plate?' :
            'On this table I see strawberries and little sandwiches. Which would you choose?', waitForReply);
        }
      } else if (page === 2) {
        if (turns === 1 && !next.test(line) && !skip.test(line)) {
          const detail = /flower/i.test(line) ? 'I see the little flowers too.' : /tree/i.test(line) ?
            'I see the big tree too.' : 'I like this little spot.';
          afterLine(`${detail} Ready to see what’s in our basket?`, waitForReply);
        } else moveOn(onward[2]);
      } else if (page === 3) {
        moveOn(choice === 'sandwich' ? 'I like sandwiches too. We can each have one!' : onward[3]);
      } else if (page === 4) {
        if (noFood.test(line) || decline.test(line)) {
          skipFood();
        } else if (skip.test(line) || next.test(line) || ready.test(line) || served.length >= plateLimit) {
          moveOn('Let’s sit down for our picnic.');
        } else if (allFoods.test(line)) {
          choice = 'all';
          renderFood();
          afterLine('You can add a little of each. Tell me when your plate is ready.');
        } else if (food && !served.includes(food)) {
          choice = food;
          renderFood();
          afterLine(`You picked ${foods[food][0]}. Put it on your plate when you’re ready.`);
        } else if (food) {
          afterLine('That’s on your plate already. Would you like something else?');
        } else {
          afterLine('You can add another food, or tell me when you’re ready to eat.');
        }
      } else shareReply(line);
    }

    function renderFood() {
      body.replaceChildren();
      pick('.picnic-ready').hidden = page !== 4 || !served.length || choice === 'none';
      pick('.picnic-no-food').hidden = page !== 4 || choice === 'none';
      const hint = pick('.picnic-drag-hint');
      hint.hidden = true;
      board.classList.remove('giving', 'serving', 'drag-dino', 'drag-child');
      dinoTarget.disabled = !selection;
      childTarget.disabled = selection?.action !== 'serve';
      board.classList.toggle('choose-dino', !dinoTarget.disabled);
      board.classList.toggle('choose-child', !childTarget.disabled);
      board.classList.toggle('invite-drag', page === 4 && !served.length && choice !== 'none' && !selection);
      if (page < 4) return;
      const positions = assets.positions;
      function put(food, spec, action, part) {
        const piece = document.createElement(action ? 'button' : 'div');
        piece.className = `picnic-serving${action ? ' movable' : ''}`;
        piece.style.cssText = `left:${spec.x * 100}%;top:${spec.y * 100}%;width:${spec.size * 100}%`;
        const picture = new Image();
        picture.src = assets.sprites[food];
        picture.alt = part ? `Half serving of ${foods[food][0]}` : foods[food][0];
        if (part) picture.className = `picnic-half-${part}`;
        picture.draggable = false;
        piece.append(picture);
        body.append(piece);
        if (!action) return;
        piece.type = 'button';
        const giving = action === 'give';
        piece.classList.toggle('suggested', !giving && food === (foods[choice] ? choice : 'apple') && !served.length && !selection);
        const selected = selection?.food === food && selection.action === action;
        piece.classList.toggle('selected', selected);
        piece.setAttribute('aria-pressed', `${selected}`);
        piece.setAttribute('aria-label', giving ? `Select ${foods[food][0]} to give to Dino` : `Select ${foods[food][0]} from the tray`);
        bindFoodMove(piece, food, spec, action);
      }
      const dino = [{ food: 'sandwich', part: splitDinoSandwich ? 'right' : null }];
      const child = splitDinoSandwich ? [{ food: 'sandwich', part: 'left' }] : [];
      const basket = [];
      for (const food of served) {
        const share = shares.get(food);
        if (!share || share.split) child.push({ food, part: share ? 'left' : null });
        if (share) (share.person === 'Dino' ? dino : basket).push({ food, part: share.split ? 'right' : null });
      }
      for (const [pieces, plate] of [[dino, positions.dinoPlate], [child, positions.childPlate]]) {
        pieces.forEach(({ food, part }, index) => {
          const { dx, dy, size } = positions.plateSlots[pieces.length][index];
          const canGive = (page === 5 || page === 4 && choice !== 'none') && !ended && pieces === child && !part;
          put(food, { x: plate.x + dx, y: plate.y + dy, size }, canGive ? 'give' : null, part);
        });
      }
      basket.forEach(({ food, part }, index) => {
        put(food, positions.basketSlots[index], false, part);
      });
      if (page === 4 && served.length < plateLimit && choice !== 'none') {
        hint.textContent = 'Drag food to either plate, or tap a food then a plate.';
        hint.hidden = false;
        const tray = positions.fallbackTray;
        Object.keys(foods).forEach((food, index) => {
          if (!served.includes(food)) put(food, { ...tray, x: tray.xSlots[index] }, 'serve');
        });
      } else if (page === 5 && !ended && child.some((item) => !item.part)) {
        hint.textContent = 'Drag a food to Dino’s plate, or tap the food then his plate.';
        hint.hidden = false;
      }
      if (selection) {
        hint.textContent = selection.action === 'serve' ? 'Now tap your plate or Dino’s plate.' : 'Now tap Dino’s plate.';
        hint.hidden = false;
      }
    }

    function serve(food, recipient) {
      if (page !== 4 || choice === 'none' || served.length >= plateLimit || served.includes(food)) return;
      selection = null;
      served.push(food);
      if (recipient === 'Dino') shares.set(food, { person: 'Dino', split: false });
      renderFood();
      const dino = pick('.picnic-dino');
      dino.classList.add('cheer');
      dino.addEventListener('animationend', () => dino.classList.remove('cheer'), { once: true });
      if (served.length === plateLimit) moveOn('Our plates are ready! Let’s have our picnic.');
      else if (recipient === 'Dino') afterLine(`You gave me ${foods[food][0]}. Thank you!`);
      else afterLine('That looks good! Would you like to add more, or are you ready to eat?');
    }

    function giveToDino(food) {
      if (page < 4 || ended || !served.includes(food) || shares.has(food)) return;
      selection = null;
      shares.set(food, { person: 'Dino', split: false });
      renderFood();
      const thanks = `You gave me ${foods[food][0]}. Thank you!`;
      if (page === 4 && served.length === plateLimit) moveOn(thanks);
      else afterLine(thanks);
    }

    function placeSelected(recipient) {
      if (!selection || (selection.action === 'give' && recipient !== 'Dino')) return;
      placeFood(selection.food, selection.action, recipient);
    }

    function placeFood(food, action, recipient) {
      if (action === 'serve') serve(food, recipient);
      else if (recipient === 'Dino') giveToDino(food);
    }

    function bindFoodMove(piece, food, spec, action) {
      let drag;
      let suppressClick = false;
      const fromTray = action === 'serve';
      const plateAt = (x, y) => {
        for (const [recipient, plate] of [['Dino', dinoPlate], ['child', childPlate]]) {
          if (recipient === 'child' && !fromTray) continue;
          if (Math.abs(x - plate.x) < .118 && Math.abs(y - plate.y - .027) < .15) return recipient;
        }
        return null;
      };
      const clearDrag = () => {
        drag = null;
        piece.style.translate = '';
        board.classList.remove('giving', 'serving', 'drag-dino', 'drag-child');
      };
      piece.onclick = () => {
        if (suppressClick) return;
        selection = selection?.food === food && selection.action === action ? null : { food, action };
        renderFood();
        if (selection) (fromTray ? childTarget : dinoTarget).focus({ preventScroll: true });
      };
      piece.onpointerdown = (event) => {
        if (event.isPrimary === false || event.button !== 0) return;
        suppressClick = false;
        drag = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
        piece.setPointerCapture(event.pointerId);
      };
      piece.onpointermove = (event) => {
        if (!drag || drag.id !== event.pointerId) return;
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) < 6) return;
        drag.moved = true;
        const box = board.getBoundingClientRect();
        const target = plateAt((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
        board.classList.add('drag-dino');
        board.classList.toggle('drag-child', fromTray);
        board.classList.toggle('giving', target === 'Dino');
        board.classList.toggle('serving', target === 'child');
        piece.style.translate = `${dx * board.offsetWidth / box.width}px ${dy * board.offsetHeight / box.height}px`;
      };
      piece.onpointerup = (event) => {
        if (!drag || drag.id !== event.pointerId) return;
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        suppressClick = drag.moved || Math.hypot(dx, dy) >= 6;
        clearDrag();
        if (!suppressClick) return;
        const box = board.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width;
        const y = (event.clientY - box.top) / box.height;
        const recipient = plateAt(x, y) || plateAt(spec.x + dx / box.width, spec.y + dy / box.height);
        if (recipient) placeFood(food, action, recipient);
      };
      piece.onpointercancel = () => {
        suppressClick = true;
        clearDrag();
      };
    }

    function setListening(value) {
      listening = value;
      mic.classList.toggle('listen', value);
      mic.setAttribute('aria-pressed', `${value}`);
    }

    function typeInstead(message) {
      voiceStatus.textContent = message;
      input.focus();
    }

    mic.onclick = () => {
      const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Recognition) { typeInstead('Voice input is unavailable in this browser.'); return; }
      if (listening) { recognizer?.stop(); return; }
      interrupt();
      let heard = false;
      recognizer = new Recognition();
      speechPage = page;
      setListening(true);
      recognizer.lang = 'en-US';
      recognizer.onresult = (event) => {
        if (!active || speechPage !== page) return;
        heard = true;
        setListening(false);
        reply(event.results[0][0].transcript);
      };
      recognizer.onerror = () => {
        if (active) typeInstead('Voice input is unavailable. You can type a reply.');
      };
      recognizer.onend = () => {
        if (!active) return;
        setListening(false);
        if (!heard) waitForReply();
      };
      try { recognizer.start(); }
      catch { setListening(false); typeInstead('Voice input is unavailable. You can type a reply.'); }
    };

    input.onfocus = interrupt;
    input.onblur = () => {
      if (active && page < 4) waitForReply();
    };
    pick('form').onsubmit = (event) => {
      event.preventDefault();
      const value = input.value;
      input.value = '';
      input.blur();
      reply(value);
    };
    openPage(0);
    return () => { active = false; interrupt(); recognizer?.abort(); tester.hidden = true; tester.replaceChildren(); };
  };
})();
