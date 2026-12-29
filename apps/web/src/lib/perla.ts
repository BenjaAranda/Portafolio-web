/*
 * Perla, la gata del pie de página. Dibuja los cuadros de la hoja de sprites
 * (public/mascot/perla-*.png) y sus objetos (objetos-*.png: cama, comida y agua)
 * sobre la línea que separa el contacto del pie. No usa dependencias.
 */
import type { Theme } from './theme';

type Point = { x: number; y: number };
type Step = [name: string, frame: number, seconds: number];
type Next = string | (() => void);
type Playing = { f: Step[]; i: number; t: number; next: Next; left: number };
type Goal = { x: number; then: () => void } | 'cursor' | null;
type Effect = { k: 'heart' | 'z'; x: number; y: number; l: number; s: number };

// Cuadros de la hoja: nombre -> [primer cuadro, cantidad]
const SHEET: {
  w: number;
  h: number;
  ox: number;
  oy: number;
  cols: number;
  n: Record<string, [number, number]>;
} = {
  w: 80,
  h: 56,
  ox: 42,
  oy: 53,
  cols: 10,
  n: {
    walk_o: [0, 8],
    walk_c: [8, 8],
    'sit-1_o': [16, 4],
    sit0_o: [20, 4],
    sit1_o: [24, 4],
    'sit-1_r': [28, 4],
    sit0_r: [32, 4],
    sit1_r: [36, 4],
    'sit-1_c': [40, 4],
    sit0_c: [44, 4],
    sit1_c: [48, 4],
    'sit-1_m': [52, 4],
    sit0_m: [56, 4],
    sit1_m: [60, 4],
    'back-1_o': [64, 2],
    back0_o: [66, 2],
    back1_o: [68, 2],
    'back-1_c': [70, 2],
    back0_c: [72, 2],
    back1_c: [74, 2],
    yawn: [76, 2],
    wide: [78, 4],
    land: [82, 2],
    pet: [84, 4],
    joy: [88, 4],
    groom: [92, 6],
    golpe_alto: [98, 3],
    enojo_alto: [101, 3],
    golpe_arriba: [104, 3],
    enojo_arriba: [107, 3],
    golpe_diag: [110, 3],
    enojo_diag: [113, 3],
    golpe_frente: [116, 3],
    enojo_frente: [119, 3],
    golpe_bajo: [122, 3],
    enojo_bajo: [125, 3],
    golpe_piso: [128, 3],
    enojo_piso: [131, 3],
    susto: [134, 1],
    bufa: [135, 2],
    molesta: [137, 4],
    rise: [141, 4],
    eat: [145, 4],
    drink: [149, 2],
    lie_o: [151, 2],
    lie_c: [153, 2],
    lie_m: [155, 2],
    lielow: [157, 2],
    flop: [159, 4],
    prop: [163, 2],
    stretch: [165, 4],
    sleep: [169, 2],
    held0: [171, 2],
    held3: [173, 2],
    held6: [175, 2],
  },
};
// Direcciones del manotazo y dónde queda la mano
const AIMS: [string, number, number][] = [
  ['alto', -19, -44],
  ['arriba', -23, -33],
  ['diag', -25, -25],
  ['frente', -26, -17],
  ['bajo', -23, -9],
  ['piso', -17, -3],
];
const cl = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v),
  rnd = (a: number, b: number) => a + Math.random() * (b - a);
const FPS = 7,
  PASO = 18; // cuadros y píxeles por segundo al caminar: calzan para que las patas no resbalen
