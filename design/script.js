(function () {
  var hdr = document.querySelector('.hdr');
  var burger = document.querySelector('.burger');
  var fab = document.querySelector('.fab');
  var book = document.getElementById('booking');

  // тень у шапки и плавающая кнопка брони после первого экрана
  function onScroll() {
    var y = window.scrollY;
    if (hdr) hdr.classList.toggle('is-scrolled', y > 8);
    if (fab) fab.classList.toggle('is-on', y > window.innerHeight * 0.85);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // мобильное меню
  if (hdr && burger) {
    var menuEl = hdr.querySelector('.menu');
    function setMenu(open) {
      hdr.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (menuEl) menuEl.setAttribute('aria-hidden', open ? 'false' : 'true');
    }
    burger.addEventListener('click', function () { setMenu(!hdr.classList.contains('is-open')); });
    if (menuEl) {
      menuEl.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
      menuEl.addEventListener('click', function (e) { if (!e.target.closest('.menu__panel')) setMenu(false); });
    }
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  // фильтр спецпредложений
  var offerBtns = document.querySelectorAll('.offers__bar .tagbtn');
  offerBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      offerBtns.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
      var f = btn.dataset.filter;
      var offers = document.querySelectorAll('.offer');
      var any = Array.prototype.some.call(offers, function (o) { return o.dataset.cat === f; });
      // для категории без карточек (пока «Командировки») показываем все
      offers.forEach(function (o) {
        o.classList.toggle('is-hidden', f !== 'all' && any && o.dataset.cat !== f);
      });
    });
  });

  // каталог номеров: фильтры и сортировка
  var rcardsBox = document.querySelector('.rcards');
  if (rcardsBox) {
    var catBtns = document.querySelectorAll('.catbar__filters .tagbtn');
    var cards = Array.prototype.slice.call(rcardsBox.querySelectorAll('.rcard'));

    function applyFilter(f) {
      cards.forEach(function (c) {
        var tags = (c.dataset.tags || '').split(/\s+/);
        var match = f === 'all' || tags.indexOf(f) !== -1;
        c.classList.toggle('is-hidden', !match);
      });
    }

    catBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        catBtns.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
        applyFilter(btn.dataset.filter || 'all');
      });
    });

    var sortDrop = document.getElementById('rooms-sort');
    if (sortDrop) {
      var sBtn = sortDrop.querySelector('.sortdrop__btn');
      var sVal = sortDrop.querySelector('.sortdrop__val');
      var sOpts = sortDrop.querySelectorAll('.sortdrop__opt');
      function setSortOpen(open) {
        sortDrop.classList.toggle('is-open', open);
        sBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
      sBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        setSortOpen(!sortDrop.classList.contains('is-open'));
      });
      sOpts.forEach(function (opt) {
        opt.addEventListener('click', function () {
          sOpts.forEach(function (o) {
            var on = o === opt;
            o.classList.toggle('is-on', on);
            o.setAttribute('aria-selected', on ? 'true' : 'false');
          });
          if (sVal) sVal.textContent = opt.querySelector('span').textContent;
          var by = opt.dataset.sort;
          var sorted = cards.slice().sort(function (a, b) {
            if (by === 'area') return Number(b.dataset.area || 0) - Number(a.dataset.area || 0);
            if (by === 'guests') return Number(b.dataset.guests || 0) - Number(a.dataset.guests || 0);
            return Number(a.dataset.order || 0) - Number(b.dataset.order || 0);
          });
          sorted.forEach(function (c) { rcardsBox.appendChild(c); });
          setSortOpen(false);
        });
      });
      document.addEventListener('click', function (e) { if (!sortDrop.contains(e.target)) setSortOpen(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setSortOpen(false); });
    }
  }

  // стрелки у лент
  document.querySelectorAll('[data-scroll]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var track = document.getElementById(btn.dataset.scroll);
      if (!track) return;
      var card = track.firstElementChild;
      var step = card ? card.getBoundingClientRect().width + 20 : 380;
      track.scrollBy({ left: step * Number(btn.dataset.dir), behavior: 'smooth' });
    });
  });
})();

