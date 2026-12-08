'use strict';

const games = {
  sort: {
    id: 'word-classification', title: 'Word Sort', prompt: 'Put each item where it belongs.',
    items: [
      { word: 'apple', bin: 'Food' }, { word: 'hat', bin: 'Clothes' }, { word: 'ball', bin: 'Toys' },
      { word: 'bread', bin: 'Food' }, { word: 'teddy', bin: 'Toys' }, { word: 'shirt', bin: 'Clothes' },
    ],
  },
  sound: {
    id: 'word-different', title: 'Audio Hunt', prompt: 'Listen to the word. Find it in the room.',
    items: [
      { word: 'pen', x: 16, y: 69 }, { word: 'backpack', x: 70, y: 44 },
      { word: 'paper', x: 43, y: 25 }, { word: 'glue', x: 30, y: 45 },
      { word: 'scissors', x: 56, y: 74 }, { word: 'crayon', x: 85, y: 77 },
    ],
  },
};
const mode = new URLSearchParams(location.search).get('game') === 'sound' ? 'sound' : 'sort';
const game = games[mode];
const bins = ['Food', 'Clothes', 'Toys'];
const media = 'media/';
const picture = word => media + word + (mode === 'sort' ? '.svg' : '.webp');
const furniture = bin => media + 'furniture_' + bin.toLowerCase() + '.svg';
const voice = new Audio();
const sounds = new Map();
const $ = id => document.getElementById(id);
let index = 0;
let roundItems = [];
let starting = false;
let prepared = false;

document.title = game.title;
document.body.className = mode;
$('title').textContent = game.title;
$('round-title').textContent = game.title;
$('instruction').textContent = game.prompt;
$('cover-art').src = $('result-art').src = '../../assets/v240/playroom/' + mode + '.webp';

async function prepare() {
  $('start').disabled = true;
  $('start').textContent = 'Start';
  $('load-status').textContent = 'Getting ready…';
  const urls = game.items.map(item => picture(item.word));
  urls.push(...(mode === 'sort' ? bins.map(furniture) : [media + 'bedroom.webp']));
  try {
    await Promise.all([
      ...urls.map(src => { const img = new Image(); img.src = src; return img.decode(); }),
      ...game.items.map(async ({word}) => {
        if (sounds.has(word)) return;
        const response = await fetch(media + word + '.mp3');
        if (!response.ok) throw new Error('Audio unavailable');
        sounds.set(word, URL.createObjectURL(await response.blob()));
      }),
    ]);
    prepared = true;
    $('load-status').textContent = '';
  } catch {
    $('load-status').textContent = 'Could not load the activity.';
    $('start').textContent = 'Try loading again';
  }
  $('start').disabled = false;
}

function listen() {
  if ($('round').hidden) return;
  voice.pause();
  voice.src = sounds.get(roundItems[index].word);
  voice.play().catch(error => {
    if (error.name !== 'AbortError' && !$('round').hidden) {
      $('feedback').textContent = mode === 'sound' ? 'Tap “Hear the word” to listen.' : 'Choose a shelf.';
    }
  });
}

function show(view) {
  for (const id of ['cover', 'round', 'result']) $(id).hidden = id !== view;
}

function makeImage(src) {
  const img = new Image();
  img.src = src;
  img.alt = '';
  img.draggable = false;
  return img;
}

function finish() {
  voice.pause();
  show('result');
  $('summary').textContent = mode === 'sort'
    ? 'You sorted all ' + index + ' items.'
    : 'You found all ' + index + ' things in the room.';
  $('result-status').textContent = '';
  $('back').focus();
}