// Secuencias cuadro a cuadro: [nombre, cuadro, segundos]
const SEQ: Record<string, Step[]> = {
  parar: [
    ['rise', 0, 0.16],
    ['rise', 1, 0.15],
    ['rise', 2, 0.13],
    ['rise', 3, 0.16],
  ],
  sentar: [
    ['rise', 3, 0.12],
    ['rise', 2, 0.13],
    ['rise', 1, 0.15],
    ['land', 1, 0.14],
  ],
  // Se tira al piso: baja, queda de panza y se deja caer de lado
  echar: [
    ['rise', 0, 0.16],
    ['prop', 1, 0.18],
    ['prop', 0, 0.16],
    ['lie_o', 0, 0.35],
    ['lielow', 1, 0.14],
    ['lielow', 0, 0.12],
  ],
  dormir: [
    ['yawn', 0, 0.25],
    ['yawn', 1, 0.8],
    ['yawn', 0, 0.3],
    ['prop', 1, 0.22],
    ['prop', 0, 0.22],
    ['lie_o', 0, 0.6],
    ['lie_m', 1, 0.6],
    ['lie_c', 0, 0.5],
    ['lielow', 1, 0.3],
    ['lielow', 0, 0.3],
  ],
  // Despertar: levanta la cabeza, abre los ojos de a poco, empuja con las patas delanteras, sube la cadera, se estira y se sienta
  despertar: [
    ['lielow', 0, 0.35],
    ['lielow', 1, 0.22],
    ['lie_c', 0, 0.45],
    ['lie_m', 0, 0.5],
    ['lie_c', 0, 0.18],
    ['lie_o', 1, 0.6],
    ['prop', 0, 0.22],
    ['prop', 1, 0.22],
    ['rise', 1, 0.2],
    ['rise', 2, 0.18],
    ['rise', 3, 0.4],
    ['stretch', 0, 0.2],
    ['stretch', 1, 0.55],
    ['stretch', 2, 0.75],
    ['stretch', 3, 0.2],
    ['rise', 3, 0.35],
    ['rise', 2, 0.15],
    ['rise', 1, 0.17],
    ['land', 1, 0.15],
  ],
  incorporar: [
    ['lielow', 0, 0.2],
    ['lie_m', 0, 0.3],
    ['lie_o', 1, 0.3],
    ['prop', 0, 0.2],
    ['prop', 1, 0.2],
    ['land', 1, 0.15],
  ],
  bostezar: [
    ['yawn', 0, 0.25],
    ['yawn', 1, 1],
    ['yawn', 0, 0.3],
  ],
  parpadear: [
    ['sit0_m', 0, 0.4],
    ['sit0_c', 0, 0.9],
    ['sit0_m', 0, 0.45],
  ],
};