// слайдеры: плавная смена, точки, автопрокрутка, свайп
(function () {
  document.querySelectorAll('.slider').forEach(function (sl) {
    var slides = Array.prototype.slice.call(sl.querySelectorAll('.slide'));
    var dotsBox = sl.querySelector('.slider__dots');
    if (slides.length < 2) { if (dotsBox) dotsBox.remove(); return; }
    var i = 0, timer = null, delay = Number(sl.dataset.auto) || 0;
    var isEn = document.documentElement.lang === 'en';
    var dots = slides.map(function (_, k) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', (isEn ? 'Slide ' : 'Слайд ') + (k + 1));
      b.addEventListener('click', function () { go(k); restart(); });
      dotsBox.appendChild(b); return b;
    });
    function go(k) {
      i = (k + slides.length) % slides.length;
      slides.forEach(function (s, n) { s.classList.toggle('is-on', n === i); });
      dots.forEach(function (d, n) { d.classList.toggle('is-on', n === i); });
    }
    function restart() {
      if (!delay || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      clearInterval(timer); timer = setInterval(function () { go(i + 1); }, delay);
    }
    var x0 = null;
    sl.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    sl.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { go(i + (dx < 0 ? 1 : -1)); restart(); }
    });
    var prevBtn = sl.querySelector('.rcard__nav--prev');
    var nextBtn = sl.querySelector('.rcard__nav--next');
    if (prevBtn) prevBtn.addEventListener('click', function (e) { e.preventDefault(); go(i - 1); restart(); });
    if (nextBtn) nextBtn.addEventListener('click', function (e) { e.preventDefault(); go(i + 1); restart(); });
    sl.addEventListener('mouseenter', function () { clearInterval(timer); });
    sl.addEventListener('mouseleave', restart);
    go(0); restart();
  });
})();

// плавное появление блоков при прокрутке
(function () {
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js-reveal');
  var sel = '.sec__head, .leaf, .room, .rcard, .stay__text, .family__card, .offers__bar, .offer, .tonus__text, .tonus__media, .taste__media, .taste__text, .dine__main, .dine__text, .event, .manager, .reel, .reviews__score, .rev, .rsum, .gr, .contacts__map, .contacts__info, .ask__box, .qa__box, .pane, .ramens__item, .rlayout, .rterm, .rocard, .rest-split__media, .rest-split__body, .rmenu__group, .rsched__box, .rest-book__info, .of-card, .of-step, .cnt-card, .cnt-partners, .cnt-score, .cnt-rev-slider, .cnt-req-box';
  var els = document.querySelectorAll(sel);
  els.forEach(function (el) {
    el.setAttribute('data-rv', '');
    var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.matches(sel); });
    var k = sibs.indexOf(el);
    if (k > 0) el.style.transitionDelay = Math.min(k, 5) * 0.09 + 's';
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach(function (el) { io.observe(el); });
})();

// панель «Номера»: превью меняется при наведении на категорию
(function () {
  var panel = document.querySelector('.drop__panel');
  if (!panel) return;
  var img = panel.querySelector('.drop__preview img');
  var capB = panel.querySelector('.drop__cap b');
  var capS = panel.querySelector('.drop__cap span');
  var links = panel.querySelectorAll('.drop__group a');
  var t;
  function show(a) {
    links.forEach(function (l) { l.classList.toggle('is-on', l === a); });
    capB.textContent = a.textContent; capS.textContent = a.dataset.cap;
    if (img.getAttribute('src') === a.dataset.img) return;
    clearTimeout(t); img.classList.add('is-fading');
    t = setTimeout(function () { img.src = a.dataset.img; img.classList.remove('is-fading'); }, 180);
  }
  links.forEach(function (a) { a.addEventListener('mouseenter', function () { show(a); }); a.addEventListener('focus', function () { show(a); }); });
  if (links[0]) links[0].classList.add('is-on');
})();

// выбор варианта первого экрана: ?hero=a|b|c|d
(function () {
  var v = (location.search.match(/hero=([abcd])/) || [])[1];
  if (v) document.documentElement.classList.add('hv-' + v);
})();

// цветовая версия первого экрана: ?theme=teal|ink — на тёмной шапке светлый логотип
(function () {
  var t = (location.search.match(/theme=(teal|ink)/) || [])[1];
  if (!t) return;
  document.documentElement.classList.add('th-' + t);
  var logo = document.querySelector('.hdr__logo img');
  if (logo) logo.src = logo.getAttribute('src').replace('_primary', '_porcelain');
})();

// сохраняем ?theme=... и ?hero=... при переключении RU / EN
(function () {
  if (!location.search) return;
  document.querySelectorAll('.hdr__lang a, .menu__lang a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href && href !== '#' && href.indexOf('?') === -1) a.setAttribute('href', href + location.search);
  });
})();

