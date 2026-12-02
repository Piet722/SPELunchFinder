import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {handleRequest} from './server.mjs';

export async function runArcadeTests() {
  const script = await readFile(new URL('arcade.js', import.meta.url), 'utf8');
  const html = await readFile(new URL('index.html', import.meta.url), 'utf8');
  const artScript = await readFile(new URL('arcade-art.js', import.meta.url), 'utf8');
  const css = await readFile(new URL('styles.css', import.meta.url), 'utf8');
  const context = {};
  vm.runInNewContext(script, context);
  const games = context.SPEArcade;
  const passed = [];
  const check = (name, verify) => { verify(); passed.push(name); };
  const make = id => games.find(game => game.id === id).create(() => 0.5);

  check('The Spielpause hub offers ten playable games and links to the two existing dialogs', () => {
    assert.equal(games.length, 10);
    assert.equal(new Set(games.map(game => game.id)).size, 10);
    assert.match(html, /id="open-arcade"/);
    assert.match(html, /id="arcade-dialog"/);
    assert.match(html, /<script src="arcade\.js" defer><\/script>/);
    assert.match(html, /id="open-game"/);
    assert.match(html, /id="open-jump"/);
    for (const {create} of games) {
      const session = create(() => 0.5);
      assert.ok(session.view().items.some(item => !item.disabled));
      assert.equal(session.view().done, false);
    }
  });

  check('Paar-Tablett reveals pairs and can be completed', () => {
    const session = make('pairs');
    const seen = new Map();
    for (let i = 0; i < 12; i++) {
      session.act(String(i), 0);
      seen.set(i, session.view().items[i].label);
    }
    for (const label of new Set(seen.values())) {
      const pair = [...seen].filter(entry => entry[1] === label).map(([id]) => String(id));
      assert.equal(pair.length, 2);
      for (const id of pair) session.act(id, 0);
    }
    assert.equal(session.view().done, true);
  });

  check('Rezeptfolge remembers the visible sequence after the board is covered', () => {
    const session = make('sequence');
    const order = Array.from(session.view().items).filter(item => item.disabled).map(item => item.label);
    session.act('begin', 0);
    for (const label of order) session.act(session.view().items.find(item => item.label === label).id, 0);
    assert.equal(session.view().done, true);
  });

  check('Zahlensprint requires the numbers from one through twelve', () => {
    const session = make('numbers');
    session.act('12', 0);
    assert.equal(session.view().done, false);
    for (let n = 1; n <= 12; n++) session.act(String(n), 0);
    assert.equal(session.view().done, true);
  });

  check('Falsche Zutat has one odd tile per round and progresses for five rounds', () => {
    const session = make('odd');
    for (let round = 0; round < 5; round++) {
      const items = Array.from(session.view().items);
      const odd = items.filter(item => items.filter(other => other.label === item.label).length === 1);
      assert.equal(odd.length, 1);
      session.act(odd[0].id, 0);
    }
    assert.equal(session.view().done, true);
    assert.match(session.view().message, /5 von 5/);
  });

  check('Kassen-Knobelei accepts the arithmetic result in five rounds', () => {
    const session = make('math');
    for (let round = 0; round < 5; round++) {
      const [a,b] = session.view().prompt.match(/\d+/g).map(Number);
      const answer = session.view().prompt.includes('−') ? a-b : a+b;
      session.act(String(answer), 0);
    }
    assert.match(session.view().message, /5 von 5/);
  });

  check('Servierroute blocks walls and permits a complete path', () => {
    const session = make('maze');
    session.act('2', 0);
    assert.match(session.view().message, /Nachbarfeld/);
    for (const square of [1,6,11,12,13,8,3,4,9,14,19,24]) session.act(String(square), 0);
    assert.equal(session.view().done, true);
  });

  check('Küchenwaage enforces three selections and recognizes the target weight', () => {
    const session = make('scale');
    const target = Number(session.view().prompt.match(/\d+/)[0]);
    const weights = [20,30,45,55,70,95];
    const choices = weights.flatMap((a,i) => weights.slice(i+1).flatMap((b,j) =>
      weights.slice(i+j+2).map(c => [a,b,c]))).find(list => list.reduce((sum,n) => sum+n, 0) === target);
    assert.ok(choices);
    for (const weight of choices) session.act(String(weight), 0);
    assert.equal(session.view().done, true);
  });

  check('Suppentopf accepts the target and blocks overflow', () => {
    const session = make('soup');
    for (const id of ['7','7','7']) session.act(id, 0);
    assert.match(session.view().message, /überlaufen/);
    session.act('-5', 0);
    assert.equal(session.view().done, true);
  });

  check('Menü-Mischer produces a solvable board and recognizes all set tables', () => {
    const session = make('switches');
    const initial = session.view().items.map(item => item.selected);
    assert.ok(initial.some(value => !value));
    const solver = (index, state, moves) => {
      if (state.every(Boolean)) return moves;
      if (index >= 9) return null;
      const switched = state.map((on, square) =>
        Math.abs(Math.floor(index/3) - Math.floor(square/3)) + Math.abs(index%3 - square%3) <= 1 ? !on : on);
      return solver(index+1, switched, [...moves,index]) ?? solver(index+1,state,moves);
    };
    const plan = solver(0, initial, []);
    assert.ok(plan);
    for (const square of plan) session.act(String(square), 0);
    assert.equal(session.view().done, true);
  });

  check('Ofenstopp measures elapsed time and recognizes a perfect stop', () => {
    const session = make('timer');
    session.act('start', 1000);
    session.act('stop', 4000);
    assert.match(session.view().message, /Genau 3 Sekunden/);
    assert.equal(session.view().done, true);
    for (const [elapsed, expected] of [[2994, /2,99.*zu früh/], [2995, /Genau 3 Sekunden/], [3005, /3,01.*zu spät/]]) {
      const boundary = make('timer');
      boundary.act('start', 0);
      boundary.act('stop', elapsed);
      assert.match(boundary.view().message, expected);
    }
  });

  check('The graphical stage loads local artwork and honors reduced motion', () => {
    assert.match(html, /<script src="arcade-art\.js" defer><\/script>[\s\S]*?<script src="arcade\.js" defer><\/script>/);
    assert.match(html, /id="arcade-stage"/);
    assert.match(css, /@keyframes arcade-flip/);
    assert.match(css, /prefers-reduced-motion: reduce/);
    const fallback = {};
    vm.runInNewContext(artScript, fallback);
    assert.equal(fallback.SPEArcadeArt({getContext: () => null}, 'Brot'), false);
    assert.match(css, /height: clamp\(44px, 8vh, 63px\)/);
  });

  check('The hub opens each board, returns to its catalog and links the existing dialogs', () => {
    const elements = new Map();
    let focused;
    let artDraws = 0;
    class Element {
      constructor() {
        this.children = [];
        this.dataset = {};
        this.events = new Map();
        this.attributes = new Map();
        this.properties = new Map();
        this.style = {setProperty: (name, value) => this.properties.set(name, value)};
      }
      addEventListener(type, handler) { this.events.set(type, handler); }
      fire(type, details) { this.events.get(type)?.(details); }
      append(...children) { this.children.push(...children); }
      replaceChildren(...children) { this.children = children; }
      focus() { focused = this; }
      setAttribute(name, value) { this.attributes.set(name, value); }
      getContext() {
        return {
          clearRect() { artDraws++; }, beginPath() {}, ellipse() {}, fill() {}, fillRect() {},
          moveTo() {}, lineTo() {}, closePath() {}, save() {}, restore() {}, rotate() {}, translate() {}, fillText() {},
        };
      }
      closest() { return this; }
      querySelectorAll() { return this.children.filter(button => !button.disabled); }
      click() { if (!this.disabled) this.fire('click'); }
      showModal() { this.open = true; }
      close() { this.open = false; this.fire('close'); }
    }
    const get = id => {
      if (!elements.has(id)) elements.set(id, new Element());
      return elements.get(id);
    };
    get('open-game').addEventListener('click', () => get('game-dialog').showModal());
    get('open-jump').addEventListener('click', () => get('jump-dialog').showModal());
    const browser = vm.createContext({
      document: {getElementById: get, createElement: tag => Object.assign(new Element(), {tag})},
      performance: {now: () => 1000},
    });
    vm.runInContext(artScript, browser);
    vm.runInContext(script, browser);
    get('open-arcade').click();
    assert.equal(get('arcade-dialog').open, true);
    assert.equal(focused, get('arcade-title'));
    const cards = get('arcade-list').children;
    assert.equal(cards.length, 12);
    assert.equal(artDraws, 12);
    assert.ok(cards.every(card => card.children.some(child => child.tag === 'canvas')));
    for (const [index, id] of ['game-dialog', 'jump-dialog'].entries()) {
      cards[index].click();
      assert.equal(get(id).open, true);
      get(id).close();
      assert.equal(get('arcade-dialog').open, true);
      assert.equal(focused, cards[index]);
    }
    for (const card of cards.slice(2)) {
      card.click();
      assert.equal(get('arcade-game-title').textContent, card.children[0].textContent);
      assert.equal(get('arcade-table').hidden, false);
      assert.equal(get('arcade-catalog').hidden, true);
      const target = get('arcade-board').querySelectorAll()[0];
      get('arcade-board').fire('click', {target});
      assert.ok(get('arcade-message').textContent);
      if (card.children[0].textContent === 'Kassen-Knobelei') {
        assert.equal(focused.attributes.get('aria-describedby'), 'arcade-prompt');
        assert.match(get('arcade-prompt').textContent, /= \?/);
      }
      get('arcade-restart').click();
      assert.equal(focused, get('arcade-game-title'));
      get('arcade-back').click();
      assert.equal(get('arcade-catalog').hidden, false);
      assert.equal(get('arcade-table').hidden, true);
      assert.equal(focused, card);
    }
    const choose = name => cards.find(card => card.children[0].textContent === name).click();
    const tile = id => get('arcade-board').children.find(button => button.dataset.item === id);
    const play = id => get('arcade-board').fire('click', {target: tile(id)});
    const stage = get('arcade-stage');
    choose('Paar-Tablett');
    play('0');
    assert.equal(tile('0').dataset.motion, 'flip');
    assert.equal(tile('0').children[0].tag, 'canvas');
    get('arcade-back').click();
    choose('Servierroute');
    play('1');
    assert.equal(tile('1').dataset.motion, 'slide');
    get('arcade-back').click();
    choose('Suppentopf');
    play('7');
    assert.equal(stage.properties.get('--arcade-level'), 7 / 15 * 100 + '%');
    play('7');
    play('-5');
    assert.equal(stage.dataset.result, 'win');
    get('arcade-back').click();
    choose('Küchenwaage');
    play('20');
    assert.notEqual(stage.properties.get('--arcade-tilt'), '0deg');
    get('arcade-back').click();
    choose('Ofenstopp');
    play('start');
    assert.equal(stage.dataset.heat, 'true');
    play('stop');
    assert.equal(stage.dataset.heat, 'false');
    assert.equal(stage.dataset.result, 'done');
    get('arcade-close').click();
    assert.equal(get('arcade-dialog').open, false);
    assert.equal(focused, get('open-arcade'));
  });

  let status, content;
  await handleRequest({method: 'GET', url: '/arcade.js'}, {
    writeHead(code) { status = code; },
    end(body) { content = body; },
  });
  assert.equal(status, 200);
  assert.equal(content.toString(), script);
  passed.push('The local server serves the same arcade script as the direct file start');
  await handleRequest({method: 'GET', url: '/arcade-art.js'}, {
    writeHead(code) { status = code; },
    end(body) { content = body; },
  });
  assert.equal(status, 200);
  assert.equal(content.toString(), artScript);
  passed.push('The server serves the same illustration code as the direct file start');
  return passed;
}