export class Perla {
  private ctx: CanvasRenderingContext2D;
  private img: Record<Theme, HTMLImageElement>;
  private obj: Record<Theme, HTMLImageElement>;
  private frame = 0;
  private resizer: ResizeObserver;
  private watcher: IntersectionObserver;
  private on = true;
  private calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private idle = 16; // segundos sin movimiento antes de irse a dormir
  private cell = 0;
  private flip = false;
  private dir = 1;
  private vy = 0;
  private vx = 0;
  private t = 0;
  private st = 0;
  private left = 5;
  private rub = 0;
  private hover = 0;
  private love = 0;
  private back = 0;
  private low = 0;
  private wide = 0;
  private blink = 2;
  private squash = 0;
  private sway = 0;
  private fx: Effect[] = [];
  private count = 0;
  private seq: Playing | null = null;
  private slow = 6;
  private goal: Goal = null;
  private inbed = false;
  private lift = 0;
  private called = false;
  private aim = '';
  private last = -9;
  private side = 1;
  private zt = 0;
  unit = 4; // píxeles CSS por cada píxel del dibujo; 3 en pantallas angostas
  W = 0;
  H = 0;
  x = 0;
  y = 0;
  ptr: Point | null = null;
  still = 0;
  state = 'walk';
  constructor(
    private canvas: HTMLCanvasElement,
    private theme: Theme = 'light',
    start = 0.3,
  ) {
    this.ctx = canvas.getContext('2d')!;
    const load = (src: string) => {
      const image = new Image();
      image.src = `/mascot/${src}.png`;
      return image;
    };
    this.img = { light: load('perla-claro'), dark: load('perla-oscuro') };
    this.obj = { light: load('objetos-claro'), dark: load('objetos-oscuro') };
    this.resize();
    this.x = this.W * start;
    this.resizer = new ResizeObserver(() => this.resize());
    this.resizer.observe(canvas.parentElement ?? canvas);
    // Fuera de pantalla no se anima
    this.watcher = new IntersectionObserver((e) => {
      this.on = e[e.length - 1].isIntersecting;
    });
    this.watcher.observe(canvas);
    let last = performance.now();
    const loop = (n: number) => {
      const dt = Math.min(0.05, (n - last) / 1000);
      last = n;
      if (this.on && !document.hidden) {
        this.step(dt);
        this.draw();
      }
      this.frame = requestAnimationFrame(loop);
    };
    this.frame = requestAnimationFrame(loop);
  }
  destroy() {
    cancelAnimationFrame(this.frame);
    this.resizer.disconnect();
    this.watcher.disconnect();
  }
  resize() {
    const { clientWidth, clientHeight } = this.canvas.parentElement ?? this.canvas;
    const unit = clientWidth < 600 ? 3 : 4;
    const W = Math.ceil(clientWidth / unit);
    const H = Math.ceil(clientHeight / unit);
    // Cambiar el tamaño borra el lienzo: solo se hace cuando de verdad cambió
    if (unit === this.unit && W === this.W && H === this.H) return;
    this.unit = unit;
    this.W = this.canvas.width = W;
    this.H = this.canvas.height = H;
    // Tamaño exacto en píxeles enteros, para que el dibujo no se deforme
    this.canvas.style.width = `${W * unit}px`;
    this.canvas.style.height = `${H * unit}px`;
    this.x = cl(this.x || 0, 28, this.W - 28);
  }
  // Lugares fijos: la cama a la izquierda y los platos a la derecha
  get bed() {
    return 25;
  }
  get food() {
    return this.W - 26;
  }
  get water() {
    return this.W - 9;
  }
  set(s: string, left = 3) {
    if (this.state !== s) {
      this.state = s;
      this.st = 0;
    }
    this.left = left;
    this.seq = null;
    this.goal = null;
  }
  // Reproduce una secuencia y al terminar pasa al estado siguiente
  play(name: string, next: Next = 'sit', left = 3) {
    if (this.calm && name !== 'despertar')
      return typeof next === 'function' ? next() : this.set(next, left);
    this.state = name;
    this.st = 0;
    this.goal = null;
    this.seq = { f: SEQ[name], i: 0, t: 0, next, left };
  }
  get lying() {
    return (
      /sleep|loaf|echar|dormir|incorporar/.test(this.state) ||
      (this.state === 'despertar' && !!this.seq && this.seq.i < 8)
    );
  }
  get height() {
    const tall: Record<string, number> = { walk: 35, held: 45, fall: 45, despertar: 34 };
    return this.state === 'sleep' ? 17 : this.lying ? 28 : (tall[this.state] ?? 39);
  }
  over(p: Point) {
    const w = this.lying || /walk|despertar/.test(this.state) ? 24 : 15,
      b = this.H - 1 - this.y - this.lift;
    return Math.abs(p.x - this.x) < w && p.y > b - this.height && p.y <= b + 2;
  }
  // Zona que ocupa, en píxeles del dibujo, para la pantalla táctil
  get box() {
    const half = this.lying || /walk|despertar/.test(this.state) ? 24 : 15;
    const h = this.height + 3;
    return { x: this.x - half, y: this.H - 1 - this.y - this.lift - h + 2, w: half * 2, h };
  }
  // Toque cerca de ella: manotazo si la alcanza, y si no, se acerca caminando
  call(p: Point) {
    this.ptr = p;
    this.still = 0;
    if (this.lying) return this.wake();
    if (this.busy()) return;
    if (this.seq) {
      // En medio de un movimiento: atiende apenas se siente
      this.called = true;
      return;
    }
    this.called = false;
    if (Math.hypot(p.x - this.x, p.y - (this.H - 22)) < 32) this.swat(1.3);
    else if (!this.calm) this.walk(12, true);
  }
  // Camina hasta un punto y ahí hace algo
  go(x: number, then: () => void) {
    const f = () => {
      this.set('walk', 1e9);
      this.goal = { x, then };
      this.dir = Math.sign(x - this.x) || this.dir;
    };
    if (this.calm) {
      this.x = x;
      then();
    } else if (this.state === 'walk') f();
    else this.play('parar', f);
  }
  toBed() {
    this.go(this.bed + 2, () => {
      this.inbed = true;
      this.dir = -1;
      this.play('sentar', () => this.play('dormir', 'sleep', 1e9));
    });
  }
  eat() {
    this.go(this.food - 22, () => {
      this.dir = 1;
      this.set('eat', 5.5);
    });
  }
  drink() {
    this.go(this.water - 22, () => {
      this.dir = 1;
      this.set('drink', 4.5);
    });
  }
  busy() {
    return /held|fall|joy|mad/.test(this.state);
  }