/* пометки на фото мероприятий — в одну строку, лишнее сворачиваем в «+N» */
(function () {
  function fit() {
    document.querySelectorAll('.event__img .specs').forEach(function (ul) {
      var old = ul.querySelector('.specs__more'); if (old) old.remove();
      var items = Array.prototype.slice.call(ul.children);
      items.forEach(function (li) { li.hidden = false; });
      if (!items.length) return;
      var top = items[0].offsetTop;
      var wraps = function () { return Array.prototype.some.call(ul.children, function (li) { return !li.hidden && li.offsetTop > top; }); };
      if (!wraps()) return;
      var more = document.createElement('li'); more.className = 'specs__more'; ul.appendChild(more);
      var hidden = [];
      for (var i = items.length - 1; i > 0 && wraps(); i--) {
        items[i].hidden = true; hidden.unshift(items[i].textContent);
        more.textContent = '+' + hidden.length;
      }
      more.title = hidden.join(', ');
    });
  }
  window.addEventListener('load', fit);
  window.addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();

/* отзывы: «Читать полностью» раскрывает текст на месте */
document.querySelectorAll('.gr__more').forEach(function (btn) {
  var isEn = document.documentElement.lang === 'en';
  btn.addEventListener('click', function () {
    var t = btn.previousElementSibling;
    var open = t.classList.toggle('is-open');
    btn.textContent = isEn ? (open ? 'Collapse' : 'Read more') : (open ? 'Свернуть' : 'Читать полностью');
  });
});

/* интерактивная карта (Leaflet + OpenStreetMap) без рекламы: своя метка ВЭЛТОН, сдвиг центра правее плашки */
(function () {
  var box = document.querySelector('.contacts__map'); if (!box) return;
  var holder = box.querySelector('#map-2gis'); if (!holder) return;
  var lon = parseFloat(box.dataset.lon), lat = parseFloat(box.dataset.lat);
  var isEn = document.documentElement.lang === 'en';
  box.addEventListener('pointerdown', function () { box.classList.add('is-active'); });
  box.addEventListener('mouseleave', function () { box.classList.remove('is-active'); });
  document.addEventListener('pointerdown', function (e) { if (!box.contains(e.target)) box.classList.remove('is-active'); });

  var css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css';
  document.head.appendChild(css);

  var s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js';
  s.onload = function () {
    if (!window.L) return;
    var map = L.map(holder, {
      center: [lat, lon],
      zoom: 16,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: false
    });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(map);
    L.control.zoom({ position: 'topright' }).addTo(map);

    var icon = L.divIcon({
      className: 'dg-ymark',
      html: '<div class="ymark"><span class="ymark__logo"><img src="../assets/icons/emblem-light.svg" alt=""></span><b>' + (isEn ? 'WELTON' : 'ВЭЛТОН') + '</b></div>',
      iconSize: [0, 0],
      iconAnchor: [0, 0]
    });
    L.marker([lat, lon], { icon: icon }).addTo(map);

    function shift() {
      map.invalidateSize();
      var w = window.innerWidth;
      var info = document.querySelector('.contacts__info');
      var dx = 0;
      if (w > 1080 && info) {
        dx = (info.getBoundingClientRect().right - box.getBoundingClientRect().left) / 2;
      }
      var pt = map.project([lat, lon], map.getZoom());
      map.setView(map.unproject([pt.x - dx, pt.y], map.getZoom()), map.getZoom(), { animate: false });
    }
    shift();
    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(shift, 250); });
  };
  document.head.appendChild(s);
})();

/* лайтбокс галереи карточки номера */
(function () {
  var lb = document.getElementById('room-lightbox');
  if (!lb) return;
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-lb-src]'));
  if (!items.length) return;
  var photos = items.map(function (el) {
    return { src: el.dataset.lbSrc, cap: el.dataset.lbCap || '' };
  });
  var img = lb.querySelector('.rlb__img');
  var cap = lb.querySelector('.rlb__cap');
  var count = lb.querySelector('.rlb__count');
  var idx = 0;

  function render(k) {
    idx = (k + photos.length) % photos.length;
    img.src = photos[idx].src;
    img.alt = photos[idx].cap;
    cap.textContent = photos[idx].cap;
    count.textContent = (idx + 1) + ' / ' + photos.length;
  }
  function open(k) {
    render(k);
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lb-open');
  }
  function close() {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lb-open');
  }

  document.querySelectorAll('[data-lb-open]').forEach(function (el) {
    el.addEventListener('click', function () {
      open(Number(el.dataset.lbOpen) || 0);
    });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(Number(el.dataset.lbOpen) || 0);
      }
    });
  });
  lb.querySelector('.rlb__close').addEventListener('click', close);
  lb.querySelector('.rlb__nav--prev').addEventListener('click', function () { render(idx - 1); });
  lb.querySelector('.rlb__nav--next').addEventListener('click', function () { render(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') render(idx - 1);
    if (e.key === 'ArrowRight') render(idx + 1);
  });
  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) render(idx + (dx < 0 ? 1 : -1));
  });
})();

