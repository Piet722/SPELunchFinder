(() => {
  'use strict';
  const action = globalThis.SPEArcadeAction;
  if (!action || typeof document === 'undefined') return;

  action.attach = function attach(dialog) {
    const get = id => document.getElementById(id);
    const root = get('arcade-action');
    if (!root) return null;
    const canvas = get('arcade-action-canvas');
    const ink = canvas.getContext?.('2d');
    const surface = get('arcade-action-surface');
    const overlay = get('arcade-action-overlay');
    const message = get('arcade-action-message');
    const start = get('arcade-action-start');
    const pause = get('arcade-action-pause');
    const score = get('arcade-action-score');
    const time = get('arcade-action-time');
    const hearts = get('arcade-action-hearts');
    const best = get('arcade-action-best');
    const directions = get('arcade-action-dirs');
    const targetGrid = get('arcade-action-targets');
    const controlButtons = [...directions.querySelectorAll('button')];
    const record = new Map();
    const keys = new Map([
      ['arrowleft', 'left'], ['a', 'left'], ['arrowright', 'right'], ['d', 'right'],
      ['arrowup', 'up'], ['w', 'up'], ['arrowdown', 'down'], ['s', 'down'],
    ]);
    const heldKeys = new Set();
    const pointers = new Map();
    const tapBursts = new Map();
    const reduceMotion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
    let match;
    let phase = 'closed';
    let frame = null;
    let previous = null;
    let announcedTarget = -2;

    const tiles = Array.from({length: 9}, (_, index) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'action-target';
      tile.addEventListener('click', () => pressTarget(index));
      targetGrid.append(tile);
      return tile;
    });

    function setText(element, value) {
      const next = String(value);
      if (element.textContent !== next) element.textContent = next;
    }

    function updateDisplay() {
      const {state, rules} = match;
      const playing = phase === 'playing';
      const targets = rules.controls === 'targets';
      const oldBest = record.get(rules.id) || 0;
      if (state.score > oldBest) record.set(rules.id, state.score);
      setText(score, state.score);
      setText(best, record.get(rules.id) || 0);
      setText(time, Math.max(0, Math.ceil(rules.seconds - state.time)) + ' s');
      setText(hearts, '♥'.repeat(Math.max(0, state.hearts)) + '♡'.repeat(Math.min(3, 3 - state.hearts)));
      hearts.setAttribute('aria-label', Math.max(0, state.hearts) + ' von 3 Herzen');
      overlay.hidden = playing;
      pause.disabled = !playing;
      directions.hidden = targets;
      targetGrid.hidden = !targets || !playing;
      for (const button of controlButtons) {
        const vertical = button.dataset.direction === 'up' || button.dataset.direction === 'down';
        button.hidden = vertical && rules.controls !== 'all';
        button.disabled = !playing;
      }
      if (targets && announcedTarget !== state.target) {
        tiles.forEach((tile, index) => tile.setAttribute('aria-label', 'Feld ' + (index + 1) + (index === state.target ? ', Snack' : '')));
        announcedTarget = state.target;
      }
    }

    function draw() {
      if (ink) match.draw(ink, {reduceMotion: Boolean(reduceMotion?.matches)});
    }

    function halt() {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      previous = null;
      heldKeys.clear();
      pointers.clear();
      tapBursts.clear();
    }

    function finish() {
      halt();
      phase = 'finished';
      const {state} = match;
      let reason = 'Zeit abgelaufen.';
      if (state.cleared) reason = 'Spielfeld geschafft!';
      else if (state.hearts <= 0) reason = 'Runde vorbei.';
      message.textContent = reason + ' ' + state.score + ' Punkte.';
      start.textContent = 'Noch eine Runde';
      updateDisplay();
      start.focus();
    }

    function input(dt) {
      const active = new Set([...heldKeys].map(key => keys.get(key)));
      for (const direction of pointers.values()) active.add(direction);
      for (const [direction, seconds] of tapBursts) {
        active.add(direction);
        if (seconds > dt) tapBursts.set(direction, seconds - dt);
        else tapBursts.delete(direction);
      }
      return {
        x: Number(active.has('right')) - Number(active.has('left')),
        y: Number(active.has('down')) - Number(active.has('up')),
      };
    }

    function tick(now) {
      frame = null;
      if (phase !== 'playing') return;
      const dt = previous === null ? 0 : Math.min(.05, (now - previous) / 1000);
      previous = now;
      match.step(dt, input(dt));
      draw();
      updateDisplay();
      if (match.state.done) finish();
      else frame = requestAnimationFrame(tick);
    }

    function pressTarget(index) {
      if (phase !== 'playing' || match.rules.controls !== 'targets') return;
      match.press(index);
      draw();
      updateDisplay();
      if (match.state.done) finish();
    }

    function open(id, immediately = false) {
      halt();
      match = action.create(id);
      if (!match) return false;
      phase = 'ready';
      announcedTarget = -2;
      root.hidden = false;
      root.dataset.actionGame = id;
      canvas.setAttribute('aria-label', match.rules.name + ' Spielfeld');
      message.textContent = ink ? 'Bereit?' : 'Das Spielfeld ist in diesem Browser nicht verfügbar.';
      start.disabled = !ink;
      start.textContent = 'Starten';
      updateDisplay();
      draw();
      return immediately ? startRound() : false;
    }

    function close() {
      halt();
      phase = 'closed';
      root.hidden = true;
      match = null;
    }

    function pauseRound() {
      if (phase !== 'playing') return;
      halt();
      phase = 'paused';
      message.textContent = 'Spiel pausiert.';
      start.textContent = 'Weiterspielen';
      updateDisplay();
      start.focus();
    }

    function startRound() {
      if (!ink || !match || phase === 'playing') return false;
      if (phase === 'finished') match = action.create(match.rules.id);
      phase = 'playing';
      updateDisplay();
      draw();
      surface.focus();
      frame = requestAnimationFrame(tick);
      return true;
    }
    start.addEventListener('click', startRound);
    pause.addEventListener('click', pauseRound);

    function moveLane(direction) {
      if (direction === 'left' || direction === 'right') match.move(direction === 'left' ? -1 : 1);
    }

    dialog.addEventListener('keydown', event => {
      if (phase !== 'playing' || event.altKey || event.ctrlKey || event.metaKey) return;
      const key = event.key.toLowerCase();
      if (key === 'p') {
        event.preventDefault();
        if (!event.repeat) pauseRound();
      } else if (match.rules.controls === 'targets' && /^[1-9]$/.test(key)) {
        event.preventDefault();
        if (!event.repeat) pressTarget(Number(key) - 1);
      } else if (match.rules.controls !== 'targets' && keys.has(key)) {
        event.preventDefault();
        if (match.rules.controls === 'lanes') {
          if (!event.repeat) moveLane(keys.get(key));
        } else heldKeys.add(key);
      }
    });
    dialog.addEventListener('keyup', event => heldKeys.delete(event.key.toLowerCase()));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pauseRound();
    });
    globalThis.addEventListener?.('blur', pauseRound);

    for (const button of controlButtons) {
      const direction = button.dataset.direction;
      button.addEventListener('pointerdown', event => {
        if (phase !== 'playing' || event.button !== 0) return;
        event.preventDefault();
        button.setPointerCapture(event.pointerId);
        if (match.rules.controls === 'lanes') moveLane(direction);
        else {
          pointers.set(event.pointerId, direction);
          tapBursts.set(direction, .075);
        }
      });
      for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
        button.addEventListener(type, event => pointers.delete(event.pointerId));
      }
      button.addEventListener('pointercancel', () => tapBursts.delete(direction));
      button.addEventListener('click', event => {
        if (phase !== 'playing' || event.detail !== 0) return;
        if (match.rules.controls === 'lanes') moveLane(direction);
        else tapBursts.set(direction, .14);
      });
    }
    return {open, close};
  };
})();
