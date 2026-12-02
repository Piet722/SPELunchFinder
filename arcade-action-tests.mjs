import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {handleRequest} from './server.mjs';

export async function runActionTests() {
  const sources = ['arcade-action.js', 'arcade-action-ui.js', 'arcade.js', 'index.html'];
  const [engine, controller, arcade, html] = await Promise.all(sources.map(name =>
    readFile(new URL(name, import.meta.url), 'utf8')));
  const context = {};
  vm.runInNewContext(engine, context);
  const {create, definitions} = context.SPEArcadeAction;
  const passed = [];
  const check = (name, verify) => { verify(); passed.push(name); };
  const still = {x: 0, y: 0};
  const fixed = () => .5;

  check('Five action games have independent state, control modes, time limits and local canvases', () => {
    assert.equal(definitions.length, 5);
    assert.equal(new Set(definitions.map(game => game.id)).size, 5);
    assert.match(html, /id="arcade-action-canvas"/);
    assert.match(html, /id="arcade-action-list"[\s\S]*?id="arcade-list"/);
    for (const {id} of definitions) {
      const first = create(id, fixed);
      const second = create(id, fixed);
      first.step(.5, {x: -1, y: 1});
      assert.ok(first.state.time > 0);
      assert.equal(second.state.time, 0);
      assert.equal(second.state.hearts, 3);
      first.step(46, still);
      assert.equal(first.state.done, true);
      const score = first.state.score;
      first.step(1, still);
      assert.equal(first.state.score, score);
    }
  });

  check('Pfannenfänger scores catches and penalizes catching hot items', () => {
    const run = create('catch', fixed);
    run.step(2.4);
    assert.ok(run.state.score > 0);
    run.state.falling = [{x: run.state.x, y: 263, item: 'hot'}];
    run.step(.05);
    assert.equal(run.state.hearts, 2);
    assert.equal(run.state.streak, 0);
  });

  check('Blechflitzer changes lanes, scores an avoided obstacle and collects a bonus', () => {
    const run = create('lanes', fixed);
    run.step(.6);
    run.move(-1);
    assert.equal(run.state.lane, 0);
    run.step(1.7);
    assert.equal(run.state.hearts, 3);
    assert.ok(run.state.score >= 25);
    run.move(-1);
    assert.equal(run.state.lane, 0);
  });

  check('Küchen-Kick clears a brick, bounces off the paddle and costs a heart on a miss', () => {
    const run = create('kick', fixed);
    run.step(.95);
    assert.ok(run.state.bricks.length < 21);
    assert.ok(run.state.score >= 15);
    run.state.ball = {x: 260, y: 279, vx: 0, vy: 200};
    run.step(.04);
    assert.ok(run.state.ball.vy < 0);
    run.state.ball = {x: 16, y: 320, vx: 0, vy: 200};
    run.step(.1);
    assert.equal(run.state.hearts, 2);
  });

  check('Krümel-Kurier collects snacks and prevents rapid repeat damage from a guard', () => {
    const run = create('courier', fixed);
    run.step(.38, {x: 1, y: -1});
    run.step(.1, {x: 0, y: -1});
    assert.deepEqual([run.state.snacks, run.state.score], [1, 20]);
    const [x,y] = run.state.guards[0];
    run.state.x = x;
    run.state.y = y;
    run.step(.02);
    assert.equal(run.state.hearts, 2);
    run.step(.04);
    assert.equal(run.state.hearts, 2);
  });

  check('Snack-Pop scores once per target and ends after three mistakes', () => {
    const run = create('pop', fixed);
    run.step(.4);
    assert.equal(run.state.target, 4);
    run.press(4);
    const score = run.state.score;
    assert.ok(score > 0);
    run.press(4);
    assert.equal(run.state.score, score);
    for (let i = 0; i < 3; i++) {
      run.step(.4);
      run.press(0);
    }
    assert.equal(run.state.done, true);
  });

  check('The action list launches a round, pauses, restarts and cancels animation on exit', () => {
    const elements = new Map();
    const frames = new Map();
    let nextFrame = 0;
    let focused;
    let panX;
    class Element {
      constructor() {
        this.children = [];
        this.dataset = {};
        this.events = new Map();
      }
      addEventListener(type, handler) {
        this.events.set(type, [...(this.events.get(type) || []), handler]);
      }
      fire(type, details) { this.events.get(type)?.forEach(listener => listener(details)); }
      append(...children) { this.children.push(...children); }
      focus() { focused = this; }
      setAttribute() {}
      setPointerCapture() {}
      getContext() {
        return {
          beginPath() {}, ellipse(x, y, rx) { if (rx === 41) panX = x; }, fill() {}, fillRect() {}, moveTo() {},
          lineTo() {}, closePath() {}, fillText() {}, strokeRect() {},
        };
      }
      querySelectorAll() { return this.children; }
      click() { if (!this.disabled) this.fire('click'); }
      showModal() { this.open = true; }
      close() { this.open = false; this.fire('close'); }
    }
    const get = id => {
      if (!elements.has(id)) elements.set(id, new Element());
      return elements.get(id);
    };
    const dirs = get('arcade-action-dirs');
    ['left', 'right', 'up', 'down'].forEach(direction => {
      const button = new Element();
      button.dataset.direction = direction;
      dirs.append(button);
    });
    const document = Object.assign(new Element(), {getElementById: get, createElement: () => new Element()});
    const browser = vm.createContext({
      document,
      requestAnimationFrame(callback) { frames.set(++nextFrame, callback); return nextFrame; },
      cancelAnimationFrame(id) { frames.delete(id); },
    });
    for (const script of [engine, controller, arcade]) vm.runInContext(script, browser);
    get('open-arcade').click();
    const cards = get('arcade-action-list').children;
    assert.equal(cards.length, 5);
    assert.equal(get('arcade-list').children.length, 12);
    const surface = get('arcade-action-surface');
    const start = get('arcade-action-start');
    const dialog = get('arcade-dialog');
    for (const card of cards) {
      card.click();
      assert.equal(get('arcade-action').dataset.actionGame, card.dataset.game);
      assert.equal(get('arcade-puzzle').hidden, true);
      assert.equal(frames.size, 0);
      start.click();
      assert.equal(frames.size, 1);
      assert.equal(focused, surface);
      document.hidden = true;
      document.fire('visibilitychange');
      assert.equal(frames.size, 0);
      assert.equal(start.textContent, 'Weiterspielen');
      document.hidden = false;
      start.click();
      assert.equal(frames.size, 1);
      get('arcade-restart').click();
      assert.equal(frames.size, 1);
      assert.equal(focused, surface);
      get('arcade-back').click();
      assert.equal(frames.size, 0);
      assert.equal(focused, card);
    }
    cards[0].click();
    start.click();
    assert.equal(panX, 260);
    dirs.children[0].fire('pointerdown', {pointerId: 1, button: 0, preventDefault() {}});
    dirs.children[0].fire('pointerup', {pointerId: 1});
    for (const now of [100, 117]) {
      const [id, callback] = frames.entries().next().value;
      frames.delete(id);
      callback(now);
    }
    assert.ok(panX < 260);
    dialog.close();
    assert.equal(frames.size, 0);
    assert.equal(focused, get('open-arcade'));
  });

  for (const [file, expected] of [['arcade-action.js', engine], ['arcade-action-ui.js', controller]]) {
    let code, content;
    await handleRequest({method: 'GET', url: '/' + file}, {
      writeHead(value) { code = value; }, end(body) { content = body; },
    });
    assert.equal(code, 200);
    assert.equal(content.toString(), expected);
  }
  passed.push('The local server serves both action scripts used by file playback');
  return passed;
}