/* ресторан «Берёзки»: фильтр разделов меню и отправка заявки на стол */
(function () {
  var tabs = document.querySelectorAll('.rest-tabs .tagbtn');
  if (tabs.length) {
    var groups = document.querySelectorAll('.rmenu__group');
    tabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        tabs.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
        var cat = btn.dataset.mcat || 'all';
        groups.forEach(function (g) {
          g.classList.toggle('is-hidden', cat !== 'all' && g.dataset.mcat !== cat);
        });
      });
    });
  }

  var forms = document.querySelectorAll('#table-booking-form, [data-booking-form]');
  forms.forEach(function (form) {
    var ok = form.querySelector('.rbook__ok');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (ok) ok.classList.add('is-on');
      form.reset();
    });
  });
})();

/* страница «Спецпредложения»: фильтр по категориям и подстановка промокода */
(function () {
  var bar = document.querySelector('.of-bar');
  if (!bar) return;
  var isEn = document.documentElement.lang === 'en';
  var btns = bar.querySelectorAll('.tagbtn');
  var mainGrid = document.querySelector('.of-grid--main');
  var mainCards = mainGrid ? Array.prototype.slice.call(mainGrid.querySelectorAll('.of-card')) : [];
  var sportSec = document.getElementById('sport');
  var sportCards = sportSec ? Array.prototype.slice.call(sportSec.querySelectorAll('.of-card')) : [];
  var countEl = bar.querySelector('.of-bar__count');

  function pluralRu(n) {
    var m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return n + ' предложение';
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return n + ' предложения';
    return n + ' предложений';
  }

  function applyOfferFilter(cat) {
    var mainShown = 0;
    mainCards.forEach(function (c) {
      var match = cat === 'all' || c.dataset.ofCat === cat;
      c.classList.toggle('is-hidden', !match);
      if (match) mainShown++;
    });
    if (mainGrid) mainGrid.classList.toggle('is-empty', mainShown === 0);

    var showSport = cat === 'all' || cat === 'sport';
    if (sportSec) sportSec.classList.toggle('is-hidden', !showSport);
    var total = mainShown + (showSport ? sportCards.length : 0);

    if (countEl) {
      countEl.textContent = isEn
        ? ('Showing ' + total + (total === 1 ? ' offer' : ' offers'))
        : ('Показано ' + pluralRu(total));
    }
  }

  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      btns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      applyOfferFilter(btn.dataset.ofFilter || 'all');
    });
  });

  // клик по промокоду или «Применить» -> копирование + подстановка в форму бронирования
  var promoInput = document.getElementById('booking-promo');
  function fillPromo(code, scrollToForm) {
    if (!code) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(function () {});
    }
    if (promoInput) {
      promoInput.value = code;
      var fld = promoInput.closest('.book__fld');
      if (fld) {
        fld.classList.add('is-flash');
        setTimeout(function () { fld.classList.remove('is-flash'); }, 1400);
      }
      if (scrollToForm) {
        var target = document.getElementById('booking');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(function () { promoInput.focus({ preventScroll: true }); }, 450);
      }
    }
  }

  document.querySelectorAll('.of-promo').forEach(function (btn) {
    var code = btn.dataset.promo;
    var label = btn.querySelector('span');
    btn.addEventListener('click', function () {
      fillPromo(code, false);
      btn.classList.add('is-copied');
      if (label) label.textContent = isEn ? 'Copied' : 'Скопировано';
      setTimeout(function () {
        btn.classList.remove('is-copied');
        if (label) label.textContent = code;
      }, 1600);
    });
  });

  document.querySelectorAll('[data-apply-promo]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      fillPromo(a.dataset.applyPromo, true);
    });
  });
})();

