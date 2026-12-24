/*
 * Christmas letter scene ✦ snow, string lights, sparkles, envelope, music box.
 * Only loaded on pages tagged `christmas-letter`.
 */
(function () {
  'use strict';

  var body = document.body;
  if (!body || !body.classList.contains('xmas-letter')) return;

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var COLORS = ['#ff5fa2', '#ffd166', '#7ee0b5', '#ff3b5c', '#c9a7ff', '#ffffff', '#ff9ec7'];
  var SVGNS = 'http://www.w3.org/2000/svg';

  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(arr) { return arr[(Math.random() * arr.length) | 0]; }

  function svgEl(name, attrs) {
    var el = document.createElementNS(SVGNS, name);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  }

  // Draw a heart centered on (0,0), roughly `s` wide.
  function heartPath(ctx, s) {
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.2);
    ctx.bezierCurveTo(-s * 0.1, -s * 0.55, -s * 0.62, -s * 0.5, -s * 0.5, -s * 0.05);
    ctx.bezierCurveTo(-s * 0.42, s * 0.22, -s * 0.1, s * 0.38, 0, s * 0.52);
    ctx.bezierCurveTo(s * 0.1, s * 0.38, s * 0.42, s * 0.22, s * 0.5, -s * 0.05);
    ctx.bezierCurveTo(s * 0.62, -s * 0.5, s * 0.1, -s * 0.55, 0, -s * 0.2);
    ctx.closePath();
  }

  // Four-pointed sparkle centered on (0,0).
  function sparklePath(ctx, s) {
    var i = s * 0.18;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.quadraticCurveTo(i, -i, s, 0);
    ctx.quadraticCurveTo(i, i, 0, s);
    ctx.quadraticCurveTo(-i, i, -s, 0);
    ctx.quadraticCurveTo(-i, -i, 0, -s);
    ctx.closePath();
  }

  /* ------------------------------------------------------------------ *
   * Stars + shooting stars
   * ------------------------------------------------------------------ */
  (function stars() {
    var host = document.querySelector('.xm-stars');
    if (!host) return;
    var n = Math.round(Math.min(110, window.innerWidth / 12));
    var frag = document.createDocumentFragment();
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span');
      var size = Math.random() < 0.12 ? rand(2.5, 3.5) : rand(1, 2.2);
      if (size > 2.4) s.className = 'xm-star--big';
      s.style.cssText =
        'left:' + rand(0, 100).toFixed(2) + '%;' +
        'top:' + (Math.pow(Math.random(), 1.4) * 100).toFixed(2) + '%;' +
        'width:' + size.toFixed(1) + 'px;height:' + size.toFixed(1) + 'px;' +
        'animation-delay:' + rand(-4, 0).toFixed(2) + 's;' +
        'animation-duration:' + rand(2, 5).toFixed(2) + 's';
      frag.appendChild(s);
    }
    host.appendChild(frag);

    var shooter = document.querySelector('.xm-shooting');
    if (!shooter || reduceMotion) return;
    function shoot() {
      shooter.classList.remove('is-flying');
      shooter.style.top = rand(4, 34) + 'vh';
      shooter.style.left = rand(35, 95) + 'vw';
      void shooter.offsetWidth; // restart the animation
      shooter.classList.add('is-flying');
      setTimeout(shoot, rand(5000, 12000));
    }
    setTimeout(shoot, 2500);
  })();

  /* ------------------------------------------------------------------ *
   * String lights across the top of the page
   * ------------------------------------------------------------------ */
  (function garland() {
    var host = document.querySelector('.xm-garland');
    if (!host) return;

    function build() {
      var w = document.documentElement.clientWidth;
      var h = 96;
      host.innerHTML = '';
      var svg = svgEl('svg', { viewBox: '0 0 ' + w + ' ' + h, preserveAspectRatio: 'none' });
      var swags = Math.max(2, Math.round(w / 360));
      var seg = w / swags;
      var d = '';
      var top = 6;
      for (var i = 0; i < swags; i++) {
        var x0 = i * seg, x1 = (i + 1) * seg;
        var sag = 46 + (i % 2 ? 8 : 0);
        d += (i === 0 ? 'M' + x0 + ' ' + top : '') + ' Q' + (x0 + seg / 2) + ' ' + (top + sag * 2) + ' ' + x1 + ' ' + top;
      }
      var wire = svgEl('path', { d: d, class: 'xm-wire' });
      svg.appendChild(wire);
      host.appendChild(svg);

      var len = wire.getTotalLength();
      var step = 42;
      var count = Math.floor(len / step);
      for (var b = 1; b < count; b++) {
        var p = wire.getPointAtLength(b * step);
        if (p.y < top + 4) continue; // skip bulbs right at the hooks
        var color = COLORS[b % COLORS.length];
        var g = svgEl('g', { class: 'xm-bulb', style: 'color:' + color + ';animation-delay:' + rand(-2, 0).toFixed(2) + 's,' + rand(-4, 0).toFixed(2) + 's' });
        g.appendChild(svgEl('rect', { class: 'xm-bulb-cap', x: p.x - 3, y: p.y - 1, width: 6, height: 6, rx: 1.5 }));
        g.appendChild(svgEl('ellipse', { class: 'xm-bulb-glass', cx: p.x, cy: p.y + 12, rx: 5.5, ry: 8.5 }));
        g.appendChild(svgEl('ellipse', { class: 'xm-bulb-shine', cx: p.x - 1.8, cy: p.y + 9, rx: 1.4, ry: 2.6 }));
        svg.appendChild(g);
      }

      // little bows at the hooks
      for (var k = 0; k <= swags; k++) {
        var bx = k * seg;
        var bow = svgEl('g', { class: 'xm-bow', transform: 'translate(' + bx + ' ' + (top + 2) + ')' });
        bow.appendChild(svgEl('path', { d: 'M0 0 C -14 -12 -18 8 0 0 Z' }));
        bow.appendChild(svgEl('path', { d: 'M0 0 C 14 -12 18 8 0 0 Z' }));
        bow.appendChild(svgEl('path', { d: 'M0 0 L -7 16 L -3 15 Z M0 0 L 7 16 L 3 15 Z' }));
        bow.appendChild(svgEl('circle', { cx: 0, cy: 0, r: 3.5 }));
        svg.appendChild(bow);
      }
    }

    build();
    var t;
    window.addEventListener('resize', function () {
      clearTimeout(t);
      t = setTimeout(build, 150);
    });
  })();

  /* ------------------------------------------------------------------ *
   * Snow (behind the letter)
   * ------------------------------------------------------------------ */
  var mouse = { x: 0.5, y: 0.5 };

  (function snow() {
    var canvas = document.querySelector('.xm-snow');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, flakes = [];

    // Pre-render sprites so each frame is just drawImage.
    function sprite(draw) {
      var c = document.createElement('canvas');
      c.width = c.height = 64;
      var x = c.getContext('2d');
      x.translate(32, 32);
      draw(x);
      return c;
    }
    var SPRITES = {
      dot: sprite(function (x) {
        var g = x.createRadialGradient(0, 0, 0, 0, 0, 30);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.35, 'rgba(255,240,248,.9)');
        g.addColorStop(1, 'rgba(255,230,240,0)');
        x.fillStyle = g;
        x.beginPath(); x.arc(0, 0, 30, 0, Math.PI * 2); x.fill();
      }),
      crystal: sprite(function (x) {
        x.strokeStyle = '#fff';
        x.lineCap = 'round';
        x.lineWidth = 3;
        x.shadowColor = 'rgba(255,190,220,.9)';
        x.shadowBlur = 6;
        for (var i = 0; i < 6; i++) {
          x.save();
          x.rotate(i * Math.PI / 3);
          x.beginPath();
          x.moveTo(0, 0); x.lineTo(0, -26);
          x.moveTo(0, -12); x.lineTo(-7, -19);
          x.moveTo(0, -12); x.lineTo(7, -19);
          x.moveTo(0, -20); x.lineTo(-4, -24);
          x.moveTo(0, -20); x.lineTo(4, -24);
          x.stroke();
          x.restore();
        }
      }),
      heart: sprite(function (x) {
        x.shadowColor = 'rgba(255,120,180,.9)';
        x.shadowBlur = 8;
        x.fillStyle = '#ff9ec7';
        heartPath(x, 46);
        x.fill();
        x.shadowBlur = 0;
        x.fillStyle = 'rgba(255,255,255,.55)';
        x.beginPath(); x.ellipse(-9, -8, 5, 3, -0.6, 0, Math.PI * 2); x.fill();
      }),
      star: sprite(function (x) {
        x.shadowColor = 'rgba(255,220,140,1)';
        x.shadowBlur = 10;
        x.fillStyle = '#fff3c4';
        sparklePath(x, 24);
        x.fill();
      })
    };

    function Flake(initial) { this.reset(initial); }
    Flake.prototype.reset = function (initial) {
      var r = Math.random();
      this.type = r < 0.7 ? 'dot' : r < 0.85 ? 'crystal' : r < 0.95 ? 'heart' : 'star';
      this.z = rand(0.25, 1);
      var base = this.type === 'dot' ? 3 + this.z * 7 : 6 + this.z * 12;
      this.size = base;
      this.x = rand(-20, W + 20);
      this.y = initial ? rand(-H, H) : rand(-60, -10);
      this.vy = 18 + this.z * 46;              // px / second
      this.swayAmp = rand(10, 30) * this.z;
      this.swayFreq = rand(0.4, 1.2);
      this.phase = rand(0, Math.PI * 2);
      this.rot = rand(0, Math.PI * 2);
      this.vr = rand(-1, 1) * (this.type === 'dot' ? 0 : 0.9);
      this.alpha = this.type === 'dot' ? 0.45 + this.z * 0.5 : 0.65 + this.z * 0.35;
    };

    function resize() {
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var target = Math.round(Math.min(220, (W * H) / (reduceMotion ? 26000 : 9000)));
      while (flakes.length < target) flakes.push(new Flake(true));
      flakes.length = target;
    }

    var last = performance.now();
    var t = 0;
    var wind = 0;
    var running = true;

    function frame(now) {
      if (!running) return;
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      // wind follows the mouse, gently
      var targetWind = (mouse.x - 0.5) * 60 + Math.sin(t * 0.25) * 12;
      wind += (targetWind - wind) * 0.02;

      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.vy * dt * (reduceMotion ? 0.35 : 1);
        f.x += (wind * f.z + Math.cos(t * f.swayFreq + f.phase) * f.swayAmp) * dt;
        f.rot += f.vr * dt;
        if (f.y > H + 30) f.reset(false);
        if (f.x > W + 30) f.x = -30;
        else if (f.x < -30) f.x = W + 30;

        var s = f.size;
        ctx.globalAlpha = f.alpha;
        if (f.vr) {
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot);
          ctx.drawImage(SPRITES[f.type], -s / 2, -s / 2, s, s);
          ctx.restore();
        } else {
          ctx.drawImage(SPRITES[f.type], f.x - s / 2, f.y - s / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', function () {
      running = !document.hidden;
      if (running) { last = performance.now(); requestAnimationFrame(frame); }
    });
    requestAnimationFrame(frame);
  })();

  /* ------------------------------------------------------------------ *
   * Sparkle FX (cursor trail + click bursts), in front of everything
   * ------------------------------------------------------------------ */
  var burst = function () {};

  (function fx() {
    var canvas = document.querySelector('.xm-fx');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W, H, parts = [], running = false, last = 0;

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function add(p) {
      parts.push(p);
      if (!running) {
        running = true;
        last = performance.now();
        requestAnimationFrame(loop);
      }
    }

    function loop(now) {
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, W, H);
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i];
        p.life -= dt;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        p.vy += p.g * dt;
        p.vx *= 1 - 1.4 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        var k = p.life / p.max;
        ctx.save();
        ctx.globalAlpha = Math.min(1, k * 1.6);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        var s = p.size * (0.4 + 0.6 * k);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        if (p.shape === 'heart') heartPath(ctx, s * 2);
        else if (p.shape === 'star') sparklePath(ctx, s);
        else { ctx.beginPath(); ctx.arc(0, 0, s * 0.45, 0, Math.PI * 2); }
        ctx.fill();
        ctx.restore();
      }
      if (parts.length) requestAnimationFrame(loop);
      else running = false;
    }

    burst = function (x, y, n, power) {
      n = n || 26;
      power = power || 1;
      for (var i = 0; i < n; i++) {
        var a = rand(0, Math.PI * 2);
        var sp = rand(120, 420) * power;
        var life = rand(0.8, 1.6);
        add({
          x: x, y: y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 120 * power,
          g: 420,
          size: rand(5, 11),
          color: pick(COLORS),
          shape: pick(['heart', 'star', 'star', 'dot']),
          rot: rand(0, 6.28), vr: rand(-6, 6),
          life: life, max: life
        });
      }
    };

    if (reduceMotion) return;

    var lx = -99, ly = -99, lt = 0;
    window.addEventListener('pointermove', function (e) {
      mouse.x = e.clientX / window.innerWidth;
      mouse.y = e.clientY / window.innerHeight;
      if (e.pointerType !== 'mouse') return;
      var now = performance.now();
      var dx = e.clientX - lx, dy = e.clientY - ly;
      if (now - lt < 28 || dx * dx + dy * dy < 64) return;
      lx = e.clientX; ly = e.clientY; lt = now;
      var life = rand(0.5, 0.9);
      add({
        x: e.clientX + rand(-4, 4), y: e.clientY + rand(-4, 4),
        vx: rand(-30, 30), vy: rand(-10, 40), g: 60,
        size: rand(3, 6.5),
        color: pick(['#ffffff', '#ffd6e6', '#ff9ec7', '#ffd166']),
        shape: Math.random() < 0.2 ? 'heart' : 'star',
        rot: 0, vr: rand(-3, 3),
        life: life, max: life
      });
    }, { passive: true });

    document.addEventListener('click', function (e) {
      if (e.target.closest('a, button, input, textarea, select, label')) return;
      burst(e.clientX, e.clientY, 22, 0.8);
    });
  })();

  /* ------------------------------------------------------------------ *
   * The dachshund: wanders, sniffs, leaves paw prints, barks when petted
   * ------------------------------------------------------------------ */
  (function dachshund() {
    var dog = document.querySelector('.xm-dog');
    var ground = document.querySelector('.xm-dogyard');
    if (!dog || !ground) return;
    var bubble = dog.querySelector('.xm-dog__bubble');
    var BARKS = ['Woof!', 'Arf! ♡', 'Merry Woofmas!', '*wag wag*', 'Bork!', 'Treat? 🦴'];
    var SPEED = window.innerWidth < 640 ? 48 : 75; // px / second
    var W = window.innerWidth;
    var w = dog.offsetWidth;
    var x = Math.max(4, W * 0.01); // start at the left edge, clear of the snowman
    var target = x;
    var state = 'idle';
    var walked = 0, step = 0, idleTimer, barkTimer;

    function place() { dog.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)'; }

    function setState(s) {
      state = s;
      dog.classList.remove('is-walking', 'is-idle', 'is-sniff');
      dog.classList.add('is-' + s);
    }

    function bark(text) {
      bubble.textContent = text || pick(BARKS);
      dog.classList.add('is-barking');
      clearTimeout(barkTimer);
      barkTimer = setTimeout(function () { dog.classList.remove('is-barking'); }, 1600);
    }

    function wander() {
      W = window.innerWidth;
      w = dog.offsetWidth;
      var min = W * 0.01, max = Math.max(min, W * 0.99 - w);
      // usually a short trot, sometimes all the way across
      var t = Math.random() < 0.3 ? rand(min, max) : x + rand(-1, 1) * W * 0.3;
      t = Math.max(min, Math.min(max, t));
      if (Math.abs(t - x) < 80) t = Math.max(min, Math.min(max, x + (x < (min + max) / 2 ? 160 : -160)));
      target = t;
      dog.classList.toggle('is-left', target < x);
      setState('walking');
    }

    function rest() {
      setState(Math.random() < 0.4 ? 'sniff' : 'idle');
      if (Math.random() < 0.25) bark();
      idleTimer = setTimeout(wander, rand(1800, 4500));
    }

    function pawPrint() {
      var left = dog.classList.contains('is-left');
      var off = (step++ % 2 ? 0.3 : 0.7) * w;
      var p = document.createElement('i');
      p.className = 'xm-paw';
      p.style.left = (x + (left ? w - off : off)).toFixed(1) + 'px';
      p.addEventListener('animationend', function () { p.remove(); });
      ground.appendChild(p);
    }

    var last = performance.now();
    function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (state === 'walking') {
        var dir = target > x ? 1 : -1;
        var dx = Math.min(Math.abs(target - x), SPEED * dt);
        x += dir * dx;
        walked += dx;
        if (walked > 22) { walked = 0; pawPrint(); }
        if (Math.abs(target - x) < 0.5) { x = target; rest(); }
        place();
      }
      requestAnimationFrame(frame);
    }

    dog.addEventListener('click', function (e) {
      e.stopPropagation();
      dog.classList.remove('is-hop');
      void dog.offsetWidth;
      dog.classList.add('is-hop');
      bark();
      var r = dog.getBoundingClientRect();
      var headX = dog.classList.contains('is-left') ? r.left + r.width * 0.2 : r.left + r.width * 0.8;
      burst(headX, r.top + r.height * 0.3, 18, 0.7);
      if (state === 'walking') { clearTimeout(idleTimer); rest(); }
    });
    dog.addEventListener('animationend', function (e) {
      if (e.animationName === 'xm-dog-hop') dog.classList.remove('is-hop');
    });

    window.addEventListener('resize', function () {
      W = window.innerWidth;
      w = dog.offsetWidth;
      x = Math.min(x, Math.max(0, W - w));
      target = Math.min(target, Math.max(0, W - w));
      place();
    });

    place();
    if (reduceMotion) return;
    idleTimer = setTimeout(wander, 1200);
    requestAnimationFrame(frame);
  })();

  /* ------------------------------------------------------------------ *
   * "N sleeps until Christmas"
   * ------------------------------------------------------------------ */
  (function countdown() {
    var el = document.querySelector('[data-xmas-countdown]');
    if (!el) return;
    var zh = /chinese|zh/i.test(el.getAttribute('data-xmas-lang') || '');
    var now = new Date();
    var m = now.getMonth(), d = now.getDate();
    var today = new Date(now.getFullYear(), m, d);
    var xmas = new Date(now.getFullYear(), 11, 25);
    var days = Math.round((xmas - today) / 86400000);
    var text;
    if (days === 0) text = zh ? '🎄 圣诞快乐！就是今天！' : "🎄 It's Christmas Day!";
    else if (days === 1) text = zh ? '✨ 再睡一觉就是圣诞节' : '✨ 1 sleep until Christmas';
    else if ((m === 11 && d > 25) || (m === 0 && d <= 6)) text = zh ? '❄️ 圣诞快乐，新年快乐' : '❄️ Merry Christmas & Happy New Year';
    else text = zh ? '✨ 距离圣诞还有 ' + days + ' 个晚安' : '✨ ' + days + ' sleeps until Christmas';
    el.textContent = text;
  })();

  /* ------------------------------------------------------------------ *
   * Envelope intro
   * ------------------------------------------------------------------ */
  function intro() {
    var overlay = document.querySelector('.xm-intro');
    if (!overlay) return;
    var key = 'xm-opened:' + location.pathname;
    var seen = false;
    try { seen = sessionStorage.getItem(key) === '1'; } catch (e) {}
    if (reduceMotion || seen || /[?&]open\b/.test(location.search)) return;

    overlay.hidden = false;
    body.classList.add('xm-intro-active');
    body.style.overflow = 'hidden';
    var seal = overlay.querySelector('.xm-env__seal');
    var opened = false;
    if (seal) setTimeout(function () { seal.focus({ preventScroll: true }); }, 400);

    function finish() {
      overlay.classList.add('is-done');
      body.classList.remove('xm-intro-active');
      body.style.overflow = '';
      try { sessionStorage.setItem(key, '1'); } catch (e) {}
      setTimeout(function () { overlay.hidden = true; }, 900);
    }

    function open(skip) {
      if (opened) return;
      opened = true;
      if (skip) { finish(); return; }
      var r = seal.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 60, 1.25);
      overlay.classList.add('is-opening');
      setTimeout(function () { overlay.classList.add('is-open'); }, 250);
      setTimeout(function () { overlay.classList.add('is-leaving'); }, 2000);
      setTimeout(function () {
        finish();
        burst(window.innerWidth / 2, window.innerHeight * 0.35, 50, 1.1);
      }, 2600);
    }

    seal.addEventListener('click', function (e) { e.stopPropagation(); open(false); });
    overlay.querySelector('.xm-intro__skip').addEventListener('click', function (e) { e.stopPropagation(); open(true); });
    document.addEventListener('keydown', function (e) {
      if (opened) return;
      if (e.key === 'Escape') open(true);
    });
  }

  /* ------------------------------------------------------------------ *
   * Lock: the letter opens only once the countdown has ended AND the
   * right date has been picked. The envelope intro waits until then.
   * ------------------------------------------------------------------ */
  (function lock() {
    var gate = document.querySelector('[data-xm-lock]');
    var paper = document.querySelector('.xmas-paper');
    if (!gate || !paper) { intro(); return; }

    var unlockAt = Date.parse(gate.getAttribute('data-unlock'));
    var answer = gate.getAttribute('data-key');
    var storeKey = 'xm-unlocked:' + location.pathname;
    var form = gate.querySelector('[data-xm-form]');
    var input = gate.querySelector('.xm-lock__date');
    var msg = gate.querySelector('[data-xm-msg]');
    var clock = gate.querySelector('[data-xm-clock]');
    var ready = gate.querySelector('[data-xm-ready]');
    var units = {};
    ['d', 'h', 'm', 's'].forEach(function (u) { units[u] = clock.querySelector('[data-u="' + u + '"]'); });

    function timeUp() { return isNaN(unlockAt) || Date.now() >= unlockAt; }

    function reveal(animate) {
      try { localStorage.setItem(storeKey, '1'); } catch (e) {}
      function show() {
        gate.hidden = true;
        paper.classList.remove('is-locked');
        window.scrollTo(0, 0);
        intro();
      }
      if (!animate) { show(); return; }
      var r = form.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top, 50, 1.2);
      gate.classList.add('is-leaving');
      setTimeout(show, 700);
    }

    var remembered = false;
    try { remembered = localStorage.getItem(storeKey) === '1'; } catch (e) {}
    if (remembered && timeUp()) { reveal(false); return; }

    function pad(n) { return (n < 10 ? '0' : '') + n; }
    var tick;
    function update() {
      var left = Math.max(0, unlockAt - Date.now());
      var sec = Math.floor(left / 1000);
      units.d.textContent = Math.floor(sec / 86400);
      units.h.textContent = pad(Math.floor(sec / 3600) % 24);
      units.m.textContent = pad(Math.floor(sec / 60) % 60);
      units.s.textContent = pad(sec % 60);
      if (left <= 0) {
        clearInterval(tick);
        clock.hidden = true;
        ready.hidden = false;
      }
    }
    if (isNaN(unlockAt)) { clock.hidden = true; ready.hidden = false; }
    else { update(); tick = setInterval(update, 1000); }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.classList.remove('is-wrong');
      if (input.value !== answer) {
        void form.offsetWidth; // restart the shake
        form.classList.add('is-wrong');
        msg.textContent = input.value ? 'Not that day… try again ♡' : 'Pick a day first ♡';
        return;
      }
      if (!timeUp()) {
        msg.textContent = "That's the one ♡ but the letter isn't ready yet. Come back when the countdown ends!";
        return;
      }
      msg.textContent = '';
      reveal(true);
    });
  })();

  /* ------------------------------------------------------------------ *
   * Music box: an upbeat "Jingle Bells" (public domain, 1857),
   * synthesized live: swung bells over a boogie bass, piano stabs,
   * a backbeat and sleigh bells.
   *
   * It is switched on when the page opens. Browsers keep sound muted
   * until the visitor first taps, clicks or presses a key, so it starts
   * at that first touch (any touch, even on the lock screen); the button
   * mutes and unmutes it at any time.
   * ------------------------------------------------------------------ */
  (function musicBox() {
    var btn = document.querySelector('.xm-music');
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!btn) return;
    if (!AC) { btn.hidden = true; return; }
    var icon = btn.querySelector('.xm-music__icon');
    var label = btn.querySelector('.xm-music__label');

    // MIDI note numbers: C4 = 60
    var M = { G4: 67, A4: 69, B4: 71, C5: 72, D5: 74, E5: 76, F5: 77, G5: 79, A5: 81 };
    function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

    // [note, beats]; 4 beats a bar
    var VERSE = [
      ['G4', 1], ['E5', 1], ['D5', 1], ['C5', 1], ['G4', 3], ['G4', .5], ['G4', .5],
      ['G4', 1], ['E5', 1], ['D5', 1], ['C5', 1], ['A4', 4],
      ['A4', 1], ['F5', 1], ['E5', 1], ['D5', 1], ['B4', 4],
      ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['E5', 4],
      ['G4', 1], ['E5', 1], ['D5', 1], ['C5', 1], ['G4', 4],
      ['G4', 1], ['E5', 1], ['D5', 1], ['C5', 1], ['A4', 3], ['A4', 1],
      ['A4', 1], ['F5', 1], ['E5', 1], ['D5', 1], ['G5', 1], ['G5', 1], ['G5', 1], ['G5', 1],
      ['A5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4]
    ];
    var CA = [['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['E5', 1], ['E5', 2],
              ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', .5], ['E5', 4]];
    var CB1 = [['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', .5], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', .5], ['E5', .5],
               ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2]];
    var CB2 = [['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', .5], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', .5], ['E5', .5],
               ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4]];
    var SONG = VERSE.concat(CA, CB1, CA, CB2);
    // one chord per bar: verse (16 bars) then chorus (16 bars)
    var CHORDS = ['C', 'C', 'C', 'F', 'F', 'G', 'G', 'C', 'C', 'C', 'C', 'F', 'F', 'G', 'G', 'C',
                  'C', 'C', 'C', 'C', 'F', 'C', 'D', 'G', 'C', 'C', 'C', 'C', 'F', 'C', 'G', 'C'];
    var ROOT = { C: 36, D: 38, F: 41, G: 43 };              // bass octave
    var TRIAD = { C: [0, 4, 7], D: [0, 4, 7], F: [0, 4, 7], G: [0, 4, 10] };
    var BOOGIE = [0, 4, 7, 9, 10, 9, 7, 4];                 // eighth notes over one bar
    var BEAT = 0.25;                                        // 240 bpm, two-beat feel
    var SWING = 0.64;                                       // where the off-beat eighth lands

    // Swing: push every off-beat eighth late.
    function at(start, beats) {
      var whole = Math.floor(beats + 1e-6);
      var f = beats - whole;
      var sw = f < 0.5 ? f * (SWING / 0.5) : SWING + (f - 0.5) * ((1 - SWING) / 0.5);
      return start + (whole + sw) * BEAT;
    }

    var ac, master, noise, timer;
    var on = true;          // the visitor's choice; music starts switched on
    var running = false;    // whether a loop is scheduled right now

    function env(g, time, peak, attack, decay) {
      g.gain.setValueAtTime(0.0001, time);
      g.gain.exponentialRampToValueAtTime(peak, time + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, time + decay);
    }

    function bell(time, freq, gain) {
      var parts = [[1, 1, 1.1], [2.01, 0.35, 0.55], [3.02, 0.12, 0.3], [4.2, 0.06, 0.18]];
      for (var i = 0; i < parts.length; i++) {
        var o = ac.createOscillator(), g = ac.createGain();
        o.type = 'sine';
        o.frequency.value = freq * parts[i][0];
        env(g, time, gain * parts[i][1], 0.006, parts[i][2]);
        o.connect(g).connect(master);
        o.start(time); o.stop(time + parts[i][2] + 0.05);
      }
    }

    function bass(time, freq, len) {
      var o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
      o.type = 'sawtooth';
      o.frequency.value = freq;
      f.type = 'lowpass'; f.frequency.value = 520; f.Q.value = 4;
      env(g, time, 0.2, 0.01, len);
      o.connect(f).connect(g).connect(master);
      o.start(time); o.stop(time + len + 0.05);
    }

    function stab(time, root, chord) {
      for (var i = 0; i < chord.length; i++) {
        var o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
        o.type = 'square';
        o.frequency.value = hz(root + 24 + chord[i]);
        f.type = 'lowpass'; f.frequency.value = 1800;
        env(g, time, 0.035, 0.005, 0.16);
        o.connect(f).connect(g).connect(master);
        o.start(time); o.stop(time + 0.2);
      }
    }

    function kick(time) {
      var o = ac.createOscillator(), g = ac.createGain();
      o.frequency.setValueAtTime(140, time);
      o.frequency.exponentialRampToValueAtTime(45, time + 0.12);
      env(g, time, 0.5, 0.003, 0.2);
      o.connect(g).connect(master);
      o.start(time); o.stop(time + 0.25);
    }

    function hit(time, type, freq, peak, len) {
      var src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      src.buffer = noise;
      f.type = type; f.frequency.value = freq;
      env(g, time, peak, 0.003, len);
      src.connect(f).connect(g).connect(master);
      src.start(time); src.stop(time + len + 0.05);
    }
    function snare(time) { hit(time, 'bandpass', 1900, 0.16, 0.14); }
    function sleigh(time, accent) { hit(time, 'highpass', 7000, accent ? 0.07 : 0.04, 0.09); }

    function scheduleLoop(start) {
      // melody
      var b = 0;
      for (var i = 0; i < SONG.length; i++) {
        bell(at(start, b), hz(M[SONG[i][0]]), 0.2);
        b += SONG[i][1];
      }
      // band
      for (var bar = 0; bar < CHORDS.length; bar++) {
        var c = CHORDS[bar], root = ROOT[c], b0 = bar * 4;
        for (var e = 0; e < 8; e++) {
          var t = at(start, b0 + e / 2);
          bass(t, hz(root + BOOGIE[e]), 0.22);
          sleigh(t, e % 2 === 0);
        }
        kick(at(start, b0)); kick(at(start, b0 + 2));
        snare(at(start, b0 + 1)); snare(at(start, b0 + 3));
        stab(at(start, b0 + 1.5), root, TRIAD[c]);
        stab(at(start, b0 + 3.5), root, TRIAD[c]);
      }
      var next = start + CHORDS.length * 4 * BEAT;
      timer = setTimeout(function () { scheduleLoop(next); }, Math.max(0, (next - ac.currentTime - 0.6) * 1000));
    }

    function ensureContext() {
      if (ac) return;
      ac = new AC();
      noise = ac.createBuffer(1, ac.sampleRate * 0.3, ac.sampleRate);
      var data = noise.getChannelData(0);
      for (var i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      ac.onstatechange = sync;
    }

    function startLoop() {
      if (running) return;
      master = ac.createGain();
      master.gain.value = 0.45;
      master.connect(ac.destination);
      scheduleLoop(ac.currentTime + 0.1);
      running = true;
    }

    function stopLoop() {
      if (!running) return;
      clearTimeout(timer);
      var m = master;
      m.gain.setTargetAtTime(0.0001, ac.currentTime, 0.06);
      setTimeout(function () { m.disconnect(); }, 500);
      running = false;
    }

    // Make the sound match the visitor's choice, as far as the browser allows.
    function sync() {
      if (on && ac && ac.state === 'running') startLoop();
      else if (ac && running && (!on || ac.state !== 'running')) stopLoop();
      var audible = on && running;
      body.classList.toggle('xm-music-on', audible);
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', on ? 'Mute music' : 'Play music');
      if (icon) icon.textContent = on ? '🔔' : '🔕';
      if (label) label.textContent = on ? (audible ? 'mute' : 'tap for music') : 'music off';
    }

    function wake() {
      if (!on) return;
      ensureContext();
      if (ac.state === 'suspended') ac.resume().then(sync, sync);
      sync();
    }

    // Try right away (works when the browser allows autoplay), then again on
    // the first touch, click or key press anywhere on the page.
    wake();
    function firstTouch(e) {
      if (e.target && e.target.closest && e.target.closest('.xm-music')) return; // the button handles itself
      wake();
      if (ac && ac.state === 'running') {
        ['pointerdown', 'keydown', 'touchend'].forEach(function (t) { document.removeEventListener(t, firstTouch, true); });
      }
    }
    ['pointerdown', 'keydown', 'touchend'].forEach(function (t) { document.addEventListener(t, firstTouch, true); });

    btn.addEventListener('click', function () {
      ensureContext();
      var silent = !running || ac.state !== 'running';
      // If it's switched on but the browser hasn't let it play yet, this
      // click is what starts it; otherwise the button toggles mute.
      on = (on && silent) ? true : !on;
      if (on && ac.state === 'suspended') ac.resume().then(sync, sync);
      sync();
      var r = btn.getBoundingClientRect();
      if (on) burst(r.left + r.width / 2, r.top, 14, 0.6);
    });

    sync();
  })();
})();
