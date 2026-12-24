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
  (function intro() {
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
  })();

  /* ------------------------------------------------------------------ *
   * Music box: "Jingle Bells" (public domain, 1857), synthesized live
   * ------------------------------------------------------------------ */
  (function musicBox() {
    var btn = document.querySelector('.xm-music');
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!btn) return;
    if (!AC) { btn.hidden = true; return; }

    var N = {
      C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
      C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0
    };
    var A = [['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['E5', 1], ['E5', 2],
             ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4]];
    var B1 = [['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
              ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2]];
    var B2 = [['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
              ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4]];
    var SONG = A.concat(B1, A, B2);
    // bass: one root per bar (4 beats)
    var BASS = ['C4', 'C4', 'C4', 'C4', 'F4', 'C4', 'D4', 'G4', 'C4', 'C4', 'C4', 'C4', 'F4', 'C4', 'G4', 'C4'];
    var BEAT = 0.3;

    var ac, master, noise, timer, playing = false;

    function bell(time, freq, gain) {
      var parts = [[1, 1, 1.6], [2.01, 0.35, 0.7], [3.02, 0.12, 0.35], [4.2, 0.06, 0.2]];
      for (var i = 0; i < parts.length; i++) {
        var o = ac.createOscillator();
        var g = ac.createGain();
        o.type = 'sine';
        o.frequency.value = freq * parts[i][0];
        g.gain.setValueAtTime(0.0001, time);
        g.gain.exponentialRampToValueAtTime(gain * parts[i][1], time + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, time + parts[i][2]);
        o.connect(g).connect(master);
        o.start(time);
        o.stop(time + parts[i][2] + 0.05);
      }
    }

    function jingle(time) {
      var src = ac.createBufferSource();
      src.buffer = noise;
      var hp = ac.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 6500;
      var g = ac.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.exponentialRampToValueAtTime(0.05, time + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.12);
      src.connect(hp).connect(g).connect(master);
      src.start(time);
      src.stop(time + 0.15);
    }

    function scheduleLoop(start) {
      var t = start;
      for (var i = 0; i < SONG.length; i++) {
        bell(t, N[SONG[i][0]], 0.22);
        t += SONG[i][1] * BEAT;
      }
      var total = t - start;
      var beats = Math.round(total / BEAT);
      for (var b = 0; b < beats; b++) {
        if (b % 4 === 0) bell(start + b * BEAT, N[BASS[(b / 4) % BASS.length]] / 2, 0.12);
        if (b % 2 === 1) jingle(start + b * BEAT);
      }
      var next = start + total + BEAT * 2;
      timer = setTimeout(function () { scheduleLoop(next); }, (next - ac.currentTime - 0.5) * 1000);
    }

    function play() {
      if (!ac) {
        ac = new AC();
        noise = ac.createBuffer(1, ac.sampleRate * 0.2, ac.sampleRate);
        var data = noise.getChannelData(0);
        for (var i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      }
      if (ac.state === 'suspended') ac.resume();
      master = ac.createGain();
      master.gain.value = 0.5;
      master.connect(ac.destination);
      scheduleLoop(ac.currentTime + 0.1);
      playing = true;
    }

    function stop() {
      clearTimeout(timer);
      var m = master;
      m.gain.setTargetAtTime(0.0001, ac.currentTime, 0.08);
      setTimeout(function () { m.disconnect(); }, 600);
      playing = false;
    }

    btn.addEventListener('click', function () {
      if (playing) stop(); else play();
      body.classList.toggle('xm-music-on', playing);
      btn.setAttribute('aria-pressed', String(playing));
      btn.setAttribute('aria-label', playing ? 'Pause music box' : 'Play music box');
      var r = btn.getBoundingClientRect();
      if (playing) burst(r.left + r.width / 2, r.top, 14, 0.6);
    });
  })();
})();