  // Entradas del visitante
  point(cx: number, cy: number): Point {
    const r = this.canvas.getBoundingClientRect();
    return { x: (cx - r.left) / this.unit, y: (cy - r.top) / this.unit };
  }
  move(cx: number, cy: number) {
    const p = this.point(cx, cy),
      q = this.ptr,
      d = q ? Math.hypot(p.x - q.x, p.y - q.y) : 0;
    this.ptr = p;
    this.still = 0;
    if (this.state === 'held') {
      this.vx = q ? p.x - q.x : 0;
      return;
    }
    if (this.over(p) && !this.busy()) {
      this.rub += d;
      this.rub = Math.min(this.rub, 60);
    } else if (this.state === 'sleep' && d > 1 && Math.abs(p.x - this.x) < 34 && p.y > this.H - 40)
      this.wake();
  }
  leave() {
    this.ptr = null;
    this.called = false;
  }
  tap(p: Point) {
    if (this.over(p)) {
      if (this.lying) this.wake();
      else this.annoy(p);
      return true;
    }
    return false;
  }
  grab() {
    this.inbed = false;
    this.set('held', 1e9);
  }
  drop() {
    if (this.state === 'held') {
      this.vy = 0;
      this.set('fall', 1e9);
    }
  }
  wake() {
    this.still = Math.min(this.still, 5);
    if (this.state === 'sleep') this.play('despertar');
    else if (this.state === 'loaf') this.play('incorporar');
  }
  caress() {
    if (this.state === 'sleep') this.wake();
    else if (/^(sit|walk|groom|swat|parpadear|bostezar)$/.test(this.state)) this.pet();
    else if (this.state === 'pet') this.left = Math.max(this.left, 0.9);
  }
  pet(s = 1.6) {
    this.love = 0;
    this.set('pet', s);
  }
  loaf(s = 4) {
    this.play('echar', 'loaf', s);
  }
  // Un clic la molesta: echa las orejas atrás, bufa y da un manotazo hacia el cursor
  annoy(p: Point) {
    if (this.busy() || this.state === 'mad') return;
    this.hover = -2;
    this.face(p);
    this.aim = this.target(p);
    this.set('mad', 2.6);
  }
  face(p: Point | null) {
    if (p && Math.abs(p.x - this.x) > 5) this.dir = Math.sign(p.x - this.x);
  }
  // Dirección del manotazo más cercana al cursor
  target(p: Point | null) {
    if (!p) return 'frente';
    const x = -Math.abs(p.x - this.x),
      y = p.y - (this.H - 1 - this.lift);
    let b = 'frente',
      m = 1e9;
    const a = Math.atan2(y + 18, x + 6 > -3 ? -3 : x + 6);
    for (const [n, u, v] of AIMS) {
      const w = Math.atan2(v + 18, u + 6),
        d = Math.abs(Math.atan2(Math.sin(a - w), Math.cos(a - w)));
      if (d < m) {
        m = d;
        b = n;
      }
    }
    return b;
  }
  sleep() {
    if (this.inbed) this.play('dormir', 'sleep', 1e9);
    else this.toBed();
  }
  groom() {
    this.set('groom', 4);
  }
  swat(s = 1.6) {
    this.face(this.ptr);
    this.set('swat', s);
    this.wide = s;
  }
  walk(s = 6, follow = false) {
    this.play('parar', () => {
      this.set('walk', s);
      this.goal = follow ? 'cursor' : null;
    });
  }
  sent() {
    this.count = 2;
    this.set('joy', 5);
    this.vy = this.calm ? 0 : 65;
  }
  setTheme(t: Theme) {
    this.theme = t;
    if (this.lying) return;
    this.wide = 2.6;
    if (!this.busy() && !this.seq) this.set('sit', 3);
  }
  heart(x: number, y: number) {
    this.fx.push({ k: 'heart', x, y, l: 1.9, s: rnd(0, 6) });
    this.last = this.t;
  }
  // Un corazón a la vez cada tanto, alternando de lado
  love1(x: number) {
    if (this.t - this.last > 1.5) {
      this.side = -this.side;
      this.heart(x + this.side * rnd(13, 17), 27);
    }
  }

