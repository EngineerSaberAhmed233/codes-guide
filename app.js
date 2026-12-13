(function () {
  var D = window.DATA;
  var CONF = { p: 'مبدأ عام', v: 'قيمة استرشادية', c: 'محتاج تأكيد' };
  var VIEWS = [
    { id: 'ecp', label: 'المصري' }, { id: 'us', label: 'الأمريكي' }, { id: 'gulf', label: 'الخليجي' },
    { id: 'compare', label: 'المقارنة' }, { id: 'similar', label: 'المتشابه' },
    { id: 'favs', label: '★ المفضلة' }, { id: 'calc', label: 'حاسبات' }
  ];
  var LS = { fav: 'cg.fav.v1', read: 'cg.read.v1', last: 'cg.last.v1' };
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var state = { view: 'ecp', ch: 'conc', q: '', open: {}, speaking: null };
  var favs = load(LS.fav, []);
  var readIds = load(LS.read, []);
  var last = load(LS.last, null);

  var $tabs = document.getElementById('tabs');
  var $main = document.getElementById('main');
  var $g = document.getElementById('gsearch');

  document.getElementById('appTitle').textContent = D.app.title;
  document.getElementById('appSub').textContent = D.app.subtitle;
  document.getElementById('footNote').textContent = D.app.version + ' — ' + D.app.disclaimer + ' — إعداد: ' + D.app.owner;

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function codeById(id) { for (var i = 0; i < D.codes.length; i++) if (D.codes[i].id === id) return D.codes[i]; return null; }
  function itemById(id) { for (var i = 0; i < D.items.length; i++) if (D.items[i].id === id) return D.items[i]; return null; }
  function setAccent(color) {
    document.documentElement.style.setProperty('--acc', color);
    var soft = { '#0f5c4d': '#e8f1ee', '#1f3a93': '#e9edf8', '#8a4b08': '#f7eee4' }[color] || '#e8f1ee';
    document.documentElement.style.setProperty('--acc-soft', soft);
  }
  function chById(id) { for (var i = 0; i < D.chapters.length; i++) if (D.chapters[i].id === id) return D.chapters[i]; return null; }
  function markRead(id) { if (readIds.indexOf(id) === -1) { readIds.push(id); save(LS.read, readIds); } }
  function toggleFav(id) {
    var i = favs.indexOf(id);
    if (i === -1) favs.push(id); else favs.splice(i, 1);
    save(LS.fav, favs);
    return favs.indexOf(id) !== -1;
  }
  function remember(view, ch, itemId) { last = { view: view, ch: ch, item: itemId || null, at: Date.now() }; save(LS.last, last); }

  var BANNER_TXT = "ده دليل تعليمي للمراجعة والفهم — مش بديل عن الكود الأصلي، ومينفعش يُستخدم للتصميم أو لإثبات مطابقة أي مشروع. القيم اتقرت من بنود محددة في الكود، مش مراجعة شاملة.";
  function bannerHTML() {
    return '<div class="cg-banner cg-banner-in" role="note"><span class="cg-banner-i" aria-hidden="true">!</span><p>' + esc(BANNER_TXT) + '</p></div>';
  }

  function renderTabs() {
    $tabs.innerHTML = VIEWS.map(function (v) {
      var extra = '';
      if (v.id === 'favs' && favs.length) extra = ' <b class="cnt">' + favs.length + '</b>';
      return '<button class="tab" type="button" role="tab" data-view="' + v.id + '" aria-selected="' + (state.view === v.id) + '">' + v.label + extra + '</button>';
    }).join('');
  }

  /* ---------- guidance ---------- */
  var GUIDE = {
    conc: { start: ['ابدأ ببند «الغطاء الخرساني» و«رتبة الخرسانة» — دول اللي بيتحكموا في كل تفصيلة بعدهم.', 'بعدهم اقرأ «التركيبات» و«القص»، وبعدين «التثبيت والتراكب».'],
      key: 'الغطاء والرتبة مرتبطين في الكود المصري: مش مسموح تقلل الرتبة وتزوّد الغطاء لوحدها.',
      mistakes: ['هبوط 180 مم في قاعدة عادية = مياه زيادة.', 'كانة 90 درجة في عنصر مقاوم للزلازل.', 'فك شدة قبل المقاومة المطلوبة.'] },
    soil: { start: ['ابدأ بتقرير التربة: نوع التربة وعمق التأسيس والجهد المسموح.', 'بعدها اختيار نوع الأساس: سطحى ولا عميق، والقرار من الأرقام مش من العادة.'],
      key: 'التربة الانتفاخية والانهيارية بتبان في التقرير قبل التصميم؛ إهمالها بيظهر بعد سنة من التنفيذ.',
      mistakes: ['أساس على تربة مقلوبة (ردم) من غير معالجة.', 'إهمال ضغط المياه الجوفية في التصميم.', 'تجاهل الهبوط المختلف بين الأعمدة.'] },
    steel: { start: ['ابدأ بالمقطع والدرجة، وبعدها الأطوال الفعالة والبكling.', 'بعدها الوصلات: لحام ولا براغي، ودرجة البراغي.'],
      key: 'في القطاعات النحيفة، البكling بيحكم قبل الخضوع. الطول الفعال مش الطول الهندسي.',
      mistakes: ['إهمال البكling في أعضاء الضغط.', 'لحام من غير إجراء مؤهل.', 'إهمال الحماية من الحريق للقطاع.'] },
    mep: { start: ['ابدأ بالأحمال: كهرباء، مياه، صرف، تكييف.', 'بعدها المسارات: ممرات الخدمة والاختراقات في الخرسانة.'],
      key: 'أي فتحة في كمرة أو بلاطة محتاجة موافقة إنشائية قبل التنفيذ، مش بعد.',
      mistakes: ['فتحة صرف كبيرة في كمرة من غير تدعيم.', 'تمديد كهرباء في ماسورة مياه.', 'إهمال مناسيب الميول في الصرف.'] },
    fire: { start: ['ابدأ بمقاومة الحريق المطلوبة للعنصر ومسافات الهروب.', 'بعدها أنظمة الإنذار والإطفاء والتهوية.'],
      key: 'مقاومة الحريق بتتقاس بالزمن (ساعة، ساعتين) وبتفرق في الغطاء وسماكة العنصر.',
      mistakes: ['غطاء أقل من المطلوب لمقاومة الحريق.', 'مسافة هروب واحدة لمبنى كبير.', 'إهمال مانع الحريق في مجاري التكييف.'] }
  };

  function guideHTML(chId) {
    var g = GUIDE[chId]; if (!g) return '';
    return '<details class="guide"><summary>ابدأ من هنا — إزاي تقرا المحور ده</summary>' +
      '<div class="guide-in"><ol>' + g.start.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      '<p class="key"><b>أهم حاجة:</b> ' + esc(g.key) + '</p>' +
      '<p class="mist"><b>أخطاء شائعة:</b> ' + esc(g.mistakes.join(' · ')) + '</p></div></details>';
  }

  /* ---------- item ---------- */
  function itemHTML(it, n) {
    var svg = D.svg[it.svg] || '';
    var open = !!state.open[it.id];
    var fav = favs.indexOf(it.id) !== -1;
    return '<article class="item' + (open ? ' open' : '') + '" id="it-' + it.id + '" style="animation-delay:' + Math.min(n * 30, 240) + 'ms">' +
      '<div class="item-top">' +
      '<button class="head" type="button" data-toggle="' + it.id + '" aria-expanded="' + open + '">' +
      '<span class="num">' + n + '</span><h3>' + esc(it.t) + '</h3>' +
      '<span class="caret" aria-hidden="true">' + (open ? '−' : '+') + '</span></button>' +
      '<button class="star' + (fav ? ' on' : '') + '" type="button" data-fav="' + it.id + '" aria-label="مفضلة">' + (fav ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="item-body">' +
      '<div class="tags"><span class="badge ' + it.conf + '">' + CONF[it.conf] + '</span>' +
      '<span class="tag-ch">' + esc((chById(it.ch) || {}).ar || '') + '</span>' +
      '<span class="tag-code">' + esc((codeById(it.code) || {}).short || '') + '</span></div>' +
      '<p class="en">' + esc(it.en) + '</p>' +
      '<p class="ar">' + esc(it.ar) + '</p>' +
      '<figure>' + svg + '<figcaption>' + esc(it.te) + '</figcaption></figure>' +
      '<div class="row"><button class="btn" type="button" data-speak="' + it.id + '">🔊 اسمع (إنجليزي ثم عربي)</button>' +
      '<button class="btn ghost" type="button" data-speak-ar="' + it.id + '">عربي بس</button></div>' +
      '<div class="tip"><b>على الأرض</b>' + esc(it.tips.join(' ')) + '</div>' +
      '<div class="src">◈ <span><b>المصدر:</b> ' + esc(it.src) + '</span></div>' +
      '</div></article>';
  }

  function chapterProgress(codeId, chId) {
    var its = D.items.filter(function (i) { return i.code === codeId && i.ch === chId; });
    var done = its.filter(function (i) { return readIds.indexOf(i.id) !== -1; }).length;
    return { done: done, total: its.length, pct: its.length ? Math.round(done * 100 / its.length) : 0 };
  }

  function refreshChipProgress() {
    var chips = $main.querySelectorAll('[data-ch]');
    for (var i = 0; i < chips.length; i++) {
      var cid = chips[i].getAttribute('data-ch');
      var p = chapterProgress(state.view, cid);
      var bar = chips[i].querySelector('.pbar i'), num = chips[i].querySelector('.pnum');
      if (bar) bar.style.width = p.pct + '%';
      if (num) num.textContent = p.done + '/' + p.total;
    }
  }

  function codeView(codeId) {
    var c = codeById(codeId); setAccent(c.color);
    var q = state.q.trim();
    var items = D.items.filter(function (i) { return i.code === codeId; });
    if (q) {
      items = items.filter(function (i) { return (i.t + ' ' + i.te + ' ' + i.en + ' ' + i.ar + ' ' + i.src + ' ' + i.tips.join(' ')).toLowerCase().indexOf(q.toLowerCase()) !== -1; });
    } else {
      items = items.filter(function (i) { return i.ch === state.ch; });
    }
    var head = '<section class="card codeHead"><h2>' + esc(c.full) + '</h2>' +
      '<p class="full">المراجع الرسمية اللي التطبيق بيبني عليها — راجع الإصدار المعتمد في مشروعك</p>' +
      '<ul class="refs">' + c.refs.map(function (r) {
        return '<li><b>' + esc(r.code) + '</b><span>' + esc(r.title) + ' — ' + esc(r.note) + '</span></li>';
      }).join('') + '</ul></section>';

    var chips = '<div class="chips">' + D.chapters.map(function (ch) {
      var p = chapterProgress(codeId, ch.id);
      return '<button type="button" class="chip ' + (ch.ready ? '' : 'soon') + (ch.id === state.ch && !q ? ' on' : '') + '" data-ch="' + ch.id + '"' + (ch.ready ? '' : ' disabled') + '>' +
        '<span>' + ch.icon + ' ' + esc(ch.ar) + '</span>' +
        '<span class="pbar"><i style="width:' + p.pct + '%"></i></span>' +
        '<span class="pnum">' + p.done + '/' + p.total + '</span></button>';
    }).join('') + '</div>';

    var cur = chById(state.ch) || D.chapters[0];
    var resume = '';
    if (last && last.item && !q) {
      var li = itemById(last.item);
      if (li && li.code === codeId) {
        resume = '<button class="resume" type="button" data-jump="' + li.id + '">↩ آخر ما فتحت: <b>' + esc(li.t) + '</b></button>';
      }
    }
    var body = items.length
      ? '<div class="tools-row"><button class="mini" type="button" data-expand="1">توسيع الكل</button><button class="mini" type="button" data-expand="0">طي الكل</button></div>' +
        items.map(function (it, k) { return itemHTML(it, k + 1); }).join('')
      : '<p class="empty">مفيش نتايج. جرّب كلمة تانية أو امسح البحث.</p>';

    $main.innerHTML = bannerHTML() + head + resume + chips + guideHTML(state.ch) +
      '<div class="note-top">' + (q ? 'نتايج البحث في كل محاور ' + esc(c.name) + ' (' + items.length + ' بند)' :
        'المحور المفتوح: <b>' + esc(cur.ar) + '</b> — ' + items.length + ' بند. دوس على عنوان البند يفتح التفاصيل والرسم والصوت.') + '</div>' + body;
  }

  function searchAll(q) {
    var s = q.trim().toLowerCase();
    if (!s) return [];
    return D.items.filter(function (i) {
      return (i.t + ' ' + i.te + ' ' + i.en + ' ' + i.ar + ' ' + i.src + ' ' + i.tips.join(' ')).toLowerCase().indexOf(s) !== -1;
    });
  }

  function searchView() {
    setAccent('#16202a');
    var res = searchAll(state.q);
    var html = '<div class="note-top">بحث في التلات أكواد وكل المحاور — <b>' + res.length + '</b> نتيجة عن «' + esc(state.q) + '»</div>';
    if (!res.length) html += '<p class="empty">مفيش نتايج. جرّب كلمة أبسط: «غطاء»، «قص»، «تربة»، «حريق».</p>';
    else {
      var byCode = {};
      res.forEach(function (i) { (byCode[i.code] = byCode[i.code] || []).push(i); });
      Object.keys(byCode).forEach(function (cid) {
        var c = codeById(cid);
        html += '<section class="card resgrp"><h3>' + esc(c.full) + ' <span class="cnt">' + byCode[cid].length + '</span></h3>' +
          byCode[cid].map(function (it) {
            return '<button class="resitem" type="button" data-open="' + it.id + '"><b>' + esc(it.t) + '</b><span>' + esc(it.ar.slice(0, 90)) + '…</span></button>';
          }).join('') + '</section>';
      });
    }
    $main.innerHTML = html;
  }

  function openItem(id) {
    var it = itemById(id); if (!it) return;
    state.view = it.code; state.ch = it.ch; state.q = '';
    if ($g) $g.value = '';
    state.open[id] = true; markRead(id); remember(it.code, it.ch, id);
    location.hash = it.code;
    render();
    var el = document.getElementById('it-' + id);
    if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }

  function compareView() {
    setAccent('#16202a');
    $main.innerHTML = bannerHTML() + '<div class="note-top">مقارنة على مستوى البند، مش على مستوى الرقم. أي رقم هنا قيمة استرشادية — الكود الأصلي هو الحكم.</div>' +
      D.compare.map(function (r, i) {
        return '<section class="cmp"><h3>' + (i + 1) + '. ' + esc(r.topic) + '</h3><dl>' +
          '<div class="box ecp"><div class="k">المصري ECP</div><div class="v">' + esc(r.ecp) + '</div></div>' +
          '<div class="box us"><div class="k">الأمريكي ACI / ASCE</div><div class="v">' + esc(r.us) + '</div></div>' +
          '<div class="box gulf"><div class="k">الخليجي SBC / UAE</div><div class="v">' + esc(r.gulf) + '</div></div>' +
          '<div class="note full"><b>الخلاصة:</b> ' + esc(r.note) + '</div></dl></section>';
      }).join('');
  }

  function similarView() {
    setAccent('#16202a');
    $main.innerHTML = bannerHTML() + '<div class="note-top">اللي بيتفق عليه التلاتة. لو فهمت دي، تقدر تقرا أي كود فيهم.</div>' +
      '<div class="grid2">' + D.similar.map(function (s) {
        return '<section class="sim"><h3><i></i>' + esc(s.t) + '</h3><p>' + esc(s.body) + '</p></section>';
      }).join('') + '</div>';
  }

  function favView() {
    setAccent('#8a4b08');
    if (!favs.length) {
      $main.innerHTML = bannerHTML() + '<div class="note-top">مفيش مفضلة لسه. دوس ☆ جنب أي بند يتحفظ هنا، ويفضل محفوظ على جهازك.</div>';
      return;
    }
    $main.innerHTML = bannerHTML() + '<div class="note-top">المفضلة عندك: <b>' + favs.length + '</b> بند. محفوظة على الجهاز وبتشتغل أوفلاين.</div>' +
      favs.map(function (id) { var it = itemById(id); return it ? itemHTML(it, favs.indexOf(id) + 1) : ''; }).join('');
  }

  function calcView() {
    setAccent('#1f3a93');
    $main.innerHTML = bannerHTML() + (window.CALC ? window.CALC.html() : '');
    if (window.CALC) window.CALC.bind($main);
  }

  function render() {
    renderTabs();
    if (state.view === 'compare') compareView();
    else if (state.view === 'similar') similarView();
    else if (state.view === 'favs') favView();
    else if (state.view === 'calc') calcView();
    else codeView(state.view);
  }

  /* ---------- audio ---------- */
  function speak(text, lang) {
    return new Promise(function (resolve) {
      if (!('speechSynthesis' in window)) { resolve(); return; }
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang; u.rate = lang.indexOf('ar') === 0 ? 0.92 : 0.95;
      var vs = window.speechSynthesis.getVoices() || [];
      for (var i = 0; i < vs.length; i++) if (vs[i].lang && vs[i].lang.toLowerCase().indexOf(lang.slice(0, 2)) === 0) { u.voice = vs[i]; break; }
      u.onend = resolve; u.onerror = resolve; window.speechSynthesis.speak(u);
    });
  }
  function readItem(id, arabicOnly, btn) {
    var it = itemById(id); if (!it) return;
    if (!('speechSynthesis' in window)) { btn.textContent = 'الصوت مش متاح على الجهاز ده'; return; }
    if (state.speaking === id) { window.speechSynthesis.cancel(); state.speaking = null; btn.textContent = arabicOnly ? 'عربي بس' : '🔊 اسمع (إنجليزي ثم عربي)'; return; }
    window.speechSynthesis.cancel();
    state.speaking = id;
    var old = btn.textContent; btn.textContent = '⏹ إيقاف';
    var chain = arabicOnly ? speak(it.ar, 'ar-EG') : speak(it.en, 'en-US').then(function () { return speak(it.ar, 'ar-EG'); });
    chain.then(function () { if (state.speaking === id) { state.speaking = null; btn.textContent = old; } });
  }

  /* ---------- events ---------- */
  $tabs.addEventListener('click', function (e) {
    var b = e.target.closest('[data-view]'); if (!b) return;
    state.view = b.getAttribute('data-view'); state.q = '';
    if ($g) $g.value = '';
    if (location.hash.slice(1) !== state.view) location.hash = state.view;
    render(); window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  $main.addEventListener('click', function (e) {
    var ch = e.target.closest('[data-ch]');
    if (ch) { state.ch = ch.getAttribute('data-ch'); state.q = ''; if ($g) $g.value = ''; remember(state.view, state.ch, null); codeView(state.view); return; }
    var tg = e.target.closest('[data-toggle]');
    if (tg) {
      var id = tg.getAttribute('data-toggle');
      state.open[id] = !state.open[id];
      if (state.open[id]) { markRead(id); remember(state.view, state.ch, id); }
      var card = document.getElementById('it-' + id);
      if (card) { card.classList.toggle('open', !!state.open[id]); tg.setAttribute('aria-expanded', String(!!state.open[id])); var c = card.querySelector('.caret'); if (c) c.textContent = state.open[id] ? '−' : '+'; }
      refreshChipProgress();
      renderTabs();
      return;
    }
    var fv = e.target.closest('[data-fav]');
    if (fv) {
      var fid = fv.getAttribute('data-fav'); var on = toggleFav(fid);
      fv.textContent = on ? '★' : '☆'; fv.classList.toggle('on', on); renderTabs();
      if (state.view === 'favs') favView();
      return;
    }
    var jp = e.target.closest('[data-jump]'); if (jp) { openItem(jp.getAttribute('data-jump')); return; }
    var op = e.target.closest('[data-open]'); if (op) { openItem(op.getAttribute('data-open')); return; }
    var ex = e.target.closest('[data-expand]');
    if (ex) {
      var all = ex.getAttribute('data-expand') === '1';
      D.items.forEach(function (i) { if (i.code === state.view) { if (all) { state.open[i.id] = true; markRead(i.id); } else { state.open[i.id] = false; } } });
      codeView(state.view); renderTabs(); return;
    }
    var a = e.target.closest('[data-speak]'); if (a) { readItem(a.getAttribute('data-speak'), false, a); return; }
    var b = e.target.closest('[data-speak-ar]'); if (b) { readItem(b.getAttribute('data-speak-ar'), true, b); }
  });

  var gt = null;
  if ($g) {
    $g.addEventListener('input', function () {
      state.q = $g.value;
      clearTimeout(gt);
      gt = setTimeout(function () {
        if (state.q.trim()) searchView();
        else if (state.view === 'search') { state.view = 'ecp'; render(); }
        else render();
      }, 140);
    });
    $g.addEventListener('keydown', function (e) { if (e.key === 'Escape') { $g.value = ''; state.q = ''; state.view = 'ecp'; render(); } });
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement !== $g && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); $g.focus(); }
    });
  }

  window.addEventListener('hashchange', function () {
    var v = location.hash.slice(1);
    if (v && v !== state.view && VIEWS.some(function (x) { return x.id === v; })) { state.view = v; state.q = ''; render(); }
  });

  var init = location.hash.slice(1);
  if (init && VIEWS.some(function (v) { return v.id === init; })) state.view = init;
  else if (last && last.view && VIEWS.some(function (v) { return v.id === last.view; })) state.view = last.view;
  if (last && last.ch) state.ch = last.ch;
  render();

  /* install */
  var deferred = null, $install = document.getElementById('installBtn');
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; $install.hidden = false; });
  $install.addEventListener('click', function () { if (!deferred) return; deferred.prompt(); deferred = null; $install.hidden = true; });
  if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
})();
