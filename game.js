(() => {
  'use strict';

  const dialog = document.getElementById('game-dialog');
  const canvas = document.getElementById('game-canvas');
  const context = canvas.getContext('2d');
  const openButton = document.getElementById('open-game');
  if (!context) {
    openButton.disabled = true;
    openButton.title = 'Das Spielfeld ist in diesem Browser nicht verfügbar.';
    return;
  }
  const closeButton = document.getElementById('close-game');
  const board = document.getElementById('game-board');
  const overlay = document.getElementById('game-overlay');
  const status = document.getElementById('game-status');
  const startButton = document.getElementById('game-start');
  const pauseButton = document.getElementById('game-pause');
  const score = document.getElementById('game-score');
  const best = document.getElementById('game-best');
  const moveButtons = [...dialog.querySelectorAll('[data-game-move]')];
  const size = 56;
  const columns = 7;
  const rows = 8;
  const origin = () => ({x: 3, y: rows - 1});
  const lanes = [
    {row: 1, speed: 1.26, starts: [-0.95, 4], length: 1.5, color: '#b04d43'},
    {row: 2, speed: -1.43, starts: [0.2, 4.9], length: 1.2, color: '#397b76'},
    {row: 4, speed: 1.12, starts: [0.4, 4.2], length: 1.48, color: '#b56b32'},
    {row: 5, speed: -1.59, starts: [-1.4, 2.4], length: 1.35, color: '#b04d43'},
    {row: 6, speed: 1.31, starts: [0.1, 4.4], length: 1.35, color: '#397b76'},
  ];
  const directions = {up: [0,-1], left: [-1,0], down: [0,1], right: [1,0]};
  const keys = {arrowup:'up', arrowleft:'left', arrowdown:'down', arrowright:'right', w:'up', a:'left', s:'down', d:'right'};
  let position = origin();
  let elapsed = 0;
  let served = 0;
  let record = 0;
  let phase = 'ready';
  let frame = null;
  let previous = null;

  function cartX(lane, start) {
    const distance = lane.speed * elapsed * Math.min(1 + served * 0.13, 1.9);
    const shift = (served % 7) * (lane.row % 3 - 0.7) * 0.49;
    const loop = columns + 4;
    return (((start + shift + distance + 2) % loop + loop) % loop) - 2;
  }

  function collides() {
    const lane = lanes.find(lane => lane.row === position.y);
    if (!lane) return false;
    const center = position.x + 0.5;
    return lane.starts.some(start => {
      const left = cartX(lane, start);
      return center + 0.23 > left && center - 0.23 < left + lane.length;
    });
  }

  function box(x, y, width, height, color) {
    context.fillStyle = color;
    context.fillRect(x, y, width, height);
  }

  function oval(x, y, radiusX, radiusY, color) {
    context.fillStyle = color;
    context.beginPath();
    context.ellipse(x, y, radiusX, radiusY, 0, 0, Math.PI * 2);
    context.fill();
  }

  function drawCart(lane, start) {
    const x = cartX(lane, start) * size;
    const y = lane.row * size;
    const width = lane.length * size;
    box(x + 3, y + 15, width - 2, 33, '#523332');
    box(x + 5, y + 42, 10, 9, '#2b3234');
    box(x + width - 14, y + 42, 10, 9, '#2b3234');
    box(x, y + 10, width, 33, lane.color);
    box(x + 4, y + 13, width - 8, 24, '#f2d4ac');
    box(x + 6, y + 36, width - 12, 3, '#7b553f');
    oval(x + width * 0.33, y + 25, 10, 8, '#fff2d6');
    oval(x + width * 0.33, y + 25, 6, 4, '#a95732');
    box(x + width * 0.62, y + 19, 9, 12, '#7b5636');
    box(lane.speed > 0 ? x + 3 : x + width - 6, y + 19, 3, 12, '#fff1cb');
  }

  function draw() {
    for (let row = 0; row < rows; row++) {
      const open = row === 0 || row === 3 || row === rows - 1;
      const colors = row === 0 ? ['#aed0ad','#b9d8b7'] : row === 3 ? ['#e1ba87','#e9c496'] : ['#efd8b5','#f5e1c4'];
      for (let col = 0; col < columns; col++) {
        box(col * size, row * size, size, size, open ? colors[col % 2] : row % 2 ? '#bea381' : '#cbb291');
        if (open) box(col * size, row * size, 1, size, '#89694a33');
        else box(col * size + 8, row * size + size - 3, 30, 2, '#fff4d580');
      }
    }
    context.font = 'bold 12px system-ui, sans-serif';
    context.textBaseline = 'middle';
    context.fillStyle = '#243e35';
    context.fillText('AUSGABE', 12, 17);
    context.fillStyle = '#573f29';
    context.fillText('KÜCHE', 12, canvas.height - 17);
    lanes.forEach(lane => lane.starts.forEach(start => drawCart(lane, start)));

    const x = position.x * size + size / 2;
    const y = position.y * size + size / 2;
    oval(x + 2, y + 7, 18, 19, '#352f2d45');
    box(x - 16, y - 16, 32, 32, '#303b47');
    box(x - 13, y - 13, 26, 26, '#376d91');
    oval(x, y, 10, 10, '#fff6dc');
    oval(x + 1, y + 1, 6, 6, '#e19335');
    oval(x - 2, y - 2, 3, 2, '#609a50');
  }

  function updateControls() {
    const playing = phase === 'playing';
    const paused = phase === 'paused';
    const available = playing || paused;
    moveButtons.forEach(button => { button.disabled = !available; });
    pauseButton.disabled = !available;
    pauseButton.textContent = paused ? 'Weiter' : 'Pause';
    overlay.hidden = playing;
    score.textContent = String(served);
    best.textContent = String(record);
  }

  function halt() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    previous = null;
  }

  function end() {
    halt();
    phase = 'ended';
    status.textContent = 'Servierwagen getroffen. Serviert: ' + served + '.';
    startButton.textContent = 'Erneut spielen';
    updateControls();
    startButton.focus();
  }

  function tick(now) {
    frame = null;
    if (phase !== 'playing') return;
    if (previous !== null) elapsed += Math.min((now - previous) / 1000, 0.05);
    previous = now;
    draw();
    if (collides()) end();
    else frame = requestAnimationFrame(tick);
  }

  function begin() {
    if (phase === 'playing') return;
    if (phase !== 'paused') {
      served = 0;
      position = origin();
      elapsed = 0;
    }
    phase = 'playing';
    updateControls();
    draw();
    board.focus();
    frame = requestAnimationFrame(tick);
  }

  function pause() {
    halt();
    phase = 'paused';
    status.textContent = 'Spiel pausiert.';
    startButton.textContent = 'Weiterspielen';
    updateControls();
    startButton.focus();
  }

  function move(direction) {
    if (phase !== 'playing') return;
    const [dx, dy] = directions[direction];
    position.x = Math.min(columns - 1, Math.max(0, position.x + dx));
    position.y = Math.min(rows - 1, Math.max(0, position.y + dy));
    if (position.y === 0) {
      served++;
      record = Math.max(served, record);
      position = origin();
      elapsed = 0;
      updateControls();
    }
    draw();
    if (collides()) end();
  }

  openButton.addEventListener('click', () => {
    phase = 'ready';
    elapsed = 0;
    served = 0;
    position = origin();
    status.textContent = 'Bereit für die erste Runde?';
    startButton.textContent = 'Starten';
    updateControls();
    draw();
    dialog.showModal();
    startButton.focus();
  });
  startButton.addEventListener('click', begin);
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    halt();
    phase = 'ready';
    openButton.focus();
  });
  pauseButton.addEventListener('click', () => {
    if (phase === 'playing') pause();
    else if (phase === 'paused') begin();
  });
  dialog.addEventListener('keydown', event => {
    const key = event.key.toLowerCase();
    if (phase !== 'playing' || !Object.hasOwn(keys, key) || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    if (!event.repeat) move(keys[key]);
  });
  moveButtons.forEach(button => button.addEventListener('click', () => move(button.dataset.gameMove)));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && phase === 'playing') pause();
  });
})();