  step(dt: number) {
    this.t += dt;
    this.st += dt;
    this.left -= dt;
    this.still += dt;
    this.rub = Math.max(0, this.rub - dt * 26);
    this.wide -= dt;
    this.blink -= dt;
    this.slow -= dt;
    if (this.blink < -0.13) this.blink = Math.random() < 0.2 ? 0.12 : rnd(2, 5);
    this.squash = Math.max(0, this.squash - dt * 14);
    const p = this.ptr && this.still < 8 ? this.ptr : null,
      dx = p ? p.x - this.x : 0,
      ax = Math.abs(dx),
      s = this.state;
    // Cursor 1,85 segundos encima: cariño. Si se queda, se tira al piso
    const on = p && this.over(p);
    this.hover = this.hover < 0 ? Math.min(0, this.hover + dt) : on ? this.hover + dt : 0;
    if (this.hover > 1.85 && this.still < 8) this.caress();
    if (this.seq) {
      const q = this.seq;
      q.t += dt;
      while (this.seq === q && q.t >= q.f[q.i][2]) {
        q.t -= q.f[q.i][2];
        if (++q.i >= q.f.length) {
          if (typeof q.next === 'function') {
            this.seq = null;
            q.next();
          } else this.set(q.next, q.left);
          break;
        }
      }
      if (this.seq) return this.float(dt);
    }
    if (s === 'walk') {
      if (this.calm) this.set('sit', 1e9);
      else {
        if (this.goal && this.goal !== 'cursor') {
          const g = this.goal,
            d = g.x - this.x;
          this.dir = Math.sign(d) || this.dir;
          if (this.bed + 16 > this.x && Math.abs(g.x - this.bed) < 5) this.inbed = true;
          if (Math.abs(d) <= PASO * dt * 1.5) {
            this.x = g.x;
            g.then();
            return this.float(dt);
          }
        } else if (this.goal && p) {
          this.dir = Math.sign(dx) || 1;
          if (ax < 24) {
            this.play('sentar', 'sit', 2.5);
          }
        } else if (this.goal) this.goal = null;
        else if (on || (p && ax < 40 && this.still < 1 && this.st > 0.6))
          this.play('sentar', 'sit', 2.5);
        this.x += this.dir * PASO * dt;
        if (!this.goal) {
          if (this.x < 28) this.dir = 1;
          if (this.x > this.W - 28) this.dir = -1;
        }
        if (this.left < 0 && !this.goal && this.state === 'walk')
          this.play('sentar', 'sit', rnd(3, 5));
      }
    } else if (s === 'sit') {
      if (p && this.called) this.call(p);
      else if (p) {
        this.left = Math.max(this.left, 1.4);
        // Si el cursor pasa por detrás, primero gira la cabeza y recién después el cuerpo
        if (dx * this.dir < -9) {
          this.back += dt;
          if (this.back > 1.3) {
            this.dir *= -1;
            this.back = 0;
          }
        } else this.back = 0;
        const d = Math.hypot(dx, p.y - (this.H - 22)),
          floor = p.y > this.H - 32 && ax > 44;
        this.low = floor ? this.low + dt : 0;
        if (this.low > 1.2 && !this.calm) {
          this.low = 0;
          this.dir = Math.sign(dx);
          this.walk(12, true);
        } else if (
          this.st > 1.4 &&
          !on &&
          !this.back &&
          d < 44 &&
          d > 17 &&
          this.still < 0.5 &&
          Math.random() < dt * 1.2
        )
          this.swat(1.3);
        else if (this.st > 1.5 && this.still > 1.5 && this.slow < 0 && !on && !this.back) {
          this.slow = 9;
          this.play('parpadear', 'sit', 2);
        }
      } else this.back = 0;
      if (this.still > this.idle && this.state === 'sit') this.sleep();
      else if (this.left < 0 && this.state === 'sit') {
        const k = Math.random();
        if (this.calm) this.left = 1e9;
        else if (k < 0.2) this.groom();
        else if (k < 0.33) this.eat();
        else if (k < 0.46) this.drink();
        else if (k < 0.56) this.play('bostezar', 'sit', 2);
        else {
          this.dir =
            this.x > this.W * 0.65 ? -1 : this.x < this.W * 0.35 ? 1 : Math.random() < 0.5 ? 1 : -1;
          this.walk(rnd(5, 9));
        }
      }
    } else if (s === 'groom') {
      if (this.left < 0) this.set('sit', 2);
    } else if (s === 'eat' || s === 'drink') {
      if (this.left < 0)
        this.play('sentar', () => {
          this.dir = -1;
          this.set('sit', 2);
          this.groom();
        });
    } else if (s === 'swat') {
      if (this.left < 0) this.set('sit', 1.5);
    } else if (s === 'pet') {
      this.love += dt;
      if (this.st > 0.5) this.love1(this.x + this.dir * 8);
      if (this.love > 4 && on) this.loaf(2.5);
      else if (this.left < 0) this.set('sit', 2);
    } else if (s === 'loaf') {
      if (on) this.left = Math.max(this.left, 1.5);
      this.love1(this.x + this.dir * 14);
      if (this.left < 0) this.play('incorporar', 'sit', 2.5);
    } else if (s === 'sleep') {
      if (this.t - this.zt > 1.3) {
        this.zt = this.t;
        this.fx.push({
          k: 'z',
          x: this.x + this.dir * 14,
          y: 21 + this.lift,
          l: 2.6,
          s: rnd(0, 6),
        });
      }
    } else if (s === 'mad') {
      if (this.left < 0) this.set('sit', 2.5);
    } else if (s === 'joy') {
      if (this.y === 0 && this.vy <= 0 && this.count > 0) {
        this.count--;
        this.vy = this.calm ? 0 : 55;
      }
      if (this.left < 0) this.set('sit', 1.5);
    } else if (s === 'held') {
      if (this.ptr) {
        this.x = cl(this.ptr.x, 16, this.W - 16);
        this.y = cl(this.H - this.ptr.y - 36, 0, Math.max(0, this.H - 58));
        if (Math.abs(this.vx) > 1.5) this.dir = Math.sign(this.vx);
      }
      this.sway += (cl(Math.abs(this.vx) * 1.6, 0, 7) - this.sway) * (1 - Math.exp(-dt * 7));
      this.vx *= 1 - Math.min(1, dt * 7);
    } else if (s === 'fall') {
      this.sway *= 1 - dt * 6;
      if (this.y === 0) {
        this.squash = 5;
        this.set('sit', 2.5);
      }
    }
    this.float(dt);
  }
  float(dt: number) {
    if (this.inbed && this.state === 'walk' && Math.abs(this.x - this.bed) > 22) this.inbed = false;
    this.lift += ((this.inbed ? 5 : 0) - this.lift) * Math.min(1, dt * 9);
    if (this.state !== 'held' && (this.vy || this.y > 0)) {
      this.y += this.vy * dt;
      this.vy -= 350 * dt;
      if (this.y <= 0) {
        this.y = 0;
        this.vy = 0;
      }
    }
    for (const f of this.fx) {
      f.l -= dt;
      if (f.k !== 'heart' || f.l > 0.36) f.y += dt * 12;
    }
    this.fx = this.fx.filter((f) => f.l > 0);
  }

