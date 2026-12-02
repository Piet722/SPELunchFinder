import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {handleRequest} from './server.mjs';

export async function runJumpTests() {
  const html = await readFile(new URL('index.html', import.meta.url), 'utf8');
  assert.match(html, /<summary>Spielpause<\/summary>[\s\S]*?id="open-game"[\s\S]*?id="open-jump"/);
  assert.match(html, /<script src="jump\.js" defer><\/script>/);
  assert.match(html, /id="jump-height"/);
  const script = await readFile(new URL('jump.js', import.meta.url), 'utf8');
  const passed = ['Both games are available in Spielpause'];

  const elements = new Map();
  const frames = new Map();
  let nextFrame = 0;
  let focused;
  let roll;
  let shelfRows = [];
  let cloud;
  let spring;
  let crumb;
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
    fillRect(x, y, w, h) {
      if (w === 320 && h === 420) {
        shelfRows = [];
        cloud = null;
        spring = null;
        crumb = null;
      }
      if (this.fillStyle === '#a8c2c6') shelfRows.push(y);
      if (this.fillStyle === '#9ddbaf' && w === 24 && h === 3 && !spring) spring = {x: x + 12, y: y + 10};
    },
    beginPath() {}, fill() {},
    ellipse(x, y, rx) {
      if (rx === 13) roll = {x, y};
      if (rx === 19 && !cloud) cloud = {x, y};
      if (rx === 8 && !crumb) crumb = {x, y};
    },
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
  assert.ok(crumb);
  assert.ok(shelfRows[0] - shelfRows[1] >= 81);
  assert.ok(shelfRows[1] - shelfRows[2] > shelfRows[0] - shelfRows[1]);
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
  // Track the first spring as the roll clears several shelves in one bounce.
  let highestAboveSpring = 0;
  let collected = 0;
  for (let i = 0; i < 215; i++) {
    step(1);
    const height = Number(element('jump-height').textContent);
    const bonus = Number(element('jump-score').textContent) - height;
    assert.equal(bonus % 15, 0);
    if (height < 44) {
      collected = Math.max(collected, bonus);
      assert.ok(bonus <= 15);
    }
    if (spring && Math.abs(roll.x - spring.x) < 1) highestAboveSpring = Math.max(highestAboveSpring, spring.y - roll.y);
  }
  assert.equal(collected, 15);
  assert.ok(highestAboveSpring > 170);
  assert.ok(frames.size > 0);
  assert.ok(Number(element('jump-height').textContent) > 40);
  passed.push('A crumb adds its bonus only once and a spring clears multiple shelves');
  assert.ok(cloud);
  const cloudBefore = cloud.x;
  step(1);
  assert.notEqual(cloud.x, cloudBefore);
  let held = false;
  for (let i = 0; i < 200 && frames.size; i++) {
    // Approach the lowest cloud during an upstroke near its shelf.
    if (!held && cloud && roll.y > cloud.y && roll.y - cloud.y < 75) {
      key('keydown', cloud.x < roll.x ? 'a' : 'd');
      held = true;
    }
    step(1);
  }
  assert.match(element('jump-status').textContent, /Dampfwolke getroffen\. Erreichte Höhe: \d+\. Punkte: \d+/);
  passed.push('Steam clouds drift, can be bypassed and end the round on contact');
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
