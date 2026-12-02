import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {handleRequest} from './server.mjs';

export async function runGameTests() {
  const script = await readFile(new URL('game.js', import.meta.url), 'utf8');
  const html = await readFile(new URL('index.html', import.meta.url), 'utf8');
  const passed = [];
  function check(name, verify) {
    verify();
    passed.push(name);
  }
  function game() {
    const elements = new Map();
    const frames = new Map();
    let nextFrame = 0;
    let active;
    let player;
    let draws = 0;
    function element(id) {
      if (!elements.has(id)) {
        const events = new Map();
        elements.set(id, {
          addEventListener(type, handler) { events.set(type, handler); },
          fire(type, details) { events.get(type)?.(details); },
          focus() { active = id; },
          showModal() { this.open = true; },
          close() { this.open = false; this.fire('close'); },
          click() { if (!this.disabled) this.fire('click'); },
        });
      }
      return elements.get(id);
    }
    const moves = ['up', 'left', 'down', 'right'].map(direction => {
      const button = element(direction);
      button.dataset = {gameMove: direction};
      return button;
    });
    const dialog = element('game-dialog');
    dialog.querySelectorAll = () => moves;
    const canvas = element('game-canvas');
    canvas.height = 448;
    canvas.getContext = () => ({
      beginPath() {}, ellipse() {}, fill() {}, fillText() {},
      fillRect(x, y, width, height) {
        draws++;
        if (width === 32 && height === 32) player = [x + 16, y + 16];
      },
    });
    const document = element('document');
    document.getElementById = element;
    vm.runInNewContext(script, {
      document,
      requestAnimationFrame(callback) {
        nextFrame++;
        frames.set(nextFrame, callback);
        return nextFrame;
      },
      cancelAnimationFrame(id) { frames.delete(id); },
    });
    return {
      element, frames, dialog, document,
      get player() { return player; },
      get active() { return active; },
      get draws() { return draws; },
      key(key, details = {}) {
        let prevented = false;
        dialog.fire('keydown', {key, preventDefault() { prevented = true; }, ...details});
        return prevented;
      },
      start() {
        element('open-game').click();
        element('game-start').click();
      },
      step(time) {
        const [id, fn] = frames.entries().next().value;
        frames.delete(id);
        fn(time);
      },
    };
  }

  check('Tablett-Tour is available through the normal page and starts only on request', () => {
    assert.match(html, /<script src="game\.js" defer><\/script>/);
    assert.match(html, /<button[^>]+id="open-game">Tablett-Tour<\/button>/);
    const g = game();
    assert.equal(g.frames.size, 0);
    assert.equal(g.draws, 0);
    g.element('open-game').click();
    assert.equal(g.dialog.open, true);
    assert.equal(g.active, 'game-start');
    assert.equal(g.frames.size, 0);
    g.element('game-start').click();
    assert.equal(g.frames.size, 1);
    assert.equal(g.active, 'game-board');
    assert.equal(g.element('game-overlay').hidden, true);
  });
  check('Keyboard and touch controls move the tray and keep it inside the board', () => {
    const g = game();
    g.start();
    assert.deepEqual(g.player, [196, 420]);
    assert.equal(g.key('d'), true);
    assert.deepEqual(g.player, [252, 420]);
    assert.equal(g.key('ArrowRight', {repeat: true}), true);
    assert.equal(g.key('a', {ctrlKey: true}), false);
    assert.deepEqual(g.player, [252, 420]);
    for (let i = 0; i < 6; i++) g.element('right').click();
    g.element('down').click();
    assert.deepEqual(g.player, [364, 420]);
  });
  check('A collision stops the round, while a safe crossing increases score and resets position', () => {
    const g = game();
    g.start();
    g.key('ArrowUp');
    g.key('ArrowUp');
    assert.match(g.element('game-status').textContent, /Servierwagen getroffen/);
    assert.equal(g.frames.size, 0);
    assert.equal(g.active, 'game-start');
    g.element('game-start').click();
    for (let i = 0; i < 3; i++) g.element('right').click();
    for (let i = 0; i < 7; i++) g.key('w');
    assert.equal(g.element('game-score').textContent, '1');
    assert.equal(g.element('game-best').textContent, '1');
    assert.deepEqual(g.player, [196, 420]);
    g.element('close-game').click();
    g.start();
    assert.equal(g.element('game-score').textContent, '0');
    assert.equal(g.element('game-best').textContent, '1');
  });
  check('Animation pauses on demand or hidden tab, resumes in place and stops when closed', () => {
    const g = game();
    g.start();
    g.key('ArrowLeft');
    g.step(100);
    g.step(150);
    g.element('game-pause').click();
    const pausedAt = g.player;
    assert.equal(g.frames.size, 0);
    assert.equal(g.element('game-pause').textContent, 'Weiter');
    assert.equal(g.key('ArrowUp'), false);
    g.element('game-pause').click();
    assert.deepEqual(g.player, pausedAt);
    assert.equal(g.frames.size, 1);
    g.document.hidden = true;
    g.document.fire('visibilitychange');
    assert.equal(g.frames.size, 0);
    g.document.hidden = false;
    g.element('game-start').click();
    g.dialog.close();
    assert.equal(g.frames.size, 0);
    assert.equal(g.active, 'open-game');
  });

  let status, content;
  await handleRequest({method: 'GET', url: '/game.js'}, {
    writeHead(code) { status = code; },
    end(body) { content = body; },
  });
  assert.equal(status, 200);
  assert.equal(content.toString(), script);
  passed.push('The local server serves the same game script used by the direct file start');
  return passed;
}