  // Elige el cuadro de la hoja según lo que está haciendo
  pick() {
    const s = this.state,
      t = this.t,
      a = this.st,
      p = this.ptr && this.still < 8 ? this.ptr : null,
      dx = p ? p.x - this.x : 0,
      dy = p ? p.y - (this.H - this.y - 28) : 0;
    const look = !p ? 0 : dy < -12 ? -1 : dy > 12 ? 1 : 0,
      shut = this.blink < 0;
    const go = (n: string, i = 0) => {
      const [c, len] = SHEET.n[n];
      this.cell = c + (((Math.floor(i) % len) + len) % len);
    };
    this.flip = this.dir > 0;
    if (this.seq) go(this.seq.f[this.seq.i][0], this.seq.f[this.seq.i][1]);
    else if (s === 'walk') go('walk_' + (shut ? 'c' : 'o'), a * FPS);
    else if (s === 'mad') {
      // sobresalto, bufido erizada, dos manotazos rápidos y se queda molesta moviendo la cola
      const g = 'enojo_' + this.aim;
      let u = a;
      const steps: Step[] = [
        ['susto', 0, 0.14],
        ['bufa', 0, 0.16],
        ['bufa', 1, 0.2],
        ['bufa', 0, 0.16],
        ['bufa', 1, 0.16],
        [g, 0, 0.13],
        [g, 1, 0.1],
        [g, 2, 0.1],
        [g, 0, 0.12],
        [g, 1, 0.1],
        [g, 2, 0.13],
        ['molesta', 0, 0.22],
        ['molesta', 1, 0.16],
        ['molesta', 2, 0.22],
        ['molesta', 3, 0.16],
        ['molesta', 0, 9],
      ];
      for (const [n, f, d] of steps) {
        if (u < d) {
          go(n, f);
          break;
        }
        u -= d;
      }
    } else if (s === 'sleep') go('sleep', t * 0.8);
    else if (s === 'loaf') go('flop', a * 1.4);
    else if (s === 'held' || s === 'fall')
      go('held' + (this.sway > 4.5 ? 6 : this.sway > 1.5 ? 3 : 0), t * 4);
    else if (s === 'pet') go('pet', a * 1.6);
    else if (s === 'eat') go('eat', a * 4);
    else if (s === 'drink') go('drink', a * 5);
    else if (s === 'joy') go('joy', a * 3);
    else if (s === 'groom') go('groom', a * 5);
    else if (s === 'swat') {
      const f = Math.floor(a * 9) % 6;
      if (f === 0 || !this.aim) this.aim = this.target(p);
      go('golpe_' + this.aim, [0, 1, 2, 1, 0, 0][f]);
    } else if (this.squash > 0) go('land', this.squash > 2.5 ? 0 : 1);
    else if (this.wide > 0) go('wide', t * 4);
    else if (this.back > 0.12) go('back' + look + '_' + (shut ? 'c' : 'o'), t * 1.5);
    else
      go(
        'sit' + look + '_' + (shut ? 'c' : p && Math.abs(dx) < 10 ? 'r' : 'o'),
        [0, 0, 0, 1, 2, 3, 0, 0][Math.floor(t * 3) % 8],
      );
  }
  draw() {
    this.pick();
    const { ctx, W, H, state: s } = this,
      acc = this.theme === 'dark' ? '#f5c518' : '#0071e3',
      b = H - 1;
    ctx.clearRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = false;
    const x = Math.round(this.x),
      y = b - Math.round(this.y + this.lift),
      im = this.img[this.theme],
      c = this.cell;
    const ob = this.obj[this.theme],
      put = (i: number, px: number) => {
        if (ob.complete && ob.naturalWidth)
          ctx.drawImage(ob, i * 56, 0, 56, 18, px - 28, b - 17, 56, 18);
      };
    put(0, this.bed);
    if (!this.inbed) put(1, this.bed);
    if (s !== 'eat') put(2, this.food);
    if (s !== 'drink') put(3, this.water);
    if (im.complete && im.naturalWidth) {
      ctx.save();
      ctx.translate(x, y - SHEET.oy);
      if (this.flip) ctx.scale(-1, 1);
      ctx.drawImage(
        im,
        (c % SHEET.cols) * SHEET.w,
        Math.floor(c / SHEET.cols) * SHEET.h,
        SHEET.w,
        SHEET.h,
        -SHEET.ox,
        0,
        SHEET.w,
        SHEET.h,
      );
      ctx.restore();
    }
    if (this.inbed) put(1, this.bed);
    if (s === 'eat') put(2, this.food);
    if (s === 'drink') put(3, this.water);
    const bmp = (rows: string[], bx: number, by: number, c: Record<string, string>) =>
      rows.forEach((r, j) =>
        [...r].forEach((ch, i) => {
          if (c[ch]) {
            ctx.fillStyle = c[ch];
            ctx.fillRect(Math.round(bx) + i, Math.round(by) + j, 1, 1);
          }
        }),
      );
    for (const f of this.fx) {
      const g = f.x + Math.round(Math.sin(f.l * 2.2 + f.s) * 1.5);
      if (f.k === 'z')
        bmp(f.l > 1.6 ? ['aaa', '.a.', 'aaa'] : ['aaaa', '..a.', '.a..', 'aaaa'], g, b - f.y - 4, {
          a: acc,
        });
      else if (f.l > 0.36)
        bmp(['rr.rr', 'rwrrr', 'rrrrr', '.rrr.', '..r..'], g - 2, b - f.y - 5, {
          r: '#e4574c',
          w: '#f9c4bd',
        });
      else {
        // al llegar arriba explota en píxeles y desaparece
        const X = f.x + Math.round(Math.sin(0.36 * 2.2 + f.s) * 1.5),
          Y = b - f.y - 3,
          k = Math.floor((0.36 - f.l) / 0.09),
          d = [2, 4, 5, 6][k];
        [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
          [0.7, 0.7],
          [-0.7, 0.7],
          [0.7, -0.7],
          [-0.7, -0.7],
        ].forEach(([u, v], i) => {
          if (k === 3 && i % 2) return;
          ctx.fillStyle = i % 2 ? '#f9a79e' : '#e4574c';
          const m = k < 1 ? 2 : 1;
          ctx.fillRect(Math.round(X + u * d), Math.round(Y + v * d), m, m);
        });
      }
    }
  }
}