/* страница «Услуги отеля»: фильтр карточек и выбор услуги в форме запроса */
(function () {
  var bar = document.querySelector('.srv-bar');
  if (!bar) return;
  var btns = bar.querySelectorAll('.tagbtn');
  var cards = document.querySelectorAll('.srv-grid .of-card');

  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.dataset.srvFilter || 'all';
      btns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      cards.forEach(function (c) {
        var cats = (c.dataset.srvCat || '').split(/\s+/);
        var match = cat === 'all' || cats.indexOf(cat) !== -1;
        c.classList.toggle('is-hidden', !match);
      });
    });
  });

  var selectEl = document.getElementById('srv-request-select');
  document.querySelectorAll('[data-srv-select]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var val = link.dataset.srvSelect;
      var target = document.getElementById('request');
      if (selectEl && val) {
        selectEl.value = val;
      }
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();

/* страница «Контакты»: копирование телефонов/почты и реквизитов */
(function () {
  var isEn = document.documentElement.lang === 'en';

  document.querySelectorAll('.cnt-copy').forEach(function (btn) {
    var val = btn.dataset.copy;
    if (!val) return;
    var icoCopy = btn.innerHTML;
    var icoOk = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>';
    btn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).catch(function () {});
      }
      btn.classList.add('is-copied');
      btn.innerHTML = icoOk;
      setTimeout(function () {
        btn.classList.remove('is-copied');
        btn.innerHTML = icoCopy;
      }, 1500);
    });
  });

  var btn = document.querySelector('.cnt-req-copy');
  if (!btn) return;
  var defaultText = btn.textContent;
  btn.addEventListener('click', function () {
    var rows = document.querySelectorAll('.cnt-req-row');
    var lines = Array.prototype.map.call(rows, function (row) {
      var k = row.querySelector('span');
      var v = row.querySelector('b');
      return (k ? k.textContent.trim() : '') + ': ' + (v ? v.textContent.trim() : '');
    });
    var text = lines.join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () {});
    }
    btn.classList.add('is-copied');
    btn.textContent = isEn ? 'Copied' : 'Скопировано';
    setTimeout(function () {
      btn.classList.remove('is-copied');
      btn.textContent = defaultText;
    }, 1800);
  });

  // выбор темы обращения по клику на карточку слева от формы
  var topicSelect = document.querySelector('#contact-feedback-form select[name="topic"]');
  var msgField = document.querySelector('#contact-feedback-form textarea[name="message"]');
  var reasonBtns = document.querySelectorAll('.cnt-reason[data-topic]');
  if (topicSelect && reasonBtns.length) {
    reasonBtns.forEach(function (r) {
      r.addEventListener('click', function () {
        topicSelect.value = r.dataset.topic;
        reasonBtns.forEach(function (x) { x.classList.toggle('is-active', x === r); });
        if (msgField) msgField.focus();
      });
    });
    topicSelect.addEventListener('change', function () {
      reasonBtns.forEach(function (x) { x.classList.toggle('is-active', x.dataset.topic === topicSelect.value); });
    });
  }

  // счётчик слайдера отзывов на странице контактов
  var revTrack = document.getElementById('cnt-rev-track');
  var revCount = document.getElementById('cnt-rev-count');
  if (revTrack && revCount) {
    var revCards = revTrack.querySelectorAll('.cnt-quote');
    var total = revCards.length;
    var raf = null;
    function updateRevCount() {
      raf = null;
      if (!total) return;
      var maxScroll = revTrack.scrollWidth - revTrack.clientWidth;
      var idx = 1;
      if (maxScroll > 4) {
        if (revTrack.scrollLeft >= maxScroll - 8) {
          idx = total;
        } else {
          var step = revCards[0].getBoundingClientRect().width + 16;
          idx = Math.min(total, Math.max(1, Math.round(revTrack.scrollLeft / step) + 1));
        }
      }
      revCount.innerHTML = '<b>' + idx + '</b> / ' + total;
    }
    revTrack.addEventListener('scroll', function () {
      if (!raf) raf = requestAnimationFrame(updateRevCount);
    }, { passive: true });
    window.addEventListener('resize', updateRevCount);
    updateRevCount();
  }
})();

