import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {handleRequest} from './server.mjs';

export async function runJumpTests() {
  const html = await readFile(new URL('index.html', import.meta.url), 'utf8');
  assert.match(html, /<summary>Spielpause<\/summary>[\s\S]*?id="open-game"[\s\S]*?id="open-jump"/);
  assert.match(html, /<script src="jump\.js" defer><\/script>/);
  const script = await readFile(new URL('jump.js', import.meta.url), 'utf8');
  const passed = ['Both games are available in Spielpause'];

  const elements = new Map();
  const frames = new Map();
  let nextFrame = 0;
  let focused;
  let roll;
  const element = id => {
    if (!elements.has(id)) {
      const events = new Map();
      elements.set(id, {
        addEventListener(type, callback) { events.set(type, callback); },
        fire(type, details) { events.get(type)?.(details); },
        focus() { focused = id; },
        showModal() { this.open = true; },
        close() { this.open = false; this.fire('close'); },
        setPointerCapture() {},
      });
    }
    return elements.get(id);
  };
  const doc = element('document');
  doc.getElementById = element;
  const dialog = element('jump-dialog');
  const left = element('left');
  const right = element('right');
  left.dataset = {jumpDirection: '-1'};
  right.dataset = {jumpDirection: '1'};
  dialog.querySelectorAll = () => [left, right];
  const canvas = element('jump-canvas');
  canvas.width = 320;
  canvas.height = 420;
  canvas.getContext = () => ({
    fillRect() {}, beginPath() {}, fill() {},
    ellipse(x, y, rx) { if (rx === 13) roll = {x, y}; },
  });
  vm.runInNewContext(script, {
    document: doc,
    Math: Object.assign(Object.create(Math), {random: () => 0.5}),
    requestAnimationFrame(callback) { frames.set(++nextFrame, callback); return nextFrame; },
    cancelAnimationFrame(id) { frames.delete(id); },
  });
  const button = id => element(id).fire('click');
  const key = (type, key) => dialog.fire(type, {key, preventDefault() {}});
  let time = 0;
  function step(count) {
    for (let i = 0; i < count && frames.size; i++) {
      const [id, callback] = frames.entries().next().value;
      frames.delete(id);
      time += 1000 / 60;
      callback(time);
    }
  }

  button('open-jump');
  assert.equal(dialog.open, true);
  assert.equal(focused, 'jump-start');
  assert.equal(frames.size, 0);
  button('jump-start');
  assert.equal(focused, 'jump-board');
  const start = {...roll};
  step(12);
  assert.ok(roll.y < start.y);
  step(90);
  assert.ok(Number(element('jump-score').textContent) > 0);
  passed.push('The roll bounces automatically, lands on shelves and gains height');

  const before = roll.x;
  key('keydown', 'ArrowRight');
  step(8);
  key('keyup', 'ArrowRight');
  assert.ok(roll.x > before);
  const after = roll.x;
  left.fire('pointerdown', {pointerId: 1, button: 0, preventDefault() {}});
  step(10);
  left.fire('lostpointercapture', {pointerId: 1});
  assert.ok(roll.x < after);
  const neutral = roll.x;
  step(6);
  assert.equal(roll.x, neutral);
  passed.push('Keyboard and pointer controls steer and release cleanly');

  doc.hidden = true;
  doc.fire('visibilitychange');
  assert.equal(frames.size, 0);
  assert.equal(focused, 'jump-start');
  doc.hidden = false;
  button('jump-start');
  assert.equal(frames.size, 1);
  key('keydown', 'd');
  step(140);
  assert.equal(frames.size, 0);
  assert.match(element('jump-status').textContent, /Runde beendet/);
  const best = Number(element('jump-best').textContent);
  assert.ok(best > 0);
  button('jump-start');
  assert.equal(element('jump-score').textContent, '0');
  assert.equal(Number(element('jump-best').textContent), best);
  button('close-jump');
  assert.equal(frames.size, 0);
  assert.equal(focused, 'open-jump');
  passed.push('Tab switches pause the game, falling ends the round, restart and close clean up');

  let status, content;
  await handleRequest({method: 'GET', url: '/jump.js'}, {
    writeHead(code) { status = code; },
    end(body) { content = body; },
  });
  assert.equal(status, 200);
  assert.equal(content.toString(), script);
  passed.push('The local server serves the same jump script as the direct file start');
  return passed;
}
