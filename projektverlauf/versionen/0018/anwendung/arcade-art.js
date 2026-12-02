(() => {
  'use strict';
  const colors = {
    gold: '#ffc374', butter: '#ffe9a7', orange: '#de754f', red: '#e97877',
    leaf: '#8fd5ac', mint: '#c5f4dd', teal: '#4d9e97', blue: '#7fa9d9',
    milk: '#f9f4e3', ink: '#242e50', shade: '#18223d', pink: '#efb1cc',
  };

  function draw(canvas, image) {
    const ink = canvas.getContext?.('2d');
    if (!ink) return false;
    const c = colors;
    const box = (x, y, width, height, paint) => {
      ink.fillStyle = paint;
      ink.fillRect(x, y, width, height);
    };
    const oval = (x, y, rx, ry, paint, turn = 0) => {
      ink.beginPath();
      ink.ellipse(x, y, rx, ry, turn, 0, Math.PI * 2);
      ink.fillStyle = paint;
      ink.fill();
    };
    const path = (points, paint) => {
      ink.beginPath();
      ink.moveTo(...points[0]);
      for (const point of points.slice(1)) ink.lineTo(...point);
      ink.closePath();
      ink.fillStyle = paint;
      ink.fill();
    };
    const plate = (x, y, bright) => {
      oval(x, y + 3, 25, 19, c.shade);
      oval(x, y, 25, 19, bright ? c.mint : c.blue);
      oval(x, y, 18, 12, bright ? c.teal : c.ink);
      oval(x - 9, y - 9, 6, 2, c.milk, -.3);
    };
    const tray = () => {
      oval(49, 66, 35, 7, '#050e24aa');
      path([[9, 29], [80, 29], [94, 58], [18, 67]], c.blue);
      path([[16, 33], [76, 33], [84, 55], [25, 60]], c.ink);
      oval(42, 44, 13, 9, c.milk);
      oval(42, 44, 9, 6, c.gold);
      box(61, 39, 12, 14, c.leaf);
      box(60, 37, 14, 3, c.mint);
    };
    const bread = () => {
      oval(49, 60, 32, 11, c.orange);
      oval(49, 42, 35, 24, c.gold, -.18);
      for (const x of [36, 50, 64]) oval(x, 38, 4, 10, c.butter, -.6);
    };
    const coin = (x, y) => {
      oval(x, y + 5, 16, 16, c.orange);
      oval(x, y, 16, 16, c.gold);
      oval(x, y, 11, 11, c.butter);
      box(x - 2, y - 6, 4, 12, c.orange);
    };
    const weight = () => {
      oval(49, 22, 14, 12, c.gold);
      oval(49, 22, 7, 5, c.ink);
      path([[25, 28], [73, 28], [85, 67], [13, 67]], c.orange);
      path([[27, 30], [71, 30], [77, 61], [22, 61]], c.gold);
      box(34, 39, 30, 4, c.butter);
    };
    const pot = () => {
      box(8, 39, 13, 7, c.blue);
      box(77, 39, 13, 7, c.blue);
      path([[15, 29], [83, 29], [75, 67], [23, 67]], c.teal);
      box(22, 36, 6, 19, c.mint);
      oval(49, 29, 34, 8, c.blue);
      oval(49, 26, 34, 8, c.mint);
      box(43, 16, 12, 6, c.blue);
    };

    ink.clearRect(0, 0, 100, 80);
    switch (image) {
      case 'card':
        path([[22, 18], [63, 9], [78, 64], [34, 74]], c.ink);
        path([[26, 20], [60, 13], [73, 62], [37, 69]], c.blue);
        path([[52, 23], [65, 38], [52, 57], [39, 41]], c.milk);
        path([[52, 31], [60, 39], [52, 50], [45, 41]], c.gold);
        break;
      case 'Brot': case 'jump':
        bread();
        if (image === 'jump') {
          oval(43, 49, 2, 2, c.ink);
          oval(56, 49, 2, 2, c.ink);
          box(16, 69, 68, 4, c.blue);
          box(71, 26, 21, 4, c.mint);
        }
        break;
      case 'Apfel':
        oval(37, 46, 18, 23, c.orange, -.2);
        oval(60, 46, 19, 23, c.red, .2);
        box(47, 19, 4, 12, c.ink);
        oval(60, 20, 13, 5, c.leaf, -.38);
        oval(33, 39, 4, 7, c.milk, .25);
        break;
      case 'Käse':
        path([[16, 38], [79, 14], [87, 30], [87, 63], [16, 68]], c.orange);
        path([[16, 38], [79, 14], [87, 30], [45, 47]], c.butter);
        path([[45, 47], [87, 30], [87, 63], [45, 70]], c.gold);
        for (const [x, y] of [[54, 53], [72, 47], [80, 56]]) oval(x, y, 4, 3, c.orange);
        break;
      case 'Kakao':
        oval(75, 42, 14, 13, c.gold);
        oval(76, 42, 7, 7, c.ink);
        path([[14, 29], [73, 29], [65, 66], [25, 66]], c.red);
        oval(43, 29, 29, 9, c.pink);
        oval(43, 28, 22, 5, '#855067');
        oval(38, 27, 7, 2, c.milk);
        break;
      case 'Traube':
        oval(57, 14, 14, 6, c.leaf, -.4);
        for (const [x, y] of [[35, 28], [55, 27], [69, 34], [28, 46], [46, 46], [64, 51], [42, 62], [56, 66]]) {
          oval(x, y, 11, 11, '#8a72c2');
          oval(x - 3, y - 4, 4, 3, c.pink);
        }
        break;
      case 'Nuss':
        oval(40, 35, 16, 21, c.orange, .55);
        oval(57, 53, 14, 19, c.gold, .55);
        oval(36, 33, 6, 13, c.gold, .55);
        oval(53, 53, 5, 10, c.butter, .55);
        break;
      case 'left': case 'right': case 'up': case 'down':
        ink.save();
        ink.translate(50, 40);
        ink.rotate({left: 0, right: Math.PI, up: Math.PI / 2, down: -Math.PI / 2}[image]);
        oval(0, 0, 28, 28, c.gold);
        oval(0, 0, 22, 22, c.butter);
        ink.beginPath();
        ink.ellipse(0, 0, 21, 21, 0, Math.PI / 2, 3 * Math.PI / 2);
        ink.closePath();
        ink.fillStyle = c.orange;
        ink.fill();
        box(-2, -22, 4, 44, c.milk);
        oval(-9, -8, 3, 6, c.butter, -.5);
        oval(-12, 9, 3, 6, c.butter, .5);
        ink.restore();
        break;
      case 'route': case 'tray':
        tray();
        break;
      case 'goal':
        box(49, 17, 4, 50, c.milk);
        path([[53, 19], [81, 23], [53, 41]], c.gold);
        oval(50, 68, 22, 4, c.ink);
        break;
      case 'coin':
        coin(38, 47);
        coin(61, 33);
        break;
      case 'weight':
        weight();
        break;
      case 'soup':
        pot();
        break;
      case 'table-on': case 'table-off':
        box(12, 25, 6, 30, c.blue);
        box(82, 25, 6, 30, c.blue);
        plate(50, 40, image === 'table-on');
        if (image === 'table-on') {
          path([[40, 39], [44, 35], [49, 41], [58, 31], [62, 35], [49, 49]], c.milk);
        } else {
          box(43, 38, 14, 4, c.blue);
        }
        break;
      case 'sequence':
        box(7, 29, 23, 30, c.blue);
        box(38, 20, 23, 30, c.teal);
        box(69, 11, 23, 30, c.orange);
        for (const [x, y, paint] of [[18, 44, c.milk], [49, 35, c.mint], [80, 26, c.butter]]) {
          oval(x, y, 7, 7, paint);
        }
        break;
      case 'numbers':
        for (const [x, y, paint] of [[25, 47, c.blue], [50, 35, c.pink], [75, 47, c.gold]]) oval(x, y, 16, 16, paint);
        ink.fillStyle = c.ink;
        ink.font = 'bold 16px sans-serif';
        ink.textAlign = 'center';
        ['1', '2', '3'].forEach((value, i) => ink.fillText(value, 25 + i * 25, i === 1 ? 41 : 53));
        break;
      case 'oven':
        box(18, 14, 64, 53, c.blue);
        box(23, 30, 54, 31, c.ink);
        box(28, 35, 44, 21, c.orange);
        box(31, 49, 38, 3, c.gold);
        oval(63, 23, 4, 4, c.milk);
        oval(71, 23, 3, 3, c.gold);
        box(28, 21, 19, 4, c.shade);
        break;
      default: return false;
    }
    return true;
  }

  globalThis.SPEArcadeArt = draw;
})();
