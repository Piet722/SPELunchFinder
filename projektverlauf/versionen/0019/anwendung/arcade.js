(() => {
  'use strict';
  function shuffle(values, random) {
    const result = [...values];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  const range = length => Array.from({length}, (_, index) => index);
  const tile = (id, label, options = {}) => ({id: String(id), label, ...options});
  const foods = ['Brot', 'Apfel', 'Käse', 'Kakao', 'Traube', 'Nuss'];

  function pairs(random) {
    const cards = shuffle([...foods, ...foods], random);
    const matched = new Set();
    let open = [];
    let attempts = 0;
    let message = 'Decke zwei Felder auf.';
    return {
      view: () => ({
        items: cards.map((name, i) => {
          const selected = open.includes(i) || matched.has(i);
          return tile(i, selected ? name : 'Verdecktes Feld ' + (i + 1), {
            mark: selected ? name : '?', selected, disabled: matched.has(i) || (open.length === 1 && selected),
          });
        }),
        progress: matched.size / cards.length,
        message, stats: matched.size / 2 + ' / 6 Paare · ' + attempts + ' Versuche', done: matched.size === cards.length,
      }),
      act(id) {
        const card = Number(id);
        if (matched.has(card)) return;
        if (open.length === 2) open = [];
        if (open.includes(card)) return;
        open.push(card);
        if (open.length === 1) {
          message = 'Wähle die zweite Karte.';
          return;
        }
        attempts++;
        const [first, second] = open;
        if (cards[first] === cards[second]) {
          matched.add(first);
          matched.add(second);
          open = [];
          message = matched.size === cards.length ? 'Alle Paare gefunden!' : 'Paar gefunden.';
        } else message = 'Zwei verschiedene Zutaten. Wähle die nächste Karte.';
      },
    };
  }

  function sequence(random) {
    const order = shuffle(foods, random).slice(0, 5);
    let memorizing = true;
    let index = 0;
    let mistakes = 0;
    let message = 'Lies von links nach rechts und von oben nach unten.';
    return {
      view: () => ({
        items: memorizing
          ? [...order.map((name, i) => tile(i, name, {disabled: true})), tile('begin', 'Reihenfolge verdecken')]
          : foods.map(name => tile(name, name, {disabled: order.slice(0, index).includes(name) || index === order.length})),
        progress: index / order.length,
        message, stats: memorizing ? '5 Zutaten' : index + ' / 5 · ' + mistakes + ' Fehler', done: index === order.length,
      }),
      act(id) {
        if (memorizing) {
          if (id !== 'begin') return;
          memorizing = false;
          message = 'Wähle die Zutaten in der gemerkten Reihenfolge.';
        } else if (index < order.length) {
          if (id === order[index]) {
            index++;
            message = index === order.length ? 'Das Rezept stimmt!' : 'Richtig. Welche Zutat kommt danach?';
          } else {
            mistakes++;
            message = 'Die Zutat ist an dieser Stelle falsch. Versuch es erneut.';
          }
        }
      },
    };
  }

  function numbers(random) {
    const values = shuffle(range(12).map(index => index + 1), random);
    let next = 1;
    let mistakes = 0;
    let message = 'Beginne bei 1.';
    return {
      view: () => ({
        items: values.map(n => tile(n, String(n), {selected: n < next, disabled: n < next})),
        progress: (next - 1) / 12,
        message, stats: next - 1 + ' / 12 · ' + mistakes + ' Fehler', done: next > 12,
      }),
      act(id) {
        if (next > 12) return;
        if (Number(id) === next) {
          next++;
          message = next > 12 ? 'Alle Zahlen gefunden!' : 'Jetzt ist die ' + next + ' dran.';
        } else {
          mistakes++;
          message = 'Gesucht ist die ' + next + '.';
        }
      },
    };
  }

  function quiz(makeQuestion) {
    return random => {
      let round = 0;
      let hits = 0;
      let question = makeQuestion(random);
      let message = 'Wähle eine Antwort.';
      return {
        view: () => ({
          items: round < 5 ? question.items : [],
          prompt: round < 5 ? question.prompt : '',
          progress: round / 5, won: hits >= 3,
          message, stats: Math.min(round + 1, 5) + ' / 5 Runden', done: round === 5,
        }),
        act(id) {
          if (round === 5) return;
          const correct = id === question.correct;
          if (correct) hits++;
          round++;
          if (round === 5) message = hits + ' von 5 richtig.';
          else {
            message = correct ? 'Richtig! Nächste Runde.' : 'Das war daneben. Versuch die nächste Runde.';
            question = makeQuestion(random);
          }
        },
      };
    };
  }

  const odd = quiz(random => {
    const count = 16;
    const different = Math.floor(random() * count);
    const patterns = [['◐', '◑', 'Linke Hälfte', 'Rechte Hälfte'], ['◒', '◓', 'Untere Hälfte', 'Obere Hälfte']];
    const [usual, other, usualLabel, otherLabel] = patterns[Math.floor(random() * patterns.length)];
    return {
      items: range(count).map(i => tile(i, i === different ? otherLabel : usualLabel, {
        mark: i === different ? other : usual,
      })),
      correct: String(different),
    };
  });

  const math = quiz(random => {
    const a = 12 + Math.floor(random() * 14);
    const b = 3 + Math.floor(random() * 8);
    const subtract = random() < 0.5;
    const answer = subtract ? a - b : a + b;
    return {
      prompt: a + (subtract ? ' − ' : ' + ') + b + ' = ?',
      items: shuffle([answer, answer - 2, answer + 1, answer + 3], random).map(n => tile(n, String(n))),
      correct: String(answer),
    };
  });

  const distance = (a, b, columns) =>
    Math.abs(Math.floor(a / columns) - Math.floor(b / columns)) + Math.abs(a % columns - b % columns);

  function maze() {
    const room = ['S.#..', '#.#..', '#....', '.###.', '...#Z'].join('');
    let location = 0;
    let moves = 0;
    let message = 'Das Tablett startet oben links.';
    return {
      view: () => ({
        columns: 5,
        items: [...room].map((cell, index) => {
          const label = cell === '#' ? 'Wand' : location === index ? 'Tablett' : cell === 'Z' ? 'Ausgabe' : 'Boden';
          return tile(index, label + ', Zeile ' + (Math.floor(index / 5) + 1) + ', Spalte ' + (index % 5 + 1), {
            mark: location === index ? '●' : cell === 'Z' ? '◎' : cell === '#' ? '' : '·',
            selected: location === index,
            disabled: cell === '#' || location === index || location === 24,
            wall: cell === '#',
          });
        }),
        message, stats: moves + ' Schritte', done: location === 24,
      }),
      act(id) {
        if (location === 24) return;
        const next = Number(id);
        if (room[next] === '#' || distance(location, next, 5) !== 1) {
          message = 'Wähle ein freies waagerechtes oder senkrechtes Nachbarfeld.';
          return;
        }
        location = next;
        moves++;
        message = location === 24 ? 'Das Tablett ist an der Ausgabe!' : 'Weiter zur Ausgabe unten rechts.';
      },
    };
  }

  function scale(random) {
    const weights = [20, 30, 45, 55, 70, 95];
    const target = shuffle(weights, random).slice(0, 3).reduce((sum, n) => sum + n, 0);
    const selected = new Set();
    let total = 0;
    let done = false;
    let message = 'Wähle drei Gewichte.';
    return {
      view: () => ({
        prompt: 'Ziel ' + target + ' g',
        items: weights.map(weight => tile(weight, weight + ' g', {selected: selected.has(weight), disabled: done})),
        visual: {tilt: selected.size ? Math.max(-13, Math.min(13, (target - total) / 5)) : 0},
        message, stats: total + ' g · ' + selected.size + ' / 3 Gewichte', done, toggle: true,
      }),
      act(id) {
        if (done) return;
        const weight = Number(id);
        if (selected.has(weight)) selected.delete(weight);
        else if (selected.size < 3) selected.add(weight);
        else {
          message = 'Nimm erst ein Gewicht von der Waage.';
          return;
        }
        total = [...selected].reduce((sum, n) => sum + n, 0);
        done = total === target && selected.size === 3;
        message = done ? 'Die Waage stimmt bis aufs Gramm!' : selected.size === 3 ? 'Tausche Gewichte, bis die Summe stimmt.' : 'Wähle insgesamt drei Gewichte.';
      },
    };
  }

  function soup() {
    const capacity = 15;
    const target = 9;
    let liters = 0;
    let moves = 0;
    let message = 'Der Topf fasst 15 Liter.';
    return {
      view: () => ({
        prompt: liters + ' / ' + target + ' Liter',
        items: [tile(4, '+4 Liter'), tile(7, '+7 Liter'), tile(-5, '−5 Liter')],
        visual: {level: liters / capacity},
        message, stats: moves + ' Züge', done: liters === target,
      }),
      act(id) {
        if (liters === target) return;
        const next = liters + Number(id);
        if (next > capacity || next < 0) {
          message = next > capacity ? 'Der Topf würde überlaufen.' : 'Dafür ist zu wenig Suppe im Topf.';
          return;
        }
        liters = next;
        moves++;
        message = liters === target ? 'Genau 9 Liter. Die Suppe kann serviert werden!' : 'Ziel sind genau 9 Liter.';
      },
    };
  }

  function switches(random) {
    const board = range(9).map(() => true);
    const flip = index => board.forEach((value, square) => {
      if (distance(index, square, 3) <= 1) board[square] = !value;
    });
    shuffle(range(9), random).slice(0, 4).forEach(flip);
    if (board.every(Boolean)) flip(4);
    let moves = 0;
    const done = () => board.every(Boolean);
    return {
      view: () => ({
        columns: 3,
        items: board.map((on, i) => tile(i, 'Tisch ' + (i + 1) + (on ? ', gedeckt' : ', frei'), {
          selected: on, mark: on ? '◉' : '○', disabled: done(),
        })),
        message: done() ? 'Alle Tische sind gedeckt!' : 'Ein Zug ändert auch die direkten Nachbartische.',
        stats: moves + ' Züge', done: done(), toggle: true,
      }),
      act(id) {
        if (done()) return;
        flip(Number(id));
        moves++;
      },
    };
  }

  function timer() {
    let startTime = null;
    let elapsed = null;
    return {
      view: () => ({
        columns: 1,
        prompt: '3 Sekunden',
        items: elapsed !== null ? [] : startTime === null ? [tile('start', 'Ofen starten')] : [tile('stop', 'Ofen stoppen')],
        message: elapsed === null ? startTime === null ? 'Starte den Ofen und zähle im Kopf.' : 'Der Ofen läuft. Stoppe nach genau 3 Sekunden.' :
          Math.round(elapsed / 10) === 300 ? 'Genau 3 Sekunden. Punktlandung!' :
            new Intl.NumberFormat('de-DE', {minimumFractionDigits: 2, maximumFractionDigits: 2}).format(Math.round(elapsed / 10) / 100) +
            ' Sekunden. Du warst ' + (elapsed < 3000 ? 'zu früh.' : 'zu spät.'),
        visual: {heat: startTime !== null && elapsed === null},
        done: elapsed !== null, won: elapsed !== null && Math.round(elapsed / 10) === 300,
      }),
      act(id, now) {
        if (id === 'start' && startTime === null) startTime = now;
        else if (id === 'stop' && startTime !== null && elapsed === null) elapsed = now - startTime;
      },
    };
  }

  const games = [
    {id: 'pairs', name: 'Paar-Tablett', guide: 'Decke zwei Karten auf und finde alle sechs Zutatenpaare.', create: pairs},
    {id: 'sequence', name: 'Rezeptfolge', guide: 'Präge dir die Zutaten ein und gib sie in derselben Reihenfolge wieder ein.', create: sequence},
    {id: 'numbers', name: 'Zahlensprint', guide: 'Tippe die zwölf Zahlen in aufsteigender Reihenfolge an.', create: numbers},
    {id: 'odd', name: 'Falsche Zutat', guide: 'Finde in fünf Runden die einzelne Scheibe, die anders ausgerichtet ist.', create: odd},
    {id: 'math', name: 'Kassen-Knobelei', guide: 'Löse fünf kurze Rechenaufgaben und wähle das passende Ergebnis.', create: math},
    {id: 'maze', name: 'Servierroute', guide: 'Bringe das Tablett durch die Gänge zur Ausgabe. Wähle jeweils ein freies Nachbarfeld.', create: maze},
    {id: 'scale', name: 'Küchenwaage', guide: 'Erreiche mit genau drei Gewichten die angegebene Grammzahl.', create: scale},
    {id: 'soup', name: 'Suppentopf', guide: 'Fülle und schöpfe ab, bis genau neun Liter im Topf sind.', create: soup},
    {id: 'switches', name: 'Menü-Mischer', guide: 'Decke alle Tische. Jede Auswahl ändert den Tisch und seine direkten Nachbarn.', create: switches},
    {id: 'timer', name: 'Ofenstopp', guide: 'Schätze drei Sekunden und stoppe den Ofen im richtigen Moment.', create: timer},
  ];
  globalThis.SPEArcade = Object.freeze(games);
  if (typeof document === 'undefined') return;

  const get = id => document.getElementById(id);
  const dialog = get('arcade-dialog');
  if (!dialog) return;
  const launch = get('open-arcade');
  const catalog = get('arcade-catalog');
  const grid = get('arcade-list');
  const actionGrid = get('arcade-action-list');
  const action = globalThis.SPEArcadeAction?.attach?.(dialog);
  const puzzle = get('arcade-puzzle');
  const table = get('arcade-table');
  const board = get('arcade-board');
  const stage = get('arcade-stage');
  const progress = get('arcade-progress');
  const title = get('arcade-game-title');
  const message = get('arcade-message');
  const stats = get('arcade-stats');
  const prompt = get('arcade-prompt');
  const restart = get('arcade-restart');
  const heading = get('arcade-title');
  let current;
  let session;
  let catalogFocus;

  function showCatalog() {
    action?.close();
    session = null;
    table.hidden = true;
    catalog.hidden = false;
    (catalogFocus || heading).focus();
  }

  const artwork = {
    pairs: 'card', sequence: 'sequence', numbers: 'numbers', odd: 'left', math: 'coin',
    maze: 'route', scale: 'weight', soup: 'soup', switches: 'table-on', timer: 'oven',
  };

  function art(image, className) {
    if (typeof globalThis.SPEArcadeArt !== 'function') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 100;
    canvas.height = 80;
    canvas.className = className;
    canvas.setAttribute('aria-hidden', 'true');
    return globalThis.SPEArcadeArt(canvas, image) ? canvas : null;
  }

  function tileArt(item) {
    switch (current.id) {
      case 'pairs': return item.selected ? item.label : 'card';
      case 'sequence': return foods.includes(item.label) ? item.label : '';
      case 'odd': return {'◐': 'left', '◑': 'right', '◒': 'down', '◓': 'up'}[item.mark];
      case 'maze': return item.selected ? 'tray' : item.mark === '◎' ? 'goal' : '';
      case 'scale': return 'weight';
      case 'switches': return item.selected ? 'table-on' : 'table-off';
      default: return '';
    }
  }

  function render(focusId, previousSquare) {
    const view = session.view();
    prompt.textContent = view.prompt || '';
    stats.textContent = view.stats || '';
    message.textContent = view.message;
    stage.dataset.result = view.done ? view.won === false ? 'done' : 'win' : 'playing';
    stage.dataset.heat = String(Boolean(view.visual?.heat));
    stage.style.setProperty('--arcade-level', (view.visual?.level || 0) * 100 + '%');
    stage.style.setProperty('--arcade-tilt', (view.visual?.tilt || 0) + 'deg');
    progress.hidden = view.progress === undefined;
    progress.style.setProperty('--arcade-progress', (view.progress || 0) * 100 + '%');
    board.style.setProperty('--arcade-columns', view.columns || 4);
    board.replaceChildren(...view.items.map(item => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'button arcade-tile';
      button.dataset.item = item.id;
      button.dataset.selected = String(Boolean(item.selected));
      if (item.wall) button.dataset.wall = 'true';
      if (view.toggle) button.setAttribute('aria-pressed', String(Boolean(item.selected)));
      button.setAttribute('aria-label', item.label);
      if (view.prompt) button.setAttribute('aria-describedby', 'arcade-prompt');
      const image = tileArt(item);
      const sprite = image ? art(image, 'arcade-sprite') : null;
      const showLabel = !sprite || current.id === 'sequence' || current.id === 'scale';
      if (sprite) button.append(sprite);
      if (showLabel) {
        const label = document.createElement('span');
        label.textContent = item.mark ?? item.label;
        button.append(label);
      }
      if (current.id === 'maze' && item.selected && previousSquare !== undefined && previousSquare !== item.id) {
        const from = Number(previousSquare);
        const to = Number(item.id);
        button.dataset.motion = 'slide';
        button.style.setProperty('--slide-x', (from % 5 - to % 5) * 100 + '%');
        button.style.setProperty('--slide-y', (Math.floor(from / 5) - Math.floor(to / 5)) * 100 + '%');
      } else if (item.id === focusId) {
        button.dataset.motion = current.id === 'pairs' && item.selected ? 'flip' : 'tap';
      }
      button.disabled = Boolean(item.disabled || view.done);
      return button;
    }));
    if (focusId === undefined) return;
    const available = [...board.querySelectorAll('button:not(:disabled)')];
    const next = available.find(button => button.dataset.item === focusId);
    (next || available[0] || restart).focus();
  }

  function begin(game, immediately = false) {
    action?.close();
    puzzle.hidden = Boolean(game.controls);
    current = game;
    stage.dataset.game = game.id;
    session = game.controls ? null : game.create(Math.random);
    title.textContent = game.name;
    get('arcade-guide').textContent = game.guide;
    catalog.hidden = true;
    table.hidden = false;
    if (game.controls) {
      if (action.open(game.id, immediately)) return;
    } else render();
    title.focus();
  }

  function catalogButton(id, image, name, guide, open, existingDialog, destination = grid) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'arcade-card';
    button.dataset.game = id;
    const label = document.createElement('strong');
    label.textContent = name;
    const hint = document.createElement('span');
    hint.textContent = guide;
    button.append(label, hint);
    const preview = art(image, 'arcade-preview');
    if (preview) button.append(preview);
    button.addEventListener('click', () => {
      catalogFocus = button;
      open();
    });
    existingDialog?.addEventListener('close', () => {
      if (dialog.open) button.focus();
    });
    destination.append(button);
  }

  if (action) {
    for (const game of globalThis.SPEArcadeAction.definitions) {
      catalogButton(game.id, game.art, game.name, game.guide, () => begin(game), null, actionGrid);
    }
  } else {
    actionGrid.hidden = true;
    get('arcade-action-list-title').hidden = true;
  }
  catalogButton('tray', 'tray', 'Tablett-Tour', 'Weiche den Servierwagen aus und bring das Tablett ans Ziel.', () => get('open-game').click(), get('game-dialog'));
  catalogButton('jump', 'jump', 'Krümel-Kletterei', 'Spring über Regale und weiche den Dampfwolken aus.', () => get('open-jump').click(), get('jump-dialog'));
  for (const game of games) catalogButton(game.id, artwork[game.id], game.name, game.guide, () => begin(game));

  launch.addEventListener('click', () => {
    catalogFocus = null;
    dialog.showModal();
    showCatalog();
  });
  get('arcade-close').addEventListener('click', () => dialog.close());
  get('arcade-back').addEventListener('click', showCatalog);
  restart.addEventListener('click', () => begin(current, true));
  dialog.addEventListener('close', () => {
    action?.close();
    session = null;
    launch.focus();
  });
  board.addEventListener('click', event => {
    const button = event.target.closest('button[data-item]');
    if (!session || !button || button.disabled) return;
    const previousSquare = current.id === 'maze' ? session.view().items.find(item => item.selected)?.id : undefined;
    session.act(button.dataset.item, performance.now());
    render(button.dataset.item, previousSquare);
  });
})();
