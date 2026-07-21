// Conway's Game of Life, drawn on a fixed full-page canvas behind the content.
// Click anywhere to stamp an r-pentomino (chaotic, long-lived). Runs on its own.
(function () {
  const canvas = document.getElementById("life");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const CELL = 18;       // pixel size of each grid cell
  const SEED = 0.045;    // fraction of cells alive on (re)seed
  const TICK = 150;      // ms between generations

  let cols, rows, grid, w, h, resizeTimer;

  function setup() {
    const dpr = window.devicePixelRatio || 1;
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / CELL);
    rows = Math.ceil(h / CELL);
    if (!grid || grid.length !== cols * rows) {
      grid = new Uint8Array(cols * rows);
    }
  }

  function seed(p) {
    for (let i = 0; i < grid.length; i++) grid[i] = Math.random() < p ? 1 : 0;
  }

  function step() {
    const next = new Uint8Array(cols * rows);
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        let n = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (!dx && !dy) continue;
            const nx = (x + dx + cols) % cols;
            const ny = (y + dy + rows) % rows;
            n += grid[ny * cols + nx];
          }
        }
        const alive = grid[y * cols + x];
        next[y * cols + x] =
          (alive && (n === 2 || n === 3)) || (!alive && n === 3) ? 1 : 0;
      }
    }
    grid = next;
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(138,90,43,0.19)";
    const s = CELL * 0.66;
    const o = (CELL - s) / 2;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        if (!grid[y * cols + x]) continue;
        ctx.beginPath();
        ctx.roundRect(x * CELL + o, y * CELL + o, s, s, 2);
        ctx.fill();
      }
    }
  }

  function stamp(cx, cy) {
    // r-pentomino
    const cells = [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]];
    for (const [dx, dy] of cells) {
      const x = (cx + dx - 1 + cols) % cols;
      const y = (cy + dy - 1 + rows) % rows;
      grid[y * cols + x] = 1;
    }
  }

  setup();
  seed(SEED);
  draw();
  setInterval(function () { step(); draw(); }, TICK);

  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      grid = null;
      setup();
      seed(SEED);
      draw();
    }, 200);
  });

  document.addEventListener("click", function (e) {
    stamp(Math.floor(e.clientX / CELL), Math.floor(e.clientY / CELL));
    draw();
  });

  // Easter egg: the dagger reveals a line about playing winger.
  const egg = document.getElementById("egg");
  const reveal = document.getElementById("eggReveal");
  if (egg && reveal) {
    egg.addEventListener("click", function () {
      reveal.classList.toggle("open");
    });
  }
})();
