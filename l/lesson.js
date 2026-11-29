(function () {
  const C = window.Compass, esc = C.esc;
  // على الموبايل الملفات بتيجي من نفس الموقع
  C.CONFIG.CONTENT_BASE = new URL('../', location.href).href;
  const G = [['أ',6,8,26,-10],['3',88,14,28,8],['+',4,40,24,0],['ب',90,48,24,10],['7',8,78,28,-8],['×',86,86,22,0],['π',50,95,22,8]];
  document.getElementById('g').innerHTML = G.map((g, i) => '<span class="glyph" aria-hidden="true" style="left:' + g[1] + '%;top:' + g[2] + '%;font-size:' + g[3] + 'px;color:' + C.PAL[i % 5] + ';opacity:.18;--r:' + g[4] + 'deg;animation-delay:' + (i * .5) + 's">' + g[0] + '</span>').join('');
  const ic = (d, c) => '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"></path></svg>';
  const top = document.querySelector('.top').outerHTML;
  const root = document.getElementById('root');
  const STICKY = [['#FFF1B8', 'rgba(224,160,48,.45)', '#5A4A1A', -2], ['#D7F0E6', 'rgba(11,127,96,.3)', '#1F4A3E', 2], ['#FBDDE4', 'rgba(184,64,94,.3)', '#6A2A3A', 1.5], ['#DCE4FB', 'rgba(76,91,212,.3)', '#2A3570', -1.5]];
  const id = new URLSearchParams(location.search).get('id');

  fetch(C.CONFIG.CONTENT_BASE + 'lessons.json', { cache: 'no-cache' }).then((r) => r.json()).then((raw) => {
    const data = C.normalizeData(raw);
    const l = data.lessons.find((x) => x.id === id);
    if (!l) { root.innerHTML = top + '<div class="msg">الدرس ده مش موجود… اتأكد من اللينك.</div>'; return; }
    document.title = l.title + ' – بوصلة سكوليرا';
    const r = C.roleOf(l.system, l.role) || { c: '#4C5BD4' };
    document.body.style.setProperty('--accent', r.c);
    document.body.style.setProperty('--soft', r.c + '1A');
    const B = data.buttons, vid = C.videoUrl(l), orig = C.originalUrl(l);
    let rel = (l.related || []).map((x) => data.lessons.find((y) => y.id === x)).filter(Boolean);
    root.innerHTML = top +
      '<div class="card"><div class="mline" aria-hidden="true"></div><div class="tags"><span class="tag acc">' + l.system + '</span>' + (l.steps ? '<span class="tag">' + C.stepsText(l.steps) + '</span>' : '') + '</div>' +
      '<h1>' + esc(l.title) + '</h1><div class="sub">' + esc(C.pathLine(l)) + '</div></div>' +
      (l.pdf ? '<a class="btn pdf" href="' + esc(C.pdfUrl(l)) + '" target="_blank" rel="noopener">' + ic('M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M9 8h6M9 12h4', '#fff') + '<div><b>' + esc(B.pdf) + '</b><span>ملف PDF بالصور</span></div></a>' : '') +
      '<a class="btn' + (vid ? '' : ' off') + '" ' + (vid ? 'href="' + esc(vid) + '" target="_blank" rel="noopener"' : 'aria-disabled="true"') + '>' + ic('M12 5a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9v4l3 2M9 2h6', '#B4690E') + '<div><b>' + esc(B.video) + '</b><span>' + (vid ? 'فيديو قصير في دقيقة' : esc(B.videoSoon)) + '</span></div></a>' +
      (orig ? '<a class="btn" href="' + esc(orig) + '" target="_blank" rel="noopener">' + ic('M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zM10 9l5 3-5 3z', '#B8405E') + '<div><b>' + esc(B.original) + '</b><span>فيديو يوتيوب الأصلي</span></div></a>' : '') +
      (rel.length ? '<span class="h2">دروس ليها علاقة</span><div class="stickies">' + rel.map((x, i) => {
        const s = STICKY[i % STICKY.length];
        return '<a class="sticky" href="?id=' + encodeURIComponent(x.id) + '" style="background:' + s[0] + ';transform:rotate(' + s[3] + 'deg)"><span class="tape" style="background:' + s[1] + '"></span><b>' + esc(x.title) + '</b><span style="color:' + s[2] + '">' + (x.steps ? C.stepsText(x.steps) : '') + '</span></a>';
      }).join('') + '</div>' : '') +
      '<div class="foot">بوصلة سكوليرا – كل درس محتاجه… بقى قدامك في ثانية</div>';
  }).catch(() => { root.innerHTML = top + '<div class="msg">مقدرناش نحمّل الدرس… اتأكد من النت وجرّب تاني.</div>'; });
})();
