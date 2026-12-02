(() => {
  'use strict';
  const width = 520;
  const height = 320;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const laneX = lane => 140 + lane * 120;
  const runnerY = 265;
  const tint = {
    gold: '#ffc56d', lime: '#c4f493', mint: '#86f0cd', coral: '#ff8b86',
    ink: '#15263e', blue: '#8ebcf2', paper: '#fff3d4',
  };
  const layouts = [
    [98, 55], [405, 248], [248, 83], [427, 63], [147, 245],
    [333, 245], [57, 259], [354, 72], [262, 182],
  ];

  function rect(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  function oval(ctx, x, y, w, h, color) {
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
  function mark(ctx, x, y, points, color) {
    ctx.beginPath();
    ctx.moveTo(x + points[0][0], y + points[0][1]);
    for (const [dx, dy] of points.slice(1)) ctx.lineTo(x + dx, y + dy);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }
  function snack(ctx, x, y, color = tint.gold, radius = 13) {
    oval(ctx, x, y + 4, radius, radius, '#141a31');
    oval(ctx, x, y, radius, radius, color);
    oval(ctx, x - 3, y - 4, radius * .45, radius * .24, tint.paper);
    oval(ctx, x + 3, y + 4, 2, 2, '#6d553c');
  }
  function hazard(ctx, x, y, size = 14) {
    mark(ctx, x, y, [[0, -size], [size, size - 2], [-size, size - 2]], tint.coral);
    rect(ctx, x - 1.5, y - size * .5, 3, size * .8, '#412940');
    oval(ctx, x, y + size * .53, 1.6, 1.6, '#412940');
  }
  function runner(ctx, x, y, color = tint.mint) {
    oval(ctx, x, y + 9, 21, 13, '#0f1d33');
    oval(ctx, x, y, 18, 14, color);
    oval(ctx, x, y - 4, 11, 6, tint.ink);
    boxEyes(ctx, x, y - 4);
  }
  function boxEyes(ctx, x, y) {
    rect(ctx, x - 6, y - 1, 3, 3, tint.paper);
    rect(ctx, x + 3, y - 1, 3, 3, tint.paper);
  }

  const definitions = [
    {
      id: 'catch', name: 'Pfannenfänger', art: 'soup', seconds: 32, controls: 'horizontal', color: '#283b51',
      guide: 'Fang Gebäck und goldene Snacks in der Pfanne. Heiße Stücke kosten ein Herz.',
      seed: () => ({x: width / 2, falling: [], spawn: .4, streak: 0}),
      update(state, dt, {x}, random) {
        state.x = clamp(state.x + x * 280 * dt, 44, width - 58);
        state.spawn -= dt;
        if (state.spawn <= 0) {
          const roll = random();
          const item = roll < .24 ? 'hot' : roll > .88 ? 'gold' : 'regular';
          state.falling.push({x: 35 + random() * (width - 70), y: -15, item});
          state.spawn += Math.max(.32, .91 - state.time * .017);
        }
        const remaining = [];
        for (const drop of state.falling) {
          const oldY = drop.y;
          drop.y += (158 + state.time * 2.4) * dt;
          if (oldY < runnerY && drop.y >= runnerY && Math.abs(state.x - drop.x) < 52) {
            if (drop.item === 'hot') {
              state.hearts--;
              state.streak = 0;
              state.hit = .24;
            } else {
              state.streak++;
              state.score += (drop.item === 'gold' ? 25 : 10) + Math.min(state.streak - 1, 5) * 2;
              state.good = .20;
            }
          } else if (drop.y < height + 18) remaining.push(drop);
          else if (drop.item !== 'hot') state.streak = 0;
        }
        state.falling = remaining;
      },
      paint(ctx, state) {
        for (const drop of state.falling) {
          if (drop.item === 'hot') hazard(ctx, drop.x, drop.y);
          else snack(ctx, drop.x, drop.y, drop.item === 'gold' ? tint.gold : tint.lime);
        }
        rect(ctx, state.x + 37, runnerY + 1, 21, 8, tint.gold);
        oval(ctx, state.x, runnerY + 8, 41, 15, tint.ink);
        oval(ctx, state.x, runnerY + 2, 41, 11, tint.mint);
        oval(ctx, state.x, runnerY + 2, 31, 7, '#456b7a');
      },
    },
    {
      id: 'lanes', name: 'Blechflitzer', art: 'tray', seconds: 35, controls: 'lanes', color: '#3e3459',
      guide: 'Wechsle die Spur, weiche den Blechen aus und sammle die Sternsnacks.',
      seed: () => ({lane: 1, x: laneX(1), waves: [], spawn: .45, distance: 0}),
      move(state, direction) { state.lane = clamp(state.lane + direction, 0, 2); },
      update(state, dt, input, random) {
        const to = laneX(state.lane);
        state.x += clamp(to - state.x, -720 * dt, 720 * dt);
        state.distance += dt * (185 + 4 * state.time);
        state.spawn -= dt;
        if (state.spawn <= 0) {
          const closed = Math.floor(random() * 3);
          const prize = (closed + (random() < .5 ? 1 : 2)) % 3;
          state.waves.push({lane: closed, y: -25, blocked: true}, {lane: prize, y: -25, blocked: false});
          state.spawn += Math.max(.55, 1.08 - .011 * state.time);
        }
        state.waves = state.waves.filter(item => {
          const oldY = item.y;
          item.y += (185 + 4 * state.time) * dt;
          const crossed = oldY < runnerY && item.y >= runnerY;
          if (crossed && Math.abs(laneX(item.lane) - state.x) < 48) {
            if (item.blocked) {
              state.hearts--;
              state.hit = .24;
            } else {
              state.score += 20;
              state.good = .20;
            }
            return false;
          }
          if (crossed && item.blocked) state.score += 5;
          return item.y < height + 30;
        });
      },
      paint(ctx, state) {
        rect(ctx, 78, 0, 364, height, '#1d213e');
        for (const x of [78, 442]) rect(ctx, x, 0, 3, tint.blue);
        for (const x of [200, 320]) {
          for (let y = state.distance % 54 - 54; y < height; y += 54) rect(ctx, x, y, 2, 24, '#8e88b8');
        }
        for (const item of state.waves) {
          const x = laneX(item.lane);
          if (item.blocked) {
            rect(ctx, x - 36, item.y - 17, 72, 34, tint.coral);
            rect(ctx, x - 30, item.y - 11, 60, 22, '#582e4d');
            hazard(ctx, x, item.y, 13);
          } else snack(ctx, x, item.y);
        }
        runner(ctx, state.x, runnerY);
      },
    },
    {
      id: 'kick', name: 'Küchen-Kick', art: 'table-on', seconds: 45, controls: 'horizontal', color: '#225047',
      guide: 'Halte den Ball mit dem Schieber im Spiel und räume alle Gebäckstücke ab.',
      seed() {
        const bricks = Array.from({length: 21}, (_, i) => ({
          x: 65 + i % 7 * 64, y: 38 + Math.floor(i / 7) * 30, row: Math.floor(i / 7),
        }));
        return {x: 260, ball: {x: 260, y: 230, vx: 156, vy: -198}, bricks};
      },
      update(state, dt, {x}) {
        state.x = clamp(state.x + x * 310 * dt, 52, width - 52);
        let {ball} = state;
        const oldX = ball.x;
        const oldY = ball.y;
        ball.x += ball.vx * dt;
        ball.y += ball.vy * dt;
        if (ball.x < 9 || ball.x > width - 9) {
          ball.x = clamp(ball.x, 9, width - 9);
          ball.vx *= -1;
        }
        if (ball.y < 9) {
          ball.y = 9;
          ball.vy = Math.abs(ball.vy);
        }
        if (oldY <= 282 && ball.y > 282 && Math.abs(ball.x - state.x) < 58) {
          ball.y = 282;
          ball.vx = (ball.x - state.x) * 5.2;
          ball.vy = -clamp(Math.abs(ball.vy) + 10, 200, 320);
          state.good = .15;
        }
        const hit = state.bricks.findIndex(brick => Math.abs(ball.x - brick.x) < 36 && Math.abs(ball.y - brick.y) < 18);
        if (hit >= 0) {
          const brick = state.bricks[hit];
          if (Math.abs(oldX - brick.x) >= 36) ball.vx *= -1;
          else ball.vy *= -1;
          ball.x = oldX;
          ball.y = oldY;
          state.bricks.splice(hit, 1);
          state.score += 15;
          state.good = .15;
          if (!state.bricks.length) state.cleared = true;
        }
        if (ball.y > height + 12) {
          state.hearts--;
          state.hit = .25;
          state.ball = {x: state.x, y: 235, vx: state.x < width / 2 ? 145 : -145, vy: -210};
        }
      },
      paint(ctx, state) {
        const layers = [tint.coral, tint.gold, tint.lime];
        for (const {x, y, row} of state.bricks) {
          rect(ctx, x - 28, y - 8, 56, 20, '#163b3a');
          rect(ctx, x - 28, y - 10, 56, 17, layers[row]);
          rect(ctx, x - 21, y - 7, 42, 3, '#fff0bdad');
        }
        rect(ctx, state.x - 50, 289, 100, 11, tint.mint);
        rect(ctx, state.x - 37, 291, 74, 3, '#5d9c8b');
        oval(ctx, state.ball.x, state.ball.y, 8, 8, tint.paper);
      },
    },
    {
      id: 'courier', name: 'Krümel-Kurier', art: 'goal', seconds: 36, controls: 'all', color: '#233f63',
      guide: 'Sammle acht Snacks ein. Die roten Küchenwagen sind in Bewegung.',
      seed: () => ({x: 46, y: 151, snacks: 0, invincible: 0, guards: [], target: layouts[0]}),
      update(state, dt, input) {
        const magnitude = Math.hypot(input.x, input.y) || 1;
        state.x = clamp(state.x + input.x / magnitude * 194 * dt, 20, width - 20);
        state.y = clamp(state.y + input.y / magnitude * 194 * dt, 20, height - 20);
        state.guards = [
          [260 + 158 * Math.cos(state.time * 1.28), 97 + 33 * Math.sin(state.time * 2.1)],
          [260 + 145 * Math.sin(state.time * 1.16), 218 + 32 * Math.cos(state.time * 1.8)],
        ];
        state.invincible = Math.max(0, state.invincible - dt);
        if (!state.invincible && state.guards.some(([x, y]) => Math.hypot(state.x - x, state.y - y) < 34)) {
          state.hearts--;
          state.invincible = 1.0;
          state.hit = .25;
        }
        if (Math.hypot(state.x - state.target[0], state.y - state.target[1]) < 27) {
          state.snacks++;
          state.score += 20;
          state.good = .20;
          if (state.snacks === 8) state.cleared = true;
          else state.target = layouts[state.snacks];
        }
      },
      paint(ctx, state) {
        for (let y = 0; y < height; y += 48) rect(ctx, 0, y, width, 1, '#c6e7ff42');
        for (let x = 20; x < width; x += 48) rect(ctx, x, 0, 1, height, '#c6e7ff42');
        if (!state.cleared) snack(ctx, ...state.target);
        for (const [x, y] of state.guards) {
          rect(ctx, x - 26, y - 12, 52, 24, '#52344a');
          rect(ctx, x - 22, y - 10, 44, 18, tint.coral);
          hazard(ctx, x, y, 11);
        }
        runner(ctx, state.x, state.y, state.invincible ? tint.blue : tint.mint);
      },
    },
    {
      id: 'pop', name: 'Snack-Pop', art: 'Apfel', seconds: 24, controls: 'targets', color: '#52365b',
      guide: 'Triff den aufpoppenden Snack per Klick, Touch oder Taste 1–9. Fehlgriffe kosten Herzen.',
      seed: () => ({target: -1, next: .34, hits: 0}),
      update(state, dt, input, random) {
        state.next -= dt;
        if (state.next <= 0) {
          state.target = Math.floor(random() * 9);
          state.next = Math.max(.40, 1.10 - state.hits * .045);
        }
      },
      press(state, position) {
        if (state.target === -1) return;
        if (position === state.target) {
          state.hits++;
          state.score += 10 + Math.min(20, state.hits);
          state.good = .2;
        } else {
          state.hearts--;
          state.hit = .24;
        }
        state.target = -1;
        state.next = .17;
      },
      paint(ctx, state, report) {
        const cellWidth = width / 3;
        const cellHeight = height / 3;
        for (let index = 0; index < 9; index++) {
          const x = (index % 3 + .5) * cellWidth;
          const y = (Math.floor(index / 3) + .5) * cellHeight;
          oval(ctx, x, y + 5, 49, 37, '#2b2041');
          oval(ctx, x, y, 45, 33, '#392649');
          if (index === state.target) {
            const reduced = report?.reduceMotion;
            const size = reduced ? 24 : Math.min(25, 16 + Math.max(0, state.next) * 17);
            snack(ctx, x, y, tint.gold, size);
          }
          ctx.fillStyle = '#e6d3ec';
          ctx.textAlign = 'center';
          ctx.font = 'bold 16px system-ui, sans-serif';
          ctx.fillText(String(index + 1), x + 60, y - 30);
        }
      },
    },
  ];

  const neutral = {x: 0, y: 0};
  function create(id, random = Math.random) {
    const rules = definitions.find(game => game.id === id);
    if (!rules) return null;
    const state = {
      ...rules.seed(), time: 0, score: 0, hearts: 3, hit: 0, good: 0, done: false, cleared: false,
    };
    return {
      rules, state,
      step(seconds, input = neutral) {
        if (state.done || seconds <= 0) return;
        for (let remaining = seconds; remaining > 0.00001 && !state.done;) {
          const dt = Math.min(remaining, .0167, rules.seconds - state.time);
          state.time += dt;
          state.hit = Math.max(0, state.hit - dt);
          state.good = Math.max(0, state.good - dt);
          rules.update(state, dt, input, random);
          state.done = state.hearts <= 0 || state.cleared || state.time >= rules.seconds - .000001;
          remaining -= dt;
        }
      },
      move(direction) {
        if (!state.done) rules.move?.(state, direction);
      },
      press(position) {
        if (state.done) return;
        rules.press?.(state, position);
        state.done = state.hearts <= 0;
      },
      draw(ctx, options = {}) {
        rect(ctx, 0, 0, width, height, rules.color);
        rules.paint(ctx, state, options);
        if (!options.reduceMotion && (state.hit || state.good)) {
          ctx.strokeStyle = state.hit ? tint.coral : tint.mint;
          ctx.lineWidth = 5;
          ctx.strokeRect(2, 2, width - 4, height - 4);
        }
      },
    };
  }
  globalThis.SPEArcadeAction = {definitions, create};
})();
