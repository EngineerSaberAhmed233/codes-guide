(function () {
  /* حاسبات صغيرة مبنية على جداول الكود المصري 203-2025 — كل نتيجة جنبها بندها */
  var COVER = [
    { k: 'جاف — رطوبة نسبية أقل من 20%', g: 20, c: '—', v: 20, s: 'جدول 21-2' },
    { k: 'جاف — رطوبة 20% إلى 50%', g: 25, c: 325, v: 25, s: 'جدول 21-2' },
    { k: 'مبلول ومحتك بالمياه / رطوبة متوسطة', g: 30, c: 350, v: '35 (45)', s: 'جدول 21-2' },
    { k: 'دورات بلل وجفاف', g: 35, c: 375, v: '40 (50)', s: 'جدول 21-2' },
    { k: 'كلوريدات — رطوبة متوسطة', g: 30, c: 350, v: '45 (55)', s: 'جدول 22-2' },
    { k: 'كلوريدات — بلل وجفاف مع أملاح', g: 35, c: 375, v: '50 (60)', s: 'جدول 22-2' },
    { k: 'كلوريدات — عناصر كبيرة قرب المياه', g: 40, c: 400, v: '60 (70)', s: 'جدول 22-2' }
  ];
  var SAMPLES = [
    { k: 'مكعب 100 مم', f: 0.97 }, { k: 'مكعب 150 مم', f: 1.00 },
    { k: 'مكعب 200 مم', f: 1.05 }, { k: 'أسطوانة 150×300 مم', f: 1.20 }
  ];

  function html() {
    return '<div class="note-top">حاسبات صغيرة مبنية على جداول ECP 203-2025. النتيجة استرشادية — التصميم النهائي بمراجعة المهندس والكود الأصلي.</div>' +

    '<section class="calc" id="c-cover"><h3>١. الغطاء الخرساني والرتبة حسب بيئة التعرض</h3>' +
    '<label>ظروف التعرض<select id="coverSel">' + COVER.map(function (r, i) { return '<option value="' + i + '">' + r.k + '</option>'; }).join('') + '</select></label>' +
    '<div class="out" id="coverOut"></div>' +
    '<p class="csrc">ECP 203-2025 — 2-4-3-7-2 وجدول 21-2 وجدول 22-2. القيم بين الأقواس للأقطار الكبيرة.</p></section>' +

    '<section class="calc" id="c-cube"><h3>٢. تحويل مقاومة العينة (مكعب ↔ أسطوانة)</h3>' +
    '<div class="frow"><label>المقاومة المقاسة (ن/مم²)<input id="cubeVal" type="number" inputmode="decimal" value="30" step="1"></label>' +
    '<label>نوع العينة<select id="cubeSel">' + SAMPLES.map(function (s, i) { return '<option value="' + i + '"' + (i === 1 ? ' selected' : '') + '>' + s.k + '</option>'; }).join('') + '</select></label></div>' +
    '<div class="out" id="cubeOut"></div>' +
    '<p class="csrc">ECP 203-2025 — جدول 2-14 (معاملات تصحيح المقاومة حسب شكل العينة).</p></section>' +

    '<section class="calc" id="c-lap"><h3>٣. طول التثبيت Ld والتراكب</h3>' +
    '<div class="frow">' +
    '<label>fcu (ن/مم²)<input id="lapFcu" type="number" value="30" step="5"></label>' +
    '<label>fy (ن/مم²)<input id="lapFy" type="number" value="400" step="40"></label>' +
    '<label>قطر السيخ φ (مم)<input id="lapPhi" type="number" value="16" step="2"></label>' +
    '<label>γc<input id="lapGc" type="number" value="1.5" step="0.1"></label>' +
    '<label>γs<input id="lapGs" type="number" value="1.15" step="0.05"></label>' +
    '<label>α<input id="lapA" type="number" value="1.0" step="0.1"></label>' +
    '<label>β<input id="lapB" type="number" value="1.0" step="0.1"></label>' +
    '<label>η<input id="lapE" type="number" value="1.0" step="0.1"></label>' +
    '</div><div class="out" id="lapOut"></div>' +
    '<p class="csrc">ECP 203-2025 — 4-2-5-1-4 معادلة 4-66 و 4-67: fbu = 0.30√(fcu/γc)، وحد أدنى 40φ أو 300 مم للأسياخ المشّرشة. الوصلة المتبادلة = 1.3Ld (4-2-5-4-1).</p></section>' +

    '<section class="calc" id="c-shear"><h3>٤. أقصى إجهاد قص q<sub>umax</sub></h3>' +
    '<div class="frow"><label>fcu (ن/مم²)<input id="shFcu" type="number" value="30" step="5"></label>' +
    '<label>γc<input id="shGc" type="number" value="1.5" step="0.1"></label></div>' +
    '<div class="out" id="shOut"></div>' +
    '<p class="csrc">ECP 203-2025 — 4-2-3-2-4: q<sub>umax</sub> = 0.70√(fcu/γc) وبحد أقصى 4.4 ن/مم²، وجدول 4-4 للقيم حسب الرتبة.</p></section>';
  }

  function bind(root) {
    var $ = function (id) { return root.querySelector('#' + id); };
    function out(el, rows) {
      el.innerHTML = rows.map(function (r) { return '<div class="oRow"><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'; }).join('');
    }
    /* cover */
    var cs = $('coverSel'), co = $('coverOut');
    function cover() {
      var r = COVER[+cs.value];
      out(co, [['أقل رتبة خرسانة', r.g + ' ن/مم²'], ['أقل محتوى أسمنت', (r.c === '—' ? 'غير محدد في هذا الصف' : r.c + ' كجم/م³')], ['الغطاء الاسمي', r.v + ' مم'], ['المرجع', r.s]]);
    }
    cs.addEventListener('change', cover); cover();
    /* cube */
    var cv = $('cubeVal'), csel = $('cubeSel'), cout = $('cubeOut');
    function cube() {
      var f = SAMPLES[+csel.value].f, v = parseFloat(cv.value);
      if (!isFinite(v) || v <= 0) { out(cout, [['اكتب قيمة صحيحة', '—']]); return; }
      out(cout, [['معامل العينة', f.toFixed(2)], ['المقاومة بعد التصحيح', (v / f).toFixed(1) + ' ن/مم²'], ['لو كانت أسطوانة 150×300', (v / 1.20).toFixed(1) + ' ن/مم²']]);
    }
    cv.addEventListener('input', cube); csel.addEventListener('change', cube); cube();
    /* lap */
    var ids = ['lapFcu', 'lapFy', 'lapPhi', 'lapGc', 'lapGs', 'lapA', 'lapB', 'lapE'];
    var lo = $('lapOut');
    function lap() {
      var v = {}; ids.forEach(function (i) { v[i] = parseFloat($(i).value); });
      var fcu = v.lapFcu, fy = v.lapFy, phi = v.lapPhi, gc = v.lapGc, gs = v.lapGs;
      if (!(fcu > 0 && fy > 0 && phi > 0 && gc > 0 && gs > 0)) { out(lo, [['اكتب أرقام صحيحة', '—']]); return; }
      var fbu = 0.30 * Math.sqrt(fcu / gc);
      var ld = v.lapA * v.lapB * v.lapE * (fy / gs) * phi / (4 * fbu);
      var minLd = Math.max(40 * phi, 300);
      var use = Math.max(ld, minLd);
      out(lo, [['fbu', fbu.toFixed(2) + ' ن/مم²'], ['Ld المحسوب', Math.round(ld) + ' مم'],
        ['الحد الأدنى (40φ / 300)', Math.round(minLd) + ' مم'], ['Ld المستخدم', Math.round(use) + ' مم'],
        ['وصلة متبادلة 1.3Ld', Math.round(1.3 * use) + ' مم']]);
    }
    ids.forEach(function (i) { $(i).addEventListener('input', lap); }); lap();
    /* shear */
    var sf = $('shFcu'), sg = $('shGc'), so = $('shOut');
    function shear() {
      var fcu = parseFloat(sf.value), gc = parseFloat(sg.value);
      if (!(fcu > 0 && gc > 0)) { out(so, [['اكتب أرقام صحيحة', '—']]); return; }
      var q = 0.70 * Math.sqrt(fcu / gc), cap = 4.4;
      out(so, [['q umax المحسوب', q.toFixed(2) + ' ن/مم²'], ['الحد الأقصى المسموح', Math.min(q, cap).toFixed(2) + ' ن/مم²'],
        ['الحالة', q > cap ? 'الحد 4.4 هو الحاكم — كبّر المقطع' : 'المعادلة هي الحاكمة']]);
    }
    sf.addEventListener('input', shear); sg.addEventListener('input', shear); shear();
  }

  window.CALC = { html: html, bind: bind };
})();