/* страница «Апартаменты»: подстановка срока и типа заявки из карточек и тарифов */
(function () {
  var form = document.getElementById('apartments-booking-form');
  if (!form) return;
  var termSel = form.querySelector('select[name="term"]');
  var forSel = form.querySelector('select[name="forWhom"]');
  var notesFld = form.querySelector('textarea[name="notes"]');
  document.querySelectorAll('[data-apt-term], [data-apt-for], [data-apt-room]').forEach(function (el) {
    el.addEventListener('click', function () {
      if (el.dataset.aptTerm && termSel) termSel.value = el.dataset.aptTerm;
      if (el.dataset.aptFor && forSel) forSel.value = el.dataset.aptFor;
      if (el.dataset.aptRoom && notesFld) {
        var prefix = document.documentElement.lang === 'en' ? 'Interested in: ' : 'Интересует категория: ';
        notesFld.value = prefix + el.dataset.aptRoom;
      }
    });
  });
})();

/* горизонтальный скролл таблицы рассадок на мобильном: градиент + тень у первой колонки */
(function () {
  document.querySelectorAll('.biz-table-shell').forEach(function (shell) {
    var wrap = shell.querySelector('.biz-table-wrap');
    if (!wrap) return;
    function sync() {
      var max = wrap.scrollWidth - wrap.clientWidth;
      shell.classList.toggle('is-scrolled', wrap.scrollLeft > 4);
      shell.classList.toggle('is-end', max <= 4 || wrap.scrollLeft >= max - 4);
    }
    wrap.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  });
})();

/* активный раздел в навигации FAQ */
(function () {
  var nav = document.querySelector('.faq-nav');
  if (!nav) return;
  var links = nav.querySelectorAll('a[href^="#"]');
  links.forEach(function (a) {
    a.addEventListener('click', function () {
      links.forEach(function (el) { el.classList.remove('is-active'); });
      a.classList.add('is-active');
    });
  });
})();

/* баннер согласия на cookies (RU/EN) */
(function () {
  var KEY = 'welton_cookie_consent';
  try {
    if (localStorage.getItem(KEY)) return;
  } catch (e) {}

  var isEn = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var bar = document.createElement('aside');
  bar.className = 'cookie-bar';
  bar.setAttribute('role', 'dialog');
  bar.setAttribute('aria-live', 'polite');
  bar.setAttribute('aria-label', isEn ? 'Cookie notice' : 'Уведомление о файлах cookie');

  bar.innerHTML = isEn
    ? '<p class="cookie-bar__text">We use cookies and Yandex Metrica to keep the site working smoothly and improve our service. Details in our <a href="privacy-en.html">Privacy Policy</a>.</p>' +
      '<div class="cookie-bar__acts">' +
        '<button type="button" class="cookie-bar__btn" data-cookie="all">Accept</button>' +
        '<button type="button" class="cookie-bar__btn cookie-bar__btn--ghost" data-cookie="essential">Essential only</button>' +
      '</div>'
    : '<p class="cookie-bar__text">Мы используем файлы cookie и Яндекс Метрику для корректной работы сайта и улучшения сервиса. Подробнее — в <a href="privacy.html">Политике конфиденциальности</a>.</p>' +
      '<div class="cookie-bar__acts">' +
        '<button type="button" class="cookie-bar__btn" data-cookie="all">Принять</button>' +
        '<button type="button" class="cookie-bar__btn cookie-bar__btn--ghost" data-cookie="essential">Только необходимые</button>' +
      '</div>';

  document.body.appendChild(bar);
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { bar.classList.add('is-on'); });
  });

  bar.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-cookie]');
    if (!btn) return;
    try { localStorage.setItem(KEY, btn.getAttribute('data-cookie')); } catch (err) {}
    bar.classList.remove('is-on');
    setTimeout(function () { bar.remove(); }, 300);
  });
})();

/* видео-ролики в блоке «Мы в соцсетях» (.reel[data-video]) */
(function () {
  var reels = document.querySelectorAll('.reel[data-video]');
  if (!reels.length) return;
  var isEn = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var active = null;

  function stop(card) {
    if (!card) return;
    var v = card.querySelector('.reel__video');
    var x = card.querySelector('.reel__close');
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); }
    if (x) x.remove();
    card.classList.remove('is-playing');
    if (active === card) active = null;
  }

  function play(card) {
    if (card.classList.contains('is-playing')) return;
    if (active && active !== card) stop(active);
    var src = card.getAttribute('data-video');
    if (!src) return;
    var v = document.createElement('video');
    v.className = 'reel__video';
    v.src = src;
    v.controls = true;
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.autoplay = true;
    v.addEventListener('ended', function () { stop(card); });

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'reel__close';
    close.setAttribute('aria-label', isEn ? 'Close video' : 'Закрыть видео');
    close.textContent = '×';
    close.addEventListener('click', function (e) {
      e.stopPropagation();
      stop(card);
    });

    card.appendChild(v);
    card.appendChild(close);
    card.classList.add('is-playing');
    active = card;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }

  reels.forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (card.classList.contains('is-playing')) return;
      e.preventDefault();
      play(card);
    });
    card.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && !card.classList.contains('is-playing')) {
        e.preventDefault();
        play(card);
      } else if (e.key === 'Escape' && card.classList.contains('is-playing')) {
        stop(card);
      }
    });
  });
})();

