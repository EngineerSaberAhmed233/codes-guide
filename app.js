(function () {
  var D = window.DATA;
  var VIEWS = [
    { id: 'ecp', label: 'المصري' },
    { id: 'us', label: 'الأمريكي' },
    { id: 'gulf', label: 'الخليجي' },
    { id: 'compare', label: 'المقارنة' },
    { id: 'similar', label: 'المتشابه' }
  ];
  var CONF = { p: 'مبدأ عام', v: 'قيمة استرشادية', c: 'محتاج تأكيد' };
  var state = { view: 'ecp', ch: 'conc', q: '', speaking: null };

  var $tabs = document.getElementById('tabs');
  var $main = document.getElementById('main');

  document.getElementById('appTitle').textContent = D.app.title;
  document.getElementById('appSub').textContent = D.app.subtitle;
  document.getElementById('footNote').textContent =
    D.app.version + ' — ' + D.app.disclaimer + ' — إعداد: ' + D.app.owner;

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function codeById(id) {
    for (var i = 0; i < D.codes.length; i++) if (D.codes[i].id === id) return D.codes[i];
    return null;
  }
  function setAccent(color) {
    document.documentElement.style.setProperty('--acc', color);
    var soft = { '#0f5c4d': '#e8f1ee', '#1f3a93': '#e9edf8', '#8a4b08': '#f7eee4' }[color] || '#e8f1ee';
    document.documentElement.style.setProperty('--acc-soft', soft);
  }

  function renderTabs() {
    $tabs.innerHTML = VIEWS.map(function (v) {
      return '<button class="tab" type="button" role="tab" data-view="' + v.id + '" aria-selected="' +
        (state.view === v.id) + '">' + v.label + '</button>';
    }).join('');
  }

  function itemHTML(it, n) {
    var svg = D.svg[it.svg] || '';
    return '<article class="item">' +
      '<div class="item-top"><span class="num">' + n + '</span><h3>' + esc(it.t) + '</h3>' +
      '<span class="badge ' + it.conf + '">' + CONF[it.conf] + '</span></div>' +
      '<p class="en">' + esc(it.en) + '</p>' +
      '<p class="ar">' + esc(it.ar) + '</p>' +
      '<figure>' + svg + '<figcaption>' + esc(it.te) + '</figcaption></figure>' +
      '<div class="row"><button class="btn" type="button" data-speak="' + it.id + '">🔊 اسمع البند (إنجليزي ثم عربي)</button>' +
      '<button class="btn ghost" type="button" data-speak-ar="' + it.id + '">عربي بس</button></div>' +
      '<div class="tip"><b>على الأرض</b>' + esc(it.tips.join(' ')) + '</div>' +
      '<div class="src">◈ <span><b>المصدر:</b> ' + esc(it.src) + '</span></div>' +
      '</article>';
  }

  function codeView(codeId) {
    var c = codeById(codeId);
    setAccent(c.color);
    var items = D.items.filter(function (i) { return i.code === codeId; });
    var q = state.q.trim();
    if (q) {
      items = items.filter(function (i) {
        return (i.t + ' ' + i.te + ' ' + i.en + ' ' + i.ar + ' ' + i.src).indexOf(q) !== -1;
      });
    } else {
      items = items.filter(function (i) { return i.ch === state.ch; });
    }
    var head = '<section class="card codeHead"><h2>' + esc(c.full) + '</h2>' +
      '<p class="full">المراجع الرسمية اللي التطبيق بيبني عليها — راجع الإصدار المعتمد في مشروعك</p>' +
      '<ul class="refs">' + c.refs.map(function (r) {
        return '<li><b>' + esc(r.code) + '</b><span>' + esc(r.title) + ' — ' + esc(r.note) + '</span></li>';
      }).join('') + '</ul></section>';

    var chips = '<div class="chips">' + D.chapters.map(function (ch) {
      return '<button type="button" class="chip ' + (ch.ready ? '' : 'soon') + (ch.id === state.ch && !q ? ' on' : '') + '" data-ch="' + ch.id + '"' + (ch.ready ? '' : ' disabled') + '>' + ch.icon + ' ' + esc(ch.ar) + '</button>';
    }).join('') + '</div>';

    var cur = D.chapters.filter(function (x) { return x.id === state.ch; })[0] || D.chapters[0];

    var body = items.length
      ? items.map(function (it, k) { return itemHTML(it, k + 1); }).join('')
      : '<p class="empty">مفيش نتايج للبحث ده. جرّب كلمة تانية.</p>';

    $main.innerHTML = head + chips +
      '<input class="search" id="search" type="search" placeholder="ابحث في بنود ' + esc(c.name) + '…" value="' + esc(state.q) + '">' +
      '<div class="note-top">' + (q ? 'نتايج البحث في كل محاور ' + esc(c.name) + ' (' + items.length + ' بند)' : 'المحور المفتوح: <b>' + esc(cur.ar) + '</b> — ' + items.length + ' بند في ' + esc(c.name) + '. باقي المحاور موجودة في الشريط فوق.') + '</div>' +
      body;
    var s = document.getElementById('search');
    s.addEventListener('input', function () {
      state.q = s.value;
      var pos = s.selectionStart;
      codeView(codeId);
      var s2 = document.getElementById('search');
      if (s2) { s2.focus(); try { s2.setSelectionRange(pos, pos); } catch (e) {} }
    });
  }

  function compareView() {
    setAccent('#16202a');
    $main.innerHTML = '<div class="note-top">مقارنة على مستوى البند، مش على مستوى الرقم. أي رقم هنا قيمة استرشادية — الكود الأصلي هو الحكم.</div>' +
      D.compare.map(function (r, i) {
        return '<section class="cmp"><h3>' + (i + 1) + '. ' + esc(r.topic) + '</h3><dl>' +
          '<div class="box ecp"><div class="k">المصري ECP</div><div class="v">' + esc(r.ecp) + '</div></div>' +
          '<div class="box us"><div class="k">الأمريكي ACI / ASCE</div><div class="v">' + esc(r.us) + '</div></div>' +
          '<div class="box gulf"><div class="k">الخليجي SBC / UAE</div><div class="v">' + esc(r.gulf) + '</div></div>' +
          '<div class="note full"><b>الخلاصة:</b> ' + esc(r.note) + '</div>' +
          '</dl></section>';
      }).join('');
  }

  function similarView() {
    setAccent('#16202a');
    $main.innerHTML = '<div class="note-top">اللي بيتفق عليه التلاتة. لو فهمت دي، تقدر تقرأ أي كود فيهم.</div>' +
      '<div class="grid2">' + D.similar.map(function (s) {
        return '<section class="sim"><h3><i></i>' + esc(s.t) + '</h3><p>' + esc(s.body) + '</p></section>';
      }).join('') + '</div>';
  }

  function render() {
    renderTabs();
    if (state.view === 'compare') compareView();
    else if (state.view === 'similar') similarView();
    else codeView(state.view);
  }

  /* audio: English then Arabic, using the device voices (works offline) */
  function speak(text, lang) {
    return new Promise(function (resolve) {
      if (!('speechSynthesis' in window)) { resolve(); return; }
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = lang.indexOf('ar') === 0 ? 0.92 : 0.95;
      var vs = window.speechSynthesis.getVoices() || [];
      for (var i = 0; i < vs.length; i++) {
        if (vs[i].lang && vs[i].lang.toLowerCase().indexOf(lang.slice(0, 2)) === 0) { u.voice = vs[i]; break; }
      }
      u.onend = resolve;
      u.onerror = resolve;
      window.speechSynthesis.speak(u);
    });
  }

  function readItem(id, arabicOnly, btn) {
    var it = null;
    for (var i = 0; i < D.items.length; i++) if (D.items[i].id === id) it = D.items[i];
    if (!it) return;
    if (!('speechSynthesis' in window)) {
      btn.textContent = 'الصوت مش متاح على الجهاز ده';
      return;
    }
    if (state.speaking === id) {
      window.speechSynthesis.cancel();
      state.speaking = null;
      btn.textContent = arabicOnly ? 'عربي بس' : '🔊 اسمع البند (إنجليزي ثم عربي)';
      return;
    }
    window.speechSynthesis.cancel();
    state.speaking = id;
    var old = btn.textContent;
    btn.textContent = '⏹ إيقاف';
    var chain = arabicOnly ? speak(it.ar, 'ar-EG') : speak(it.en, 'en-US').then(function () { return speak(it.ar, 'ar-EG'); });
    chain.then(function () {
      if (state.speaking === id) { state.speaking = null; btn.textContent = old; }
    });
  }

  $tabs.addEventListener('click', function (e) {
    var b = e.target.closest('[data-view]');
    if (!b) return;
    state.view = b.getAttribute('data-view');
    state.q = '';
    if (location.hash.slice(1) !== state.view) location.hash = state.view;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  $main.addEventListener('click', function (e) {
    var ch = e.target.closest('[data-ch]');
    if (ch) { state.ch = ch.getAttribute('data-ch'); state.q = ''; codeView(state.view); return; }
    var a = e.target.closest('[data-speak]');
    if (a) { readItem(a.getAttribute('data-speak'), false, a); return; }
    var b = e.target.closest('[data-speak-ar]');
    if (b) { readItem(b.getAttribute('data-speak-ar'), true, b); }
  });

  window.addEventListener('hashchange', function () {
    var v = location.hash.slice(1);
    if (v && v !== state.view) { state.view = v; state.q = ''; render(); }
  });

  var init = location.hash.slice(1);
  if (init && VIEWS.some(function (v) { return v.id === init; })) state.view = init;
  render();

  /* install prompt */
  var deferred = null;
  var $install = document.getElementById('installBtn');
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferred = e; $install.hidden = false;
  });
  $install.addEventListener('click', function () {
    if (!deferred) return;
    deferred.prompt(); deferred = null; $install.hidden = true;
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
