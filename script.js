/* ==========================================================================
   Internet Express Hermosillo · script.js
   «La fibra como hilo de luz». Sin dependencias salvo anime.js 3.2.2 (opcional):
   si la CDN falla, todo tiene respaldo y la página se ve completa.
   ========================================================================== */

/* Número de WhatsApp: ÚNICO lugar donde vive. Formato 52 + 10 dígitos. Vacío = se ocultan los CTA. */
const WHATSAPP_NUMERO = "526621617657";

function waLink(texto){
  return "https://wa.me/" + WHATSAPP_NUMERO + "?text=" + encodeURIComponent(texto);
}

(function () {
  "use strict";
  window.__ixOk = true; // avisa al script de respaldo del <head> que el JS arrancó

  var d = document, root = d.documentElement;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var easeOut = function (k) { return 1 - Math.pow(1 - k, 3); };
  var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINE = window.matchMedia("(pointer: fine)").matches;
  var HAS_ANIME = typeof window.anime === "function";
  if (RM) root.classList.add("rm");
  if (HAS_ANIME) root.classList.add("has-anime");
  var HAS_WA = !!WHATSAPP_NUMERO;

  function safe(fn) { try { fn(); } catch (e) { if (window.console) console.warn("[ix]", e); } }

  /* ---------- Utilidades ---------- */
  function tween(dur, fn, ease) {
    var t0 = performance.now(), e = ease || easeOut;
    function s(t) {
      var k = clamp((t - t0) / dur, 0, 1);
      fn(e(k));
      if (k < 1) requestAnimationFrame(s);
    }
    requestAnimationFrame(s);
  }
  function animateNum(el, to, dur, fmt) {
    var from = parseFloat(el._v != null ? el._v : el.textContent.replace(/[^\d.]/g, "")) || 0;
    var id = (el._tw = (el._tw || 0) + 1);
    if (RM) { el._v = to; el.textContent = fmt ? fmt(to) : Math.round(to); return; }
    tween(dur, function (k) {
      if (el._tw !== id) return;
      var v = lerp(from, to, k);
      el._v = v;
      el.textContent = fmt ? fmt(v) : Math.round(v);
    });
  }
  function setWA(el, msg) {
    el.href = waLink(msg);
    el.target = "_blank";
    el.rel = "noopener";
  }

  /* ---------- WhatsApp: enlaces data-wa ---------- */
  safe(function () {
    $$("[data-wa]").forEach(function (a) {
      if (!HAS_WA) { a.hidden = true; return; }
      if (a.dataset.msg) setWA(a, a.dataset.msg);
    });
    if (!HAS_WA) {
      var send = $("#send"); if (send) send.hidden = true;
      var fl = $("#waFloat"); if (fl) fl.hidden = true;
    }
  });

  /* ---------- Cargador ---------- */
  var released = false;
  function releaseLoader() {
    if (released) return; released = true;
    root.classList.remove("is-loading");
    var L = $("#loader");
    if (L) setTimeout(function () { L.style.display = "none"; }, 900);
  }
  function heroIn() { root.classList.add("hero-in"); }
  safe(function () {
    var L = $("#loader"), num = $("#ldNum");
    setTimeout(function () { heroIn(); releaseLoader(); }, 2500); // seguridad
    if (!L) { heroIn(); releaseLoader(); return; }
    function out() {
      L.classList.add("out");
      setTimeout(heroIn, 250);
      setTimeout(releaseLoader, 650);
    }
    if (RM) { num.textContent = "100"; setTimeout(out, 200); return; }
    var dur = 1400;
    tween(dur, function (k) { num.textContent = Math.round(k * 100); }, function (k) { return 1 - Math.pow(1 - k, 2.4); });
    setTimeout(function () {
      var logo = $(".ld-logo");
      if (HAS_ANIME && logo) anime({ targets: logo, scale: [1, 1.15, 1], duration: 520, easing: "easeInOutQuad" });
      else if (logo) logo.classList.add("flash");
      setTimeout(out, 160);
    }, dur);
  });

  /* ---------- Hero: titular por letras ---------- */
  safe(function () {
    var h = $("#h1"); if (!h) return;
    var label = h.textContent.replace(/\s+/g, " ").trim();
    var nodes = Array.prototype.slice.call(h.childNodes), c = 0;
    h.setAttribute("aria-label", label);
    h.textContent = "";
    nodes.forEach(function (n) {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(function (tok) {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { h.appendChild(d.createTextNode(" ")); return; }
          var w = d.createElement("span"); w.className = "w"; w.setAttribute("aria-hidden", "true");
          Array.prototype.slice.call(tok).forEach(function (chr) {
            var s = d.createElement("span"); s.className = "ch"; s.textContent = chr; s.style.setProperty("--c", c++); w.appendChild(s);
          });
          h.appendChild(w);
        });
      } else {
        var em = n.cloneNode(true); em.classList.add("ch"); em.setAttribute("aria-hidden", "true"); em.style.setProperty("--c", c); c += 6; h.appendChild(em);
      }
    });
  });

  /* ---------- Manifiesto: palabras ---------- */
  var mfWords = [];
  safe(function () {
    var el = $("#mfText"); if (!el) return;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = d.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (tok) {
            if (!tok) return;
            if (/^\s+$/.test(tok)) frag.appendChild(d.createTextNode(tok));
            else { var s = d.createElement("span"); s.className = "w"; s.textContent = tok; frag.appendChild(s); mfWords.push(s); }
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) walk(n);
      });
    })(el);
    if (RM) mfWords.forEach(function (w) { w.classList.add("on"); });
  });

  /* ---------- Revelado + respaldo por geometría ---------- */
  var rvs = [];
  safe(function () {
    $$("[data-stagger]").forEach(function (p) {
      Array.prototype.slice.call(p.children).forEach(function (ch, i) {
        ch.classList.add("rv"); ch.style.setProperty("--i", i);
      });
    });
    rvs = $$(".rv");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      rvs.forEach(function (el) { io.observe(el); });
    }
  });
  function revealGeo() {
    var vh = window.innerHeight, vw = window.innerWidth;
    rvs.forEach(function (el) {
      if (el.classList.contains("in")) return;
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.94 && r.bottom > 0 && r.left < vw && r.right > 0) el.classList.add("in");
    });
  }
  setTimeout(revealGeo, 2000);
  setTimeout(function () { rvs.forEach(function (el) { el.classList.add("in"); }); }, 4000);

  /* ---------- Cabecera, menú ---------- */
  var hdr = $("#hdr"), burger = $("#burger"), menu = $("#menu"), menuOpen = false;
  function toggleMenu(open) {
    menuOpen = open;
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    menu.classList.toggle("open", open);
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    hdr.classList.toggle("menu-open", open);
    root.style.overflow = open ? "hidden" : "";
  }
  safe(function () {
    burger.addEventListener("click", function () { toggleMenu(!menuOpen); });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { toggleMenu(false); }); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape" && menuOpen) toggleMenu(false); });
  });

  /* ---------- Scrub (progreso de scroll) ---------- */
  var scrubs = $$("[data-scrub]").map(function (el) { return { el: el, mode: el.dataset.scrub || "sticky", p: -1 }; });
  var mfS = $("#mfStats"), mfShown = false, mfSection = $("#manifiesto"), mfCount = -1;
  function updateScrub() {
    if (RM) return;
    var vh = window.innerHeight;
    scrubs.forEach(function (s) {
      var r = s.el.getBoundingClientRect(), p;
      if (s.mode === "exit") p = clamp(-r.top / Math.max(1, r.height), 0, 1);
      else if (s.mode === "line") p = clamp((vh * 0.65 - r.top) / Math.max(1, r.height), 0, 1);
      else if (s.mode === "enter") p = clamp((vh - r.top) / (vh * 0.9), 0, 1);
      else p = clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
      if (Math.abs(p - s.p) > 0.0005 || (p === 0 || p === 1) && p !== s.p) {
        s.p = p; s.el.style.setProperty("--p", p.toFixed(4));
        if (s.el === mfSection) manifiestoProgress(p);
      }
    });
  }
  function manifiestoProgress(p) {
    var q = clamp(p / 0.7, 0, 1), n = mfWords.length, act = Math.floor(q * n + 0.0001);
    if (q >= 1) act = n;
    if (act !== mfCount) { mfCount = act; mfWords.forEach(function (w, i) { w.classList.toggle("on", i < act); }); }
    if (p > 0.8 && !mfShown && mfS) {
      mfShown = true; mfS.classList.add("show");
      $$("[data-count]", mfS).forEach(function (el) { animateNum(el, +el.dataset.count, 1300); });
    }
  }
  safe(function () { if (RM && mfS) mfS.classList.add("show"); });

  /* ---------- Marquees ---------- */
  var marqs = [];
  safe(function () {
    $$("[data-marq]").forEach(function (tr) {
      var n = tr.children.length, copies = +tr.dataset.copies || 2;
      if (tr.dataset.copies) {
        var orig = Array.prototype.slice.call(tr.children);
        for (var k = 1; k < copies; k++) orig.forEach(function (c) {
          var cl = c.cloneNode(true); cl.setAttribute("aria-hidden", "true"); cl.tabIndex = -1; tr.appendChild(cl);
        });
      }
      var m = { el: tr, n: n, dir: +tr.dataset.marq, speed: +tr.dataset.speed || 40, x: 0, w: 0, vis: true, hover: false, row: tr.parentNode };
      tr.parentNode.addEventListener("mouseenter", function () { m.hover = true; });
      tr.parentNode.addEventListener("mouseleave", function () { m.hover = false; });
      if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { m.vis = es[0].isIntersecting; }).observe(tr.parentNode);
      marqs.push(m);
    });
    measureMarq();
  });
  function measureMarq() {
    marqs.forEach(function (m) {
      var ch = m.el.children;
      if (ch.length > m.n) m.w = ch[m.n].offsetLeft - ch[0].offsetLeft;
    });
  }
  var vel = 0, cintaRows = $$(".cinta-row"), velOut = 0;

  /* ---------- Bucle principal ---------- */
  var lastY = window.scrollY, lastT = performance.now(), dirty = true, lastHY = window.scrollY;
  var rail = $(".rail"), dotsEl = $$("#cardDots i"), cardsEl = $("#cards");
  window.addEventListener("scroll", function () { dirty = true; }, { passive: true });

  function onScrollWork() {
    var y = window.scrollY, vh = window.innerHeight;
    hdr.classList.toggle("solid", y > 40);
    if (!menuOpen) {
      if (y > lastHY + 6 && y > 220) hdr.classList.add("hide");
      else if (y < lastHY - 6 || y < 220) hdr.classList.remove("hide");
    }
    lastHY = y;
    var h = Math.max(1, root.scrollHeight - vh);
    if (rail) rail.style.setProperty("--page", clamp(y / h, 0, 1).toFixed(4));
    updateScrub();
    revealGeo();
    if (cardsEl && dotsEl.length) {
      var li = cardsEl.children[0], step = li ? li.getBoundingClientRect().width + 14 : 1;
      var idx = clamp(Math.round(cardsEl.scrollLeft / step), 0, dotsEl.length - 1);
      dotsEl.forEach(function (dt, i) { dt.classList.toggle("on", i === idx); });
    }
  }
  function frame(t) {
    requestAnimationFrame(frame);
    if (d.hidden) { lastT = t; return; }
    var dt = clamp((t - lastT) / 1000, 0.001, 0.05); lastT = t;
    var y = window.scrollY, raw = (y - lastY) / dt; lastY = y;
    vel += (clamp(raw / 2600, -1, 1) - vel) * 0.1;
    if (Math.abs(vel) > 0.002 || velOut !== 0) {
      velOut = Math.abs(vel) > 0.002 ? vel : 0;
      cintaRows.forEach(function (r) { r.style.setProperty("--vel", velOut.toFixed(3)); });
      if (velOut !== 0) dirty = true;
    }
    if (dirty) { dirty = false; onScrollWork(); }
    if (!RM) {
      var boost = 1 + Math.min(Math.abs(vel) * 5, 4);
      marqs.forEach(function (m) {
        if (!m.vis || m.hover || !m.w) return;
        m.x = (m.x + m.speed * boost * dt) % m.w;
        m.el.style.transform = "translate3d(" + (m.dir > 0 ? -m.x : m.x - m.w).toFixed(2) + "px,0,0)";
      });
    }
  }
  requestAnimationFrame(frame);
  if (cardsEl) cardsEl.addEventListener("scroll", function () { dirty = true; }, { passive: true });

  /* ---------- Foco de luz, tilt y magnetismo ---------- */
  safe(function () {
    $$(".fx").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        el.style.setProperty("--my", (y * 100).toFixed(1) + "%");
        if (FINE && !RM) { el.style.setProperty("--ry", ((x - 0.5) * 16).toFixed(2) + "deg"); el.style.setProperty("--rx", ((0.5 - y) * 16).toFixed(2) + "deg"); }
      });
      el.addEventListener("pointerleave", function () { el.style.setProperty("--ry", "0deg"); el.style.setProperty("--rx", "0deg"); });
    });
    if (FINE && !RM) $$(".mag").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + "px)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
  });

  /* ---------- Hero: parallax / tilt con puntero y giroscopio ---------- */
  var heroPX = 0, heroPY = 0;
  safe(function () {
    var hero = $("#inicio"), st = $("#stage3d");
    function setT(x, y) { heroPX = x; heroPY = y; if (st && !RM) { st.style.setProperty("--tx", x.toFixed(3)); st.style.setProperty("--ty", y.toFixed(3)); } }
    if (FINE) hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      setT(((e.clientX - r.left) / r.width - 0.5) * 2, ((e.clientY - r.top) / r.height - 0.5) * 2);
    });
    else window.addEventListener("deviceorientation", function (e) {
      if (e.gamma == null) return;
      setT(clamp(e.gamma / 25, -1, 1), clamp((e.beta - 50) / 25, -1, 1));
    });
  });

  /* ---------- Hero: canvas de fibras ópticas ---------- */
  safe(function () {
    var cv = $("#fibra"); if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d"), hero = $("#inicio");
    var W = 0, H = 0, dpr = 1, threads = [], visible = true, px = 0, py = 0, time = 0, last = 0, running = false;
    var COLS = [[255, 46, 147], [123, 63, 228], [25, 195, 245], [184, 240, 60], [255, 159, 28], [47, 107, 255]];
    function build() {
      var r = cv.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var small = window.innerWidth < 700, n = small ? 36 : 70;
      var vx = W * (small ? 0.78 : 0.74), vy = H * 0.46;
      threads = [];
      for (var i = 0; i < n; i++) {
        var edge = Math.random() < 0.62, ex, ey;
        if (edge) { ex = -W * 0.08; ey = H * (-0.1 + Math.random() * 1.2); } else { ex = W * (-0.05 + Math.random() * 0.9); ey = H * 1.08; }
        var pulses = [], np = small ? 1 : 2;
        for (var j = 0; j < np; j++) pulses.push({ t: Math.random() * 1.4 - 0.3, sp: 0.07 + Math.random() * 0.13, len: 0.07 + Math.random() * 0.06 });
        threads.push({ x0: vx, y0: vy, x3: ex, y3: ey, o1: (Math.random() - 0.5) * 0.5, o2: (Math.random() - 0.5) * 0.5, ph: Math.random() * 6.28, col: COLS[i % COLS.length], pulses: pulses, a: 0.1 + Math.random() * 0.1 });
      }
    }
    function pt(th, t, c1x, c1y, c2x, c2y) {
      var u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, e = t * t * t;
      return [a * th.x0 + b * c1x + c * c2x + e * th.x3, a * th.y0 + b * c1y + c * c2y + e * th.y3];
    }
    function draw(dt) {
      time += dt;
      px += (heroPX * -14 - px) * 0.06; py += (heroPY * -14 - py) * 0.06;
      ctx.clearRect(0, 0, W, H);
      ctx.save(); ctx.translate(px, py);
      for (var i = 0; i < threads.length; i++) {
        var th = threads[i], dx = th.x3 - th.x0, dy = th.y3 - th.y0, D = Math.hypot(dx, dy) || 1, nx = -dy / D, ny = dx / D;
        var s1 = (th.o1 + Math.sin(time * 0.35 + th.ph) * 0.04) * D, s2 = (th.o2 + Math.cos(time * 0.3 + th.ph) * 0.04) * D;
        var c1x = th.x0 + dx * 0.33 + nx * s1, c1y = th.y0 + dy * 0.33 + ny * s1, c2x = th.x0 + dx * 0.66 + nx * s2, c2y = th.y0 + dy * 0.66 + ny * s2;
        var c = th.col;
        ctx.globalCompositeOperation = "source-over";
        ctx.beginPath(); ctx.moveTo(th.x0, th.y0); ctx.bezierCurveTo(c1x, c1y, c2x, c2y, th.x3, th.y3);
        ctx.strokeStyle = "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + th.a.toFixed(3) + ")"; ctx.lineWidth = 1; ctx.stroke();
        ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
        for (var j = 0; j < th.pulses.length; j++) {
          var p = th.pulses[j]; p.t += p.sp * dt;
          if (p.t - p.len > 1) p.t = -Math.random() * 0.4;
          var seg = 6;
          for (var k = 0; k < seg; k++) {
            var t0 = p.t - p.len * (k / seg), t1 = p.t - p.len * ((k + 1) / seg);
            if (t0 < 0 || t1 > 1) continue;
            t0 = Math.min(t0, 1); t1 = Math.max(t1, 0);
            var A = pt(th, t0, c1x, c1y, c2x, c2y), B = pt(th, t1, c1x, c1y, c2x, c2y), f = 1 - k / seg;
            ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]);
            ctx.strokeStyle = "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + (f * 0.95).toFixed(2) + ")"; ctx.lineWidth = 0.8 + f * 2.2; ctx.stroke();
          }
        }
      }
      ctx.restore();
    }
    function loop(t) {
      if (!running) return;
      var dt = clamp((t - last) / 1000, 0.001, 0.05); last = t;
      draw(dt);
      requestAnimationFrame(loop);
    }
    function start() { if (running || RM || !visible || d.hidden) return; running = true; last = performance.now(); requestAnimationFrame(loop); }
    function stop() { running = false; }
    build();
    if (RM) { draw(0.016); }
    else start();
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; visible ? start() : stop(); }).observe(hero);
    d.addEventListener("visibilitychange", function () { d.hidden ? stop() : start(); });
    var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { build(); if (RM) draw(0.016); }, 200); });
  });

  /* ---------- Medidor en vivo del hero ---------- */
  safe(function () {
    var mN = $("#mtN"), mP = $("#mtP"), mB = $("#mtB"); if (!mN) return;
    var data = [{ m: 100, p: 339 }, { m: 150, p: 391 }, { m: 250, p: 486 }], i = 0;
    mN._v = 100; mP._v = 339;
    if (RM) return;
    setInterval(function () {
      if (d.hidden) return;
      i = (i + 1) % data.length;
      animateNum(mN, data[i].m, 800);
      animateNum(mP, data[i].p, 800, function (v) { return "$" + Math.round(v); });
      mB.style.width = (data[i].m / 250 * 100) + "%";
    }, 2800);
  });

  /* ---------- Paquetes: interruptor solo / con canales ---------- */
  safe(function () {
    var sec = $("#paquetes"), btns = $$(".switch button"), cards = $$(".pk");
    function links(mode) {
      cards.forEach(function (c) {
        var a = $(".pk-cta", c); if (!a || !HAS_WA) return;
        var price = c.dataset[mode === "tv" ? "tv" : "solo"];
        setWA(a, "Hola, quiero contratar internet Totalplay de " + c.dataset.mb + " Megas (" + (mode === "tv" ? "con 190 canales" : "solo internet") + ") a $" + price + " al mes. Mi colonia es: ");
      });
    }
    function setMode(mode, animate) {
      sec.dataset.mode = mode;
      btns.forEach(function (b) { var on = b.dataset.mode === mode; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
      cards.forEach(function (c) {
        var num = $(".num", c), to = +c.dataset[mode === "tv" ? "tv" : "solo"];
        if (animate) animateNum(num, to, 450); else { num.textContent = to; num._v = to; }
      });
      links(mode);
    }
    btns.forEach(function (b) { b.addEventListener("click", function () { setMode(b.dataset.mode, true); }); });
    setMode("solo", false);
  });

  /* ---------- Cómo funciona: teléfono ---------- */
  safe(function () {
    var phone = $("#phone"), scrs = $$(".scr", phone), steps = $$(".step"), cur = 0, selT = null, userT = 0, phoneVis = true;
    var PRICES = { 100: 339, 150: 391, 250: 486 };
    function onScreen(i) {
      clearInterval(selT);
      if (i === 0 && HAS_ANIME && !RM) {
        var me = $(".s1 .me"), ty = $(".s1 .typing"), th = $(".s1 .them");
        anime.remove([me, ty, th]); me.style.opacity = 0; ty.style.opacity = 0; th.style.opacity = 0;
        anime.timeline({ easing: "easeOutCubic" })
          .add({ targets: me, opacity: [0, 1], translateY: [12, 0], duration: 450, delay: 200 })
          .add({ targets: ty, opacity: [0, 1], duration: 300 }, "+=300")
          .add({ targets: ty, opacity: [1, 0], duration: 200 }, "+=900")
          .add({ targets: th, opacity: [0, 1], translateY: [12, 0], duration: 450 });
      }
      if (i === 1) {
        var chips = $$(".sel span"), k = 0;
        var upd = function () {
          chips.forEach(function (c, j) { c.classList.toggle("on", j === k); });
          var m = chips[k].dataset.m;
          $("#miniMb").textContent = m + " Megas";
          $("#miniP").innerHTML = "$" + PRICES[m] + "<small>/mes</small>";
        };
        upd();
        if (!RM) selT = setInterval(function () { k = (k + 1) % chips.length; upd(); }, 1000);
      }
      if (i === 3) {
        var s4 = $(".s4"), gm = $("#gMb");
        if (RM) { s4.style.setProperty("--g", 1); gm.textContent = "100"; }
        else tween(1500, function (k) { s4.style.setProperty("--g", k.toFixed(3)); gm.textContent = Math.round(k * 100); });
      }
    }
    function setScreen(i, fromUser) {
      if (fromUser) userT = performance.now();
      steps.forEach(function (s, k) { s.classList.toggle("on", k <= i); });
      if (i === cur && scrs[i].classList.contains("on")) return;
      scrs.forEach(function (s, k) { s.classList.toggle("on", k === i); });
      cur = i; onScreen(i);
    }
    onScreen(0);
    if ("IntersectionObserver" in window) {
      var so = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) setScreen(+e.target.dataset.screen, true); });
      }, { rootMargin: "-45% 0px -45% 0px" });
      steps.forEach(function (s) { so.observe(s); });
      new IntersectionObserver(function (es) { phoneVis = es[0].isIntersecting; }).observe(phone);
    }
    var mqM = window.matchMedia("(max-width: 999px)");
    if (!RM) setInterval(function () {
      if (!mqM.matches || !phoneVis || d.hidden || performance.now() - userT < 3000) return;
      setScreen((cur + 1) % scrs.length, false);
    }, 3000);
  });

  /* ---------- Calculadora ---------- */
  safe(function () {
    var g = $("#orbNodes"), per = $("#personas"), pCount = $("#pCount"), uses = $$(".uses button"), cta = $("#calcCta");
    var icons = ["phone", "laptop", "tv", "game", "tablet", "phone", "laptop", "tv"], html = "";
    for (var i = 0; i < 8; i++) {
      var a = (i * 45 - 90) * Math.PI / 180, x = (160 + Math.cos(a) * 104).toFixed(1), y = (160 + Math.sin(a) * 104).toFixed(1);
      html += '<g class="nd" id="nd' + i + '"><line class="hl" x1="160" y1="160" x2="' + x + '" y2="' + y + '"/><g transform="translate(' + x + " " + y + ')"><g class="pop"><g class="up"><circle class="disc" r="22"/><use href="#i-' + icons[i] + '" x="-12" y="-12" width="24" height="24"/></g></g></g></g>';
    }
    g.innerHTML = html;
    var nodes = $$(".nd", g), mbEl = $("#resMb"), pEl = $("#resP"), tvEl = $("#resTv"), txt = $("#resTxt"), res = $(".res");
    function calc() {
      var n = +per.value, pts = n, sel = [];
      uses.forEach(function (u) { if (u.getAttribute("aria-pressed") === "true") { pts += +u.dataset.pts; sel.push(u.dataset.uso); } });
      var mb, pr, tv;
      if (pts <= 4) { mb = 100; pr = 339; tv = 417; } else if (pts <= 8) { mb = 150; pr = 391; tv = 510; } else { mb = 250; pr = 486; tv = 605; }
      pCount.textContent = n;
      per.style.setProperty("--val", ((n - 1) / 7 * 100).toFixed(1) + "%");
      nodes.forEach(function (nd, i) { nd.classList.toggle("on", i < n); });
      res.style.setProperty("--r", clamp(pts / 12, 0.08, 1).toFixed(3));
      mbEl.textContent = mb + " Megas";
      pEl.innerHTML = "$" + pr + "<span>/mes</span>";
      tvEl.textContent = "$" + tv;
      var usos = sel.length ? ", " + sel.join(", ") : "";
      txt.textContent = "Con " + n + (n === 1 ? " persona" : " personas") + usos + ", te recomendamos " + mb + " Megas.";
      if (HAS_WA) setWA(cta, "Hola, usé la calculadora de su página: somos " + n + (n === 1 ? " persona" : " personas") + " conectadas" + (sel.length ? " y usamos " + sel.join(", ") : "") + ". Me recomendó el paquete de " + mb + " Megas ($" + pr + " al mes). Quiero contratarlo. Mi colonia es: ");
    }
    per.addEventListener("input", calc);
    uses.forEach(function (u) { u.addEventListener("click", function () { u.setAttribute("aria-pressed", u.getAttribute("aria-pressed") === "true" ? "false" : "true"); calc(); }); });
    calc();
  });

  /* ---------- Promo: scroll horizontal con pin ---------- */
  var hs = $("#hscroll"), hsTrack = $("#hsTrack");
  var mqHS = window.matchMedia("(min-width: 1000px) and (prefers-reduced-motion: no-preference)");
  function measureHS() {
    if (!hs || !hsTrack) return;
    if (!mqHS.matches) { hs.style.removeProperty("--dist"); return; }
    hs.style.setProperty("--dist", Math.max(0, hsTrack.offsetWidth - window.innerWidth));
  }
  safe(measureHS);

  /* ---------- Ofertas: lightbox con FLIP ---------- */
  safe(function () {
    var lb = $("#lightbox"), img = $("#lbImg"), cta = $("#lbCta"), track = $("#ofTrack"), prevOverflow = "";
    if (!lb) return;
    function close() { if (lb.close) lb.close(); else lb.removeAttribute("open"); }
    function open(btn) {
      var thumb = $("img", btn);
      img.src = btn.dataset.src; img.alt = btn.dataset.alt;
      img.classList.toggle("crop", !!btn.dataset.crop);
      if (HAS_WA) setWA(cta, "Hola, quiero apartar esta oferta: " + btn.dataset.oferta + ". Mi colonia es: ");
      var from = thumb.getBoundingClientRect();
      if (lb.showModal) lb.showModal(); else lb.setAttribute("open", "");
      root.style.overflow = "hidden";
      var to = img.getBoundingClientRect();
      if (!RM && img.animate && to.width > 10 && from.width > 10) {
        var dx = from.left + from.width / 2 - (to.left + to.width / 2), dy = from.top + from.height / 2 - (to.top + to.height / 2);
        img.animate([{ transform: "translate(" + dx + "px," + dy + "px) scale(" + (from.width / to.width) + "," + (from.height / to.height) + ")", opacity: 0.6 }, { transform: "none", opacity: 1 }], { duration: 560, easing: "cubic-bezier(.22,1,.36,1)" });
      }
    }
    track.addEventListener("click", function (e) { var b = e.target.closest(".offer"); if (b) open(b); });
    $("#lbClose").addEventListener("click", close);
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb-body")) close(); });
    lb.addEventListener("close", function () { root.style.overflow = menuOpen ? "hidden" : ""; });
  });

  /* ---------- Zona: reloj y días ---------- */
  safe(function () {
    var clock = $("#clock"), days = $$("#days li"), k = 0;
    var fmt;
    try { fmt = new Intl.DateTimeFormat("es-MX", { timeZone: "America/Hermosillo", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }); } catch (e) { fmt = null; }
    function tick() {
      var now = new Date();
      var s = fmt ? fmt.format(now) : now.toLocaleTimeString("es-MX");
      clock.textContent = s; clock.setAttribute("datetime", s);
    }
    tick(); setInterval(tick, 1000);
    function hl() { days.forEach(function (li, i) { li.classList.toggle("hl", i === k); }); k = (k + 1) % days.length; }
    hl(); if (!RM) setInterval(hl, 900);
  });

  /* ---------- FAQ: acordeón ---------- */
  safe(function () {
    var items = $$(".acc-item");
    items.forEach(function (it) {
      var b = $("button", it);
      b.addEventListener("click", function () {
        var open = b.getAttribute("aria-expanded") === "true";
        items.forEach(function (o) { o.classList.remove("open"); $("button", o).setAttribute("aria-expanded", "false"); });
        if (!open) { it.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
      });
    });
  });

  /* ---------- Cierre: hilos que convergen + formulario ---------- */
  var cierre = $(".cierre");
  function buildWires() {
    var svg = $("#wires"), btn = $("#send"), flash = $("#flash"), form = $("#form");
    if (!svg || !btn || !cierre) return;
    var sr = cierre.getBoundingClientRect(), br = btn.getBoundingClientRect(), W = sr.width, H = sr.height;
    if (btn.hidden || br.width === 0) return;
    var tx = br.left - sr.left + br.width / 2, ty = br.top - sr.top + br.height / 2;
    svg.setAttribute("viewBox", "0 0 " + W.toFixed(0) + " " + H.toFixed(0));
    svg.setAttribute("preserveAspectRatio", "none");
    var starts = [[0, H * 0.1], [0, H * 0.48], [0, H * 0.9], [W, H * 0.08], [W, H * 0.5], [W, H * 0.92]];
    var cols = ["#FF2E93", "#7B3FE4", "#19C3F5", "#B8F03C", "#FF9F1C", "#2F6BFF"], ns = "http://www.w3.org/2000/svg", out = "";
    svg.textContent = "";
    starts.forEach(function (s, i) {
      var dd = "M" + s[0].toFixed(0) + " " + s[1].toFixed(0) + " C" + (s[0] + (tx - s[0]) * 0.5).toFixed(0) + " " + s[1].toFixed(0) + " " + (s[0] + (tx - s[0]) * 0.85).toFixed(0) + " " + ty.toFixed(0) + " " + tx.toFixed(0) + " " + ty.toFixed(0);
      var w = d.createElementNS(ns, "path"); w.setAttribute("d", dd); w.setAttribute("class", "w");
      svg.appendChild(w);
      var len = Math.ceil(w.getTotalLength ? w.getTotalLength() : 1200);
      w.setAttribute("style", "--len:" + len + ";--k:" + i + ";stroke:" + cols[i] + ";color:" + cols[i]);
      var p = d.createElementNS(ns, "path"); p.setAttribute("d", dd); p.setAttribute("class", "pl");
      p.setAttribute("style", "--len:" + len + ";--k:" + i + ";stroke:#fff;color:" + cols[i]);
      svg.appendChild(p);
    });
    if (flash && form) {
      var fr = form.getBoundingClientRect();
      flash.style.left = (br.left - fr.left + br.width / 2) + "px";
      flash.style.top = (br.top - fr.top + br.height / 2) + "px";
    }
  }
  safe(function () {
    if (!cierre) return;
    var wired = false;
    function wire() {
      if (wired) return; wired = true;
      cierre.classList.add("wired");
      setTimeout(function () { var f = $("#flash"); if (f) { f.classList.remove("go"); void f.offsetWidth; f.classList.add("go"); } }, 2300);
    }
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { if (es[0].isIntersecting) wire(); }, { threshold: 0.2 }).observe(cierre);
    setTimeout(function () { if (cierre.getBoundingClientRect().top < window.innerHeight) wire(); }, 2500);
    window.addEventListener("scroll", function () { if (!wired && cierre.getBoundingClientRect().top < window.innerHeight * 0.6) wire(); }, { passive: true });
    buildWires();
  });
  safe(function () {
    var form = $("#form"); if (!form) return;
    var ok = $("#formOk"), flash = $("#flash");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!HAS_WA) return;
      var nombre = $("#f-nombre").value.trim(), colonia = $("#f-colonia").value.trim(), paquete = $("#f-paquete").value, extra = $("#f-msg").value.trim();
      var field = $("#f-nombre").parentNode, err = $("#e-nombre");
      if (!nombre) {
        field.classList.add("bad"); err.textContent = "Dinos cómo te llamas para atenderte mejor."; $("#f-nombre").focus(); return;
      }
      field.classList.remove("bad"); err.textContent = "";
      var msg = "Hola, soy " + nombre + ". Quiero contratar internet Totalplay: " + paquete + ". Mi colonia o zona: " + (colonia || "por confirmar") + "." + (extra ? " " + extra : "");
      ok.textContent = "¡Listo! Abriendo WhatsApp…";
      if (flash) { flash.classList.remove("go"); void flash.offsetWidth; flash.classList.add("go"); }
      window.open(waLink(msg), "_blank", "noopener");
    });
    $("#f-nombre").addEventListener("input", function () { this.parentNode.classList.remove("bad"); $("#e-nombre").textContent = ""; });
  });

  /* ---------- Botón flotante: etiqueta una sola vez ---------- */
  safe(function () {
    var lab = $("#waLabel"); if (!lab || !HAS_WA) return;
    setTimeout(function () { lab.classList.add("show"); setTimeout(function () { lab.classList.remove("show"); }, 5000); }, 6000);
  });

  /* ---------- Medidas: carga, fuentes, redimensionado ---------- */
  function remeasure() { measureMarq(); measureHS(); buildWires(); dirty = true; }
  window.addEventListener("load", function () { remeasure(); setTimeout(remeasure, 800); });
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { remeasure(); });
  var rz; window.addEventListener("resize", function () { clearTimeout(rz); dirty = true; rz = setTimeout(remeasure, 180); });
  if (mqHS.addEventListener) mqHS.addEventListener("change", remeasure);
})();
