(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const dialog = get('jump-dialog');
  if (!dialog) return;
  const openButton = get('open-jump');
  const board = get('jump-board');
  const canvas = get('jump-canvas');
  const drawing = canvas.getContext('2d');
  const {width, height} = canvas;
  const overlay = get('jump-overlay');
  const status = get('jump-status');
  const start = get('jump-start');
  const pause = get('jump-pause');
  const heightDisplay = get('jump-height');
  const score = get('jump-score');
  const record = get('jump-best');
  const controls = [...dialog.querySelectorAll('[data-jump-direction]')];
  const keys = new Map([['arrowleft', -1], ['a', -1], ['arrowright', 1], ['d', 1]]);
  const heldKeys = new Set();
  const pointers = new Map();
  const radius = 13;
  const floor = 378;
  const launch = -475;
  const springLaunch = -685;
  const crumbValue = 15;
  const gravity = 910;
  const speed = 220;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  let roll, shelves, top, camera, highest, level, crumbs, elapsed;
  let best = 0;
  let phase = 'ready';
  let previous = null;
  let frame = null;

  function extend() {
    while (top.y > camera - 85) {
      level += 1;
      const difficulty = Math.min(1, (level - 1) / 24);
      const reach = 88 + 24 * difficulty;
      const x = clamp(top.x + (Math.random() * 2 - 1) * reach, 40, width - 40);
      const y = top.y - (81 + 14 * difficulty + Math.random() * 12);
      const span = 76 - 24 * difficulty;
      const spring = level % 7 === 3;
      const crumb = level % 4 === 2;
      // Clouds drift beside their shelf, leaving its center clear for a landing.
      const cloudSide = x < width / 2 ? 1 : -1;
      const cloud = level >= 7 && level % 3 === 1 ? {
        x: x + cloudSide * 77, y: y - 38, phase: level,
      } : null;
      top = {x, y, span, spring, crumb, cloud};
      shelves.push(top);
    }
  }

  function reset() {
    camera = 0;
    highest = floor;
    level = 0;
    crumbs = 0;
    elapsed = 0;
    roll = {x: width / 2, y: floor - radius, velocity: launch};
    top = {x: width / 2, y: floor, span: 110};
    shelves = [top];
    extend();
  }

  function ellipse(x, y, rx, ry, angle, color) {
    drawing.beginPath();
    drawing.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    drawing.fillStyle = color;
    drawing.fill();
  }

  function cloudX(cloud) {
    return cloud.x + Math.sin(elapsed * 2 + cloud.phase) * 18;
  }

  function draw() {
    drawing.fillStyle = '#182d44';
    drawing.fillRect(0, 0, width, height);
    drawing.fillStyle = '#273f58';
    const offset = ((-camera * 0.3) % 46 + 46) % 46;
    for (let y = offset; y < height; y += 46) drawing.fillRect(0, y, width, 1);
    for (const shelf of shelves) {
      const x = shelf.x - shelf.span / 2;
      const y = shelf.y - camera;
      drawing.fillStyle = '#324a61';
      drawing.fillRect(x, y + 3, shelf.span, 8);
      drawing.fillStyle = '#a8c2c6';
      drawing.fillRect(x, y, shelf.span, 3);
      if (shelf.spring) {
        drawing.fillStyle = '#9ddbaf';
        drawing.fillRect(shelf.x - 12, y - 10, 24, 3);
        drawing.fillRect(shelf.x - 7, y - 7, 14, 4);
        drawing.fillRect(shelf.x - 12, y - 3, 24, 3);
      }
      if (shelf.crumb) {
        ellipse(shelf.x, y - 27, 8, 8, 0, '#f2bb64');
        ellipse(shelf.x, y - 27, 4, 4, 0, '#9d592b');
      }
      if (shelf.cloud) {
        const cloud = shelf.cloud;
        const cx = cloudX(cloud);
        const cy = cloud.y - camera;
        ellipse(cx + 10, cy - 5, 12, 9, 0, '#f0a9a0');
        ellipse(cx - 8, cy - 5, 10, 10, 0, '#f0a9a0');
        ellipse(cx, cy, 19, 10, 0, '#e58d88');
        drawing.fillStyle = '#492c42';
        drawing.fillRect(cx - 7, cy - 2, 4, 4);
        drawing.fillRect(cx + 4, cy - 2, 4, 4);
      }
    }
    const {x} = roll;
    const y = roll.y - camera;
    ellipse(x, y, radius, 12, 0, '#efbf70');
    ellipse(x - 4, y - 5, 1.5, 4, -0.5, '#a4602e');
    ellipse(x + 2, y - 6, 1.5, 4, -0.5, '#a4602e');
    ellipse(x + 7, y + 2, 1.5, 1.5, 0, '#342716');
    ellipse(x - 3, y + 2, 1.5, 1.5, 0, '#342716');
  }

  function heightScore() {
    return Math.max(0, Math.floor((floor - highest) / 10));
  }

  function updateControls() {
    const playing = phase === 'playing';
    overlay.hidden = playing;
    pause.hidden = !playing;
    pause.disabled = !playing;
    controls.forEach(button => { button.disabled = !playing; });
    updateScore();
  }

  function updateScore() {
    const height = heightScore();
    const points = height + crumbs * crumbValue;
    best = Math.max(best, points);
    for (const [label, value] of [[heightDisplay, height], [score, points], [record, best]]) {
      const text = String(value);
      if (label.textContent !== text) label.textContent = text;
    }
  }

  function halt() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    previous = null;
    heldKeys.clear();
    pointers.clear();
  }

  function stop(next, message, action) {
    halt();
    phase = next;
    status.textContent = message;
    start.textContent = action;
    updateControls();
    start.focus();
  }

  function tick(now) {
    frame = null;
    if (phase !== 'playing') return;
    const dt = previous === null ? 0 : Math.min((now - previous) / 1000, 0.04);
    previous = now;
    elapsed += dt;
    const directions = new Set([...heldKeys].map(key => keys.get(key)));
    for (const direction of pointers.values()) directions.add(direction);
    const direction = Number(directions.has(1)) - Number(directions.has(-1));
    const oldX = roll.x;
    const oldFeet = roll.y + radius;
    const newX = clamp(oldX + direction * speed * dt, radius, width - radius);
    roll.velocity += gravity * dt;
    const newFeet = oldFeet + roll.velocity * dt;
    roll.x = newX;
    roll.y = newFeet - radius;

    if (newFeet > oldFeet) {
      // Shelves are stored bottom-up. Check the first crossed shelf in falling order.
      for (let i = shelves.length - 1; i >= 0; i--) {
        const shelf = shelves[i];
        if (shelf.y < oldFeet || shelf.y > newFeet) continue;
        const crossing = (shelf.y - oldFeet) / (newFeet - oldFeet);
        const x = oldX + (newX - oldX) * crossing;
        if (Math.abs(x - shelf.x) > shelf.span / 2 + radius * 0.55) continue;
        roll.y = shelf.y - radius;
        roll.velocity = shelf.spring && Math.abs(x - shelf.x) <= 17 ? springLaunch : launch;
        break;
      }
    }

    highest = Math.min(highest, roll.y + radius);
    let touchedCloud = false;
    for (const shelf of shelves) {
      if (shelf.crumb && Math.hypot(roll.x - shelf.x, roll.y - (shelf.y - 27)) <= radius + 8) {
        shelf.crumb = false;
        crumbs += 1;
      }
      const cloud = shelf.cloud;
      if (cloud && Math.hypot((roll.x - cloudX(cloud)) / 28, (roll.y - cloud.y) / 20) <= 1) {
        touchedCloud = true;
      }
    }
    updateScore();
    camera = Math.min(camera, roll.y - height * 0.38);
    shelves = shelves.filter(shelf => shelf.y - camera < height + 24);
    extend();
    draw();
    if (touchedCloud || roll.y - camera > height + radius) {
      const reason = touchedCloud ? 'Dampfwolke getroffen.' : 'Runde beendet.';
      stop('ended', reason + ' Erreichte Höhe: ' + heightDisplay.textContent + '. Punkte: ' + score.textContent + '.', 'Erneut spielen');
      return;
    }
    frame = requestAnimationFrame(tick);
  }

  openButton.addEventListener('click', () => {
    phase = 'ready';
    reset();
    status.textContent = 'Bereit für den ersten Sprung?';
    start.textContent = 'Starten';
    updateControls();
    if (drawing) draw();
    else {
      start.disabled = true;
      status.textContent = 'Das Spielfeld ist in diesem Browser nicht verfügbar.';
    }
    dialog.showModal();
    if (!start.disabled) start.focus();
  });
  start.addEventListener('click', () => {
    if (!drawing || phase === 'playing') return;
    if (phase !== 'paused') reset();
    phase = 'playing';
    updateControls();
    draw();
    board.focus();
    frame = requestAnimationFrame(tick);
  });
  pause.addEventListener('click', () => stop('paused', 'Spiel pausiert.', 'Weiterspielen'));
  get('close-jump').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    halt();
    phase = 'ready';
    openButton.focus();
  });
  dialog.addEventListener('keydown', event => {
    const key = event.key.toLowerCase();
    if (phase !== 'playing' || !keys.has(key) || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    heldKeys.add(key);
  });
  dialog.addEventListener('keyup', event => heldKeys.delete(event.key.toLowerCase()));
  dialog.addEventListener('focusout', event => {
    if (!dialog.contains(event.relatedTarget)) haltAndPause();
  });
  function haltAndPause() {
    if (dialog.open && phase === 'playing') stop('paused', 'Spiel pausiert.', 'Weiterspielen');
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) haltAndPause();
  });

  for (const button of controls) {
    const direction = Number(button.dataset.jumpDirection);
    button.addEventListener('pointerdown', event => {
      if (phase !== 'playing' || event.button !== 0) return;
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, direction);
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      button.addEventListener(type, event => pointers.delete(event.pointerId));
    }
    button.addEventListener('click', event => {
      if (phase !== 'playing' || event.detail !== 0) return;
      roll.x = clamp(roll.x + direction * 18, radius, width - radius);
      draw();
    });
  }
})();