/* ================================================================
   ПОДКЛЮЧЕНИЕ НАШЕЙ ПОЛОСЫ ПОИСКА К ЖИВОМУ TRAVELLINE (booking.html)
   ================================================================ */
(function () {
  var isEn = document.documentElement.lang === 'en';
  var bookingPage = isEn ? 'booking-en.html' : 'booking.html';

  function fmtDate(d) {
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  var today = new Date();
  var todayStr = fmtDate(today);

  var forms = document.querySelectorAll('form.book, form.rbook__form');
  forms.forEach(function (form) {
    var inputs = form.querySelectorAll('input');
    if (inputs.length < 4) return;
    var inDate = inputs[0];
    var outDate = inputs[1];
    var guestsEl = inputs[2];
    var promoEl = inputs[3];

    // Превращаем поля «Заезд» и «Выезд» в удобный выбор даты при фокусе
    [inDate, outDate].forEach(function (inp) {
      inp.addEventListener('focus', function () {
        inp.type = 'date';
        inp.min = todayStr;
        if (inp === outDate && inDate.value) {
          var next = new Date(inDate.value);
          if (!isNaN(next.getTime())) {
            next.setDate(next.getDate() + 1);
            inp.min = fmtDate(next);
          }
        }
        if (inp.showPicker) {
          try { inp.showPicker(); } catch (err) {}
        }
      });
      inp.addEventListener('blur', function () {
        if (!inp.value) inp.type = 'text';
      });
    });

    inDate.addEventListener('change', function () {
      if (!inDate.value) return;
      var d1 = new Date(inDate.value);
      if (isNaN(d1.getTime())) return;
      var minOut = new Date(d1);
      minOut.setDate(minOut.getDate() + 1);
      outDate.min = fmtDate(minOut);
      if (!outDate.value || new Date(outDate.value) <= d1) {
        outDate.type = 'date';
        outDate.value = fmtDate(minOut);
      }
    });

    form.removeAttribute('onsubmit');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var params = new URLSearchParams();
      if (inDate.value) {
        params.set('date', inDate.value);
        if (outDate.value) {
          var d1 = new Date(inDate.value);
          var d2 = new Date(outDate.value);
          var nights = Math.round((d2 - d1) / 86400000);
          if (nights > 0 && nights < 365) params.set('nights', String(nights));
        }
      }
      var gVal = (guestsEl.value || '').trim();
      var m = gVal.match(/\d+/);
      if (m) params.set('adults', m[0]);
      var promo = (promoEl.value || '').trim();
      if (promo) params.set('promo-code-plain', promo);

      var qs = params.toString();
      window.location.href = bookingPage + (qs ? '?' + qs : '');
    });
  });

  // Скрываем заглушку загрузки на странице booking.html, когда TravelLine вставит виджет
  var tlContainer = document.getElementById('tl-booking-form');
  var tlLoader = document.getElementById('tl-loader');
  if (tlContainer && tlLoader) {
    var fallbackLink = tlLoader.querySelector('a[href*="weltonhotel.ru/booking"]');
    if (fallbackLink && window.location.search) {
      fallbackLink.href = 'https://weltonhotel.ru/booking' + window.location.search;
    }
    var hideIfMounted = function () {
      if (tlContainer.children.length > 0 || tlContainer.querySelector('iframe, x-tl-booking-form, .tl-iframe')) {
        tlLoader.classList.add('is-hidden');
        return true;
      }
      return false;
    };
    if (!hideIfMounted() && 'MutationObserver' in window) {
      var obs = new MutationObserver(function () {
        if (hideIfMounted()) obs.disconnect();
      });
      obs.observe(tlContainer, { childList: true, subtree: true });
    }
  }
})();