function answer(value, button) {
  if ($('round').hidden) return;
  const current = roundItems[index];
  const correct = mode === 'sort' ? current.bin : current.word;
  for (const choice of $('play-area').querySelectorAll('.wrong')) choice.classList.remove('wrong');
  if (value !== correct) {
    button.classList.add('wrong');
    $('feedback').textContent = mode === 'sort' ? 'Try another shelf.' : 'Listen again and try another item.';
    if (mode === 'sound') listen();
    return;
  }
  const restoreListenFocus = mode === 'sound' && document.activeElement === button;
  if (mode === 'sound') button.hidden = true;
  index++;
  if (index === roundItems.length) {
    finish();
    return;
  }
  $('feedback').textContent = mode === 'sort'
    ? 'Yes! ' + current.word + ' goes with ' + current.bin.toLowerCase() + '.'
    : 'You found the ' + current.word + '!';
  nextWord();
  if (restoreListenFocus) $('play-area').querySelector('.listen').focus();
}

function nextWord() {
  $('progress').textContent = (index + 1) + ' / ' + roundItems.length;
  if (mode === 'sort') {
    const item = roundItems[index];
    $('sort-word').textContent = item.word;
    $('sort-image').src = picture(item.word);
  }
  listen();
}

function buildSort() {
  const board = document.createElement('div');
  board.className = 'sort-board';
  board.innerHTML = '<div class="sort-item"><img id="sort-image" alt=""><strong id="sort-word"></strong></div><div class="bins" role="group" aria-label="Choose a shelf"></div>';
  const shelves = board.querySelector('.bins');
  for (const bin of bins) {
    const button = document.createElement('button');
    button.className = 'bin';
    button.type = 'button';
    const label = document.createElement('span');
    label.textContent = bin;
    button.append(makeImage(furniture(bin)), label);
    button.addEventListener('click', () => answer(bin, button));
    shelves.append(button);
  }
  return board;
}

function buildHunt() {
  const board = document.createElement('div');
  board.className = 'sound-board';
  board.innerHTML = '<button class="listen" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 6L6 9H3v6h3l4 3zM14 8q5 4 0 8M17 5q8 7 0 14"/></svg>Hear the word</button><div class="room" role="group" aria-label="Find the item"></div>';
  board.querySelector('.listen').addEventListener('click', listen);
  const room = board.querySelector('.room');
  for (const item of game.items) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'object';
    button.style.setProperty('--x', item.x + '%');
    button.style.setProperty('--y', item.y + '%');
    button.setAttribute('aria-label', item.word);
    button.append(makeImage(picture(item.word)));
    button.addEventListener('click', () => answer(item.word, button));
    room.append(button);
  }
  return board;
}

async function startRound() {
  if (!prepared) return prepare();
  if (starting || !$('round').hidden) return;
  starting = true;
  const message = $('result').hidden ? $('load-status') : $('result-status');
  try {
    // Prep the board first. Opening this file or viewing the cover never consumes a play.
    const board = mode === 'sort' ? buildSort() : buildHunt();
    const bridge = window.parent.V240_PLAYROOM;
    if (window.parent !== window && typeof bridge?.startRound !== 'function') {
      message.textContent = 'Could not start. Please reopen the activity.';
      return;
    }
    if (bridge && (await bridge.startRound(game.id)) === false) {
      message.textContent = 'This activity is unavailable right now.';
      return;
    }
    roundItems = [...game.items];
    for (let i = roundItems.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [roundItems[i], roundItems[j]] = [roundItems[j], roundItems[i]];
    }
    index = 0;
    $('play-area').replaceChildren(board);
    $('feedback').textContent = game.prompt;
    show('round');
    board.querySelector('button').focus();
    nextWord();
  } catch {
    message.textContent = 'Could not start. Please try again.';
  } finally {
    starting = false;
  }
}

$('start').addEventListener('click', startRound);
$('again').addEventListener('click', startRound);
$('back').addEventListener('click', () => {
  if (window.parent.V240_PLAYROOM?.close) {
    window.parent.V240_PLAYROOM.close();
    return;
  }
  show('cover');
  $('load-status').textContent = '';
  $('start').focus();
});
window.addEventListener('pagehide', () => voice.pause());
prepare();
