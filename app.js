/* =========================================================
   EFA Oretana · Comportamiento de la web
   Usado por: index.html y contacto.html
   Cada bloque comprueba que existan sus elementos, así el
   mismo archivo sirve para todas las páginas.
   ========================================================= */

(function () {
  'use strict';

  var $ = function (selector) { return document.querySelector(selector); };
  var $$ = function (selector) { return Array.prototype.slice.call(document.querySelectorAll(selector)); };

  document.documentElement.classList.remove('no-js');

  /* ---------- Botón de ayuda (aula de informática) ---------- */
  var boton = document.getElementById('boton-ayuda');
  var mensaje = document.getElementById('mensaje');
  if (boton && mensaje) {
    var consejos = [
      'Consejo: revisa primero los cables.',
      'Consejo: comprueba que el equipo y el monitor estén encendidos.',
      'Consejo: reinicia el ordenador antes de avisar de un fallo.',
      'Consejo: guarda tu trabajo con frecuencia.',
      'Consejo: si algo sigue sin funcionar, avisa al profesor.'
    ];
    var indice = 0;
    boton.addEventListener('click', function () {
      mensaje.textContent = consejos[indice];
      indice = (indice + 1) % consejos.length;
    });
  }

  /* ---------- Cabecera: sombra al hacer scroll ---------- */
  var head = $('header.site');
  if (head) {
    var onScroll = function () { head.classList.toggle('scrolled', window.scrollY > 20); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Botón volver arriba ---------- */
  var arriba = $('#toTop');
  if (arriba) {
    var mostrarArriba = function () { arriba.classList.toggle('show', window.scrollY > 600); };
    mostrarArriba();
    window.addEventListener('scroll', mostrarArriba, { passive: true });
    arriba.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  /* ---------- Imprimir la felicitación ---------- */
  var imprimir = $('#printBtn');
  if (imprimir) imprimir.addEventListener('click', function () { window.print(); });

  /* ---------- Menú móvil ---------- */
  var nav = $('#nav'), burger = $('#burger');
  if (nav && burger) {
    burger.addEventListener('click', function () {
      var abierto = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', abierto);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
    });
  }

  /* ---------- Índice: marca la sección visible ---------- */
  var enlaces = $$('nav a[href^="#"]');
  if (enlaces.length && 'IntersectionObserver' in window) {
    var espia = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          enlaces.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { espia.observe(s); });
  }

  /* ---------- Año del pie y de la portada ---------- */
  var year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
  var yr = $('#yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Cuenta atrás hasta Navidad ---------- */
  var cuenta = $('#count');
  if (cuenta) {
    var dos = function (n) { return String(n).padStart(2, '0'); };
    var pintar = function () {
      var ahora = new Date(), meta = new Date(ahora.getFullYear(), 11, 25);
      if (ahora.getMonth() === 11 && ahora.getDate() === 25) {
        cuenta.innerHTML = '<div class="today">¡Hoy es Navidad!</div>';
        return;
      }
      if (ahora > meta) meta = new Date(ahora.getFullYear() + 1, 11, 25);
      var d = meta - ahora;
      var partes = [
        [Math.floor(d / 864e5), 'Días'],
        [dos(Math.floor(d / 36e5) % 24), 'Horas'],
        [dos(Math.floor(d / 6e4) % 60), 'Min'],
        [dos(Math.floor(d / 1e3) % 60), 'Seg']
      ];
      cuenta.innerHTML = partes.map(function (p) { return '<div><b>' + p[0] + '</b><span>' + p[1] + '</span></div>'; }).join('');
    };
    pintar();
    setInterval(pintar, 1000);
  }

  /* ---------- Nieve (con interruptor) ---------- */
  var lienzo = $('#snow'), botonNieve = $('#snowBtn');
  if (lienzo && lienzo.getContext) {
    var ctx = lienzo.getContext('2d'), copos = [], ancho, alto, activa = false, frame;
    var sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var medir = function () { ancho = lienzo.width = window.innerWidth; alto = lienzo.height = window.innerHeight; };
    medir();
    window.addEventListener('resize', medir);

    for (var i = 0; i < (window.innerWidth < 600 ? 45 : 90); i++) {
      copos.push({ x: Math.random() * ancho, y: Math.random() * alto, r: Math.random() * 2.2 + .6, v: Math.random() * .8 + .35, o: Math.random() * 6.28 });
    }

    var dibujar = function () {
      ctx.clearRect(0, 0, ancho, alto);
      ctx.fillStyle = 'rgba(255,255,255,.8)';
      copos.forEach(function (f) {
        f.y += f.v; f.o += .01; f.x += Math.sin(f.o) * .35;
        if (f.y > alto + 5) { f.y = -5; f.x = Math.random() * ancho; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      });
      frame = requestAnimationFrame(dibujar);
    };

    var nieve = function (encender) {
      activa = encender;
      if (botonNieve) botonNieve.setAttribute('aria-pressed', encender);
      cancelAnimationFrame(frame);
      if (encender) { lienzo.style.display = 'block'; dibujar(); } else { lienzo.style.display = 'none'; }
    };

    if (botonNieve) botonNieve.addEventListener('click', function () { nieve(!activa); });
    nieve(!sinMovimiento);
  }

  /* ---------- Aparición suave al hacer scroll ---------- */
  var aparecer = $$('.reveal');
  if (aparecer.length) {
    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); obs.unobserve(e.target); } });
      }, { threshold: .12 });
      aparecer.forEach(function (el) { obs.observe(el); });
    } else {
      aparecer.forEach(function (el) { el.classList.add('on'); });
    }
  }

  /* ---------- Compartir ---------- */
  var botonCompartir = $('#shareBtn'), botonCopiar = $('#copyBtn'), botonWa = $('#waBtn'), aviso = $('#toast');
  if (botonCompartir && botonCopiar && botonWa) {
    var url = location.href.split('#')[0];
    var texto = 'Feliz Navidad de parte de EFA Oretana';
    var decir = function (m) { if (!aviso) return; aviso.textContent = m; setTimeout(function () { aviso.textContent = ''; }, 3000); };
    var copiar = function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(
          function () { decir('Enlace copiado'); },
          function () { decir('No se pudo copiar el enlace'); }
        );
      } else {
        decir('Copia el enlace desde la barra del navegador');
      }
    };
    botonWa.href = 'https://wa.me/?text=' + encodeURIComponent(texto + ' ' + url);
    botonCopiar.addEventListener('click', copiar);
    botonCompartir.addEventListener('click', function () {
      if (navigator.share) { navigator.share({ title: document.title, text: texto, url: url }).catch(function () {}); }
      else { copiar(); }
    });
  }
})();
