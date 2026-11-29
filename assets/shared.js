/* بوصلة سكوليرا – منطق مشترك بين البرنامج وصفحة الموبايل
 * الملف ده بيتنسخ زي ما هو لـ web/assets/shared.js (npm run web)
 */
(function (root) {
  'use strict';

  // ===== الإعدادات (غيّرها من هنا بس) =====
  const CONFIG = {
    // الريبو العام اللي فيه lessons.json والـ PDFs
    CONTENT_BASE: 'https://raw.githubusercontent.com/ahmedemad-ui/skolera-academy-content/main/',
    // صفحة الدرس الأونلاين (GitHub Pages على الريبو العام)
    PAGES_BASE: 'https://ahmedemad-ui.github.io/skolera-academy-content/',
    // رقم واتساب أحمد لطلبات الدروس – بالصيغة الدولية من غير + ولا مسافات (مثلاً 2010xxxxxxxx)
    REQUEST_WHATSAPP: '',
  };

  // ===== الأيقونات (خطوط SVG) =====
  const I = {
    home: 'M3 11l9-8 9 8v10H3z',
    cap: 'M22 10L12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5',
    school: 'M3 21h18M5 21V9l7-5 7 5v12M10 21v-5h4v5',
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5',
    bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
    map: 'M9 4l-6 3v13l6-3 6 3 6-3V4l-6 3zM9 4v13M15 7v13',
    chat: 'M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z',
    board: 'M3 4h18v12H3zM8 20h8M12 16v4',
    layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
    book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5',
    heart: 'M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z',
    coin: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9 9h4.5a2 2 0 0 1 0 4H10a2 2 0 0 0 0 4h5M12 6v2M12 16v2',
    users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 11a3 3 0 1 0 0-6M22 21a6 6 0 0 0-4-5.6',
    door: 'M4 21h16M6 21V3h12v18M14 12h.01',
    tool: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z',
    shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
    lesson: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M9 8h6',
    info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.5v.5',
  };

  // ===== الأدوار وثيم كل دور =====
  const SYSTEMS = {
    LMS: { label: 'المنصة التعليمية', short: 'LMS' },
    ERP: { label: 'إدارة المدرسة', short: 'ERP' },
  };
  const TYPES = { school: 'مدرسة', university: 'جامعة' };

  const ROLES = {
    LMS: [
      { key: 'admin', n: 'إداري', acc: 'حساب الأدمن', c: '#4C5BD4', i: I.board, h: 'أهلاً يا أدمن', l: 'المنصة كلها تحت إيدك… من مكان واحد' },
      { key: 'head', n: 'رئيس قسم', acc: 'حساب رئيس القسم', c: '#B4690E', i: I.layers, h: 'أهلاً يا رئيس القسم', l: 'تابع قسمك ومدرسينك بسهولة' },
      { key: 'teacher', n: 'مدرس', acc: 'حساب المدرس', c: '#0B7F60', i: I.cap, h: 'أهلاً يا أستاذ', l: 'حضّر حصتك وتابع طلابك في دقايق' },
      { key: 'student', n: 'طالب', acc: 'حساب الطالب', c: '#0F7F99', i: I.book, h: 'أهلاً يا بطل', l: 'ذاكر وسلّم واجباتك من غير لف' },
      { key: 'parent', n: 'ولي أمر', acc: 'حساب ولي الأمر', c: '#B8405E', i: I.heart, h: 'أهلاً بحضرتك', l: 'اطمّن على ابنك أول بأول' },
    ],
    ERP: [
      { key: 'affairs', n: 'شئون طلاب', acc: 'حساب شئون الطلاب', c: '#0F7F99', i: I.users, h: 'أهلاً يا شئون الطلاب', l: 'ملفات الطلاب كلها مترتبة قدامك' },
      { key: 'accounts', n: 'حسابات', acc: 'حساب الحسابات', c: '#B4690E', i: I.coin, h: 'أهلاً يا حسابات', l: 'المصروفات والأقساط من غير صداع' },
      { key: 'hr', n: 'HR', acc: 'حساب HR', c: '#B8405E', i: I.users, h: 'أهلاً يا HR', l: 'الموظفين والحضور والإجازات في مكان واحد' },
      { key: 'admission', n: 'قبول', acc: 'حساب القبول', c: '#4C5BD4', i: I.door, h: 'أهلاً يا قبول', l: 'استقبل الطلاب الجداد خطوة بخطوة' },
      { key: 'services', n: 'خدمات', acc: 'حساب الخدمات', c: '#0B7F60', i: I.tool, h: 'أهلاً يا خدمات', l: 'الأتوبيسات والصيانة والدعم بسهولة' },
      { key: 'admin', n: 'أدمن', acc: 'حساب الأدمن', c: '#3E5C8A', i: I.shield, h: 'أهلاً يا أدمن', l: 'السيستم كله تحت إيدك' },
    ],
  };
  // أسامي تانية ممكن تيجي في lessons.json لنفس الدور
  const ROLE_ALIASES = {
    LMS: { administrator: 'admin', head_of_department: 'head', hod: 'head', instructor: 'teacher' },
    ERP: { student_affairs: 'affairs', finance: 'accounts', accounting: 'accounts', admissions: 'admission', erp_admin: 'admin' },
  };

  function roleOf(system, key) {
    const list = ROLES[system] || ROLES.LMS;
    const k = (ROLE_ALIASES[system] && ROLE_ALIASES[system][key]) || key;
    return list.find((r) => r.key === k) || null;
  }
  function roleKey(system, key) {
    const r = roleOf(system, key);
    return r ? r.key : key;
  }

  // ===== أنا مين؟ (بيتختار من شاشة الدخول) =====
  // كل واحد بيشوف دروسه بس، والأدمن بيشوف كل الدروس
  const PERSONAS = [
    { key: 'teacher', n: 'مدرس', c: '#0B7F60', i: I.cap, roles: { LMS: ['teacher'] } },
    { key: 'admin', n: 'إداري', c: '#4C5BD4', i: I.board, roles: { LMS: ['admin'] } },
    { key: 'head', n: 'رئيس قسم', c: '#B4690E', i: I.layers, roles: { LMS: ['head'] } },
    { key: 'student', n: 'طالب', c: '#0F7F99', i: I.book, roles: { LMS: ['student'] } },
    { key: 'parent', n: 'ولي أمر', c: '#B8405E', i: I.heart, roles: { LMS: ['parent'] } },
    { key: 'affairs', n: 'شئون طلاب', c: '#0F7F99', i: I.users, roles: { ERP: ['affairs'] } },
    { key: 'accounts', n: 'حسابات', c: '#B4690E', i: I.coin, roles: { ERP: ['accounts'] } },
    { key: 'hr', n: 'HR', c: '#B8405E', i: I.users, roles: { ERP: ['hr'] } },
    { key: 'admission', n: 'قبول', c: '#4C5BD4', i: I.door, roles: { ERP: ['admission'] } },
    { key: 'services', n: 'خدمات', c: '#0B7F60', i: I.tool, roles: { ERP: ['services'] } },
    { key: 'super', n: 'أدمن', c: '#3E5C8A', i: I.shield, all: true },
  ];
  function personaOf(key) { return PERSONAS.find((p) => p.key === key) || null; }
  function canSeeRole(persona, system, role) {
    if (!persona) return false;
    if (persona.all) return true;
    return !!(persona.roles[system] && persona.roles[system].includes(role));
  }
  function canSeeSystem(persona, system) {
    if (!persona) return false;
    return !!(persona.all || persona.roles[system]);
  }
  // الدرس ممكن يبقى لأكتر من دور (مثلاً مدرس وإداري) فبيتفتح عند الاتنين
  function canSee(persona, type, l) {
    return l.type === type && (l.roles || [l.role]).some((r) => canSeeRole(persona, l.system, r));
  }

  // ===== رحلة أول أسبوع (الافتراضي – ممكن تتغير من journeys في lessons.json) =====
  const JOURNEYS = {
    'LMS:admin': [
      { t: 'الدخول على السيستم' },
      { t: 'عرض المواد ومتابعة المدرسين', id: 'lms-admin-courses-view' },
      { t: 'إرسال إعلان جديد', id: 'lms-admin-announcements-send' },
      { t: 'تسجيل غياب الطلاب يدوي', id: 'lms-admin-attendance-manual' },
    ],
    'LMS:teacher': [{ t: 'الدخول' }, { t: 'المواد' }, { t: 'الغياب' }, { t: 'الواجبات' }],
    'LMS:head': [{ t: 'الدخول' }, { t: 'مدرسين القسم' }, { t: 'المواد' }, { t: 'التقارير' }],
    'LMS:student': [{ t: 'الدخول' }, { t: 'المواد' }, { t: 'الواجبات' }, { t: 'الدرجات' }],
    'LMS:parent': [{ t: 'الدخول' }, { t: 'متابعة الغياب' }, { t: 'الدرجات' }, { t: 'الإعلانات' }],
  };
  const DEFAULT_JOURNEY = [{ t: 'الدخول على السيستم' }, { t: 'لوحة التحكم' }, { t: 'أهم شاشة في شغلك' }, { t: 'التقارير' }];

  // ===== حلول سريعة (الافتراضي – ممكن تتغير من quick_fixes في lessons.json) =====
  const QUICK_FIXES = [
    { q: 'مش عارف أدخل على السيستم', a: 'اتأكد إنك فاتح لينك مدرستك الصح، واكتب اسم المستخدم والباسورد من غير مسافات. لو لسه مش داخل، اطلب من أدمن المدرسة يعملك Reset للباسورد.' },
    { q: 'الصفحة فاضية أو مش بتحمّل', a: 'دوس Ctrl + F5 علشان الصفحة تتحمل من الأول. لو فضلت كده جرّب متصفح تاني أو امسح الـ Cache.' },
    { q: 'مش لاقي قسم في القايمة', a: 'غالباً الصلاحية مش متفعلة لحسابك. كلّم أدمن المدرسة يضيفهالك، وبعدين اعمل خروج ودخول تاني.' },
    { q: 'التعديل مش بيتحفظ', a: 'اتأكد إنك دوست "حفظ" قبل ما تقفل الصفحة. لو ظهرت رسالة حمرا اقراها، غالباً فيه خانة إجبارية فاضية.' },
    { q: 'ولي الأمر مش شايف ابنه', a: 'اتأكد إن حساب ولي الأمر مربوط بالطالب في ملفه. ده بيتظبط من شئون الطلاب.' },
    { q: 'الدرس مش بيفتح في البوصلة', a: 'أول مرة تفتح الدرس لازم النت يكون شغال. بعد كده بيتحفظ عندك ويفتح حتى من غير نت.' },
  ];

  const BUTTONS = { pdf: 'دليل الخطوات', video: 'شوفها في دقيقة', original: 'الشرح الكامل من سكوليرا', videoSoon: 'الفيديو جاي قريب' };
  // الزراير في lessons.json ممكن تبقى نص أو { label, soon }. الإيموجي اللي في الأول بيتشال لأن البرنامج بيحط أيقونات SVG مكانه
  function cleanLabel(t) { return String(t || '').replace(/^[\s\p{Extended_Pictographic}\u200d\ufe0f]+/u, '').trim(); }
  function normButtons(b) {
    const out = Object.assign({}, BUTTONS);
    if (!b || typeof b !== 'object') return out;
    ['pdf', 'video', 'original'].forEach((k) => {
      const v = b[k];
      const label = typeof v === 'string' ? v : v && v.label;
      if (cleanLabel(label)) out[k] = cleanLabel(label);
      if (k === 'video' && v && v.soon) out.videoSoon = cleanLabel(v.soon);
    });
    return out;
  }

  // ===== تجهيز الداتا =====
  function normalizeData(raw) {
    const d = raw && typeof raw === 'object' ? raw : {};
    const lessons = Array.isArray(d.lessons) ? d.lessons.filter((l) => l && l.id && l.title) : [];
    lessons.forEach((l) => {
      l.system = String(l.system || 'LMS').toUpperCase() === 'ERP' ? 'ERP' : 'LMS';
      l.type = l.type === 'university' ? 'university' : 'school';
      const rs = Array.isArray(l.roles) ? l.roles : Array.isArray(l.role) ? l.role : [l.role];
      l.roles = rs.filter(Boolean).map((r) => roleKey(l.system, r)).filter((r, i, a) => a.indexOf(r) === i);
      l.role = l.roles[0];
      if (!Array.isArray(l.related)) l.related = [];
      if (!Array.isArray(l.keywords)) l.keywords = typeof l.keywords === 'string' ? l.keywords.split(/[,،\s]+/) : [];
      l.description = typeof l.description === 'string' ? l.description.trim() : '';
      const tg = Array.isArray(l.tags) ? l.tags : typeof l.tags === 'string' ? l.tags.split(/[\s,،]+/) : [];
      l.tags = tg.map((t) => String(t).replace(/^#+/, '').trim()).filter(Boolean);
    });
    return {
      version: d.version || 2,
      buttons: normButtons(d.buttons),
      lessons,
      journeys: d.journeys && typeof d.journeys === 'object' ? d.journeys : null,
      quickFixes: Array.isArray(d.quick_fixes) && d.quick_fixes.length ? d.quick_fixes : QUICK_FIXES,
    };
  }

  function journeyFor(data, system, role) {
    const k = system + ':' + role;
    return (data.journeys && data.journeys[k]) || JOURNEYS[k] || DEFAULT_JOURNEY;
  }

  // ===== نصوص =====
  function stepsText(n) {
    n = Number(n);
    if (!n) return '';
    if (n === 1) return 'خطوة واحدة';
    if (n === 2) return 'خطوتين';
    if (n <= 10) return n + ' خطوات';
    return n + ' خطوة';
  }
  function roleNames(l) {
    return (l.roles || [l.role]).map((k) => roleOf(l.system, k)).filter(Boolean).map((r) => r.n);
  }
  const DEF = { 'إداري': 'الإداري', 'رئيس قسم': 'رئيس القسم', 'مدرس': 'المدرس', 'طالب': 'الطالب', 'ولي أمر': 'ولي الأمر', 'شئون طلاب': 'شئون الطلاب', 'حسابات': 'الحسابات', 'قبول': 'القبول', 'خدمات': 'الخدمات', 'أدمن': 'الأدمن' };
  function forWho(l) {
    const d = roleNames(l).map((n) => DEF[n] || n);
    if (!d.length) return '';
    const first = d[0].startsWith('ال') ? 'لل' + d[0].slice(2) : 'لـ' + d[0];
    const rest = d.slice(1);
    return first + (rest.length ? (rest.length > 1 ? '، ' + rest.slice(0, -1).join('، ') : '') + ' و' + rest[rest.length - 1] : '');
  }
  function joinAr(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join('، ') + ' و' + a[a.length - 1]; }
  function pathLine(l) {
    const rs = l.roles || [l.role];
    const r = roleOf(l.system, rs[0]);
    const who = rs.length > 1 ? forWho(l) : (r ? r.acc : '');
    return [l.system, who, l.category ? 'قسم ' + l.category : ''].filter(Boolean).join(' – ');
  }
  function crumb(l) {
    return [SYSTEMS[l.system].label, joinAr(roleNames(l)), l.category].filter(Boolean).join(' ‹ ');
  }

  // ===== لينكات =====
  function abs(p) {
    if (!p) return '';
    if (/^https?:\/\//i.test(p)) return p;
    return CONFIG.CONTENT_BASE + String(p).replace(/^\.?\//, '');
  }
  function pdfUrl(l) { return abs(l.pdf); }
  function youtubeUrl(id, start) {
    if (!id) return '';
    const s = Math.max(0, parseInt(start, 10) || 0);
    return 'https://www.youtube.com/watch?v=' + encodeURIComponent(id) + (s ? '&t=' + s + 's' : '');
  }
  function originalUrl(l) {
    const o = l.original;
    if (!o) return '';
    if (typeof o === 'string') return /^https?:/.test(o) ? o : youtubeUrl(o, 0);
    return o.url || youtubeUrl(o.youtube_id, o.start);
  }
  function videoUrl(l) {
    const v = l.video;
    if (!v) return '';
    if (typeof v === 'string') return abs(v);
    if (v.youtube_id) return youtubeUrl(v.youtube_id, v.start);
    return abs(v.url || v.path || '');
  }
  function lessonUrl(l) { return CONFIG.PAGES_BASE + 'l/?id=' + encodeURIComponent(l.id); }
  // لينك مباشر لملف الـ PDF (بيفتح الملف على طول من غير صفحة)
  function pdfDirectUrl(l) {
    const p = String(l.pdf || '');
    if (/^https?:\/\//i.test(p)) return p;
    return CONFIG.PAGES_BASE + p.replace(/^\.?\//, '').split('/').map(encodeURIComponent).join('/');
  }

  function waLink(text, number) {
    return 'https://wa.me/' + (number || '') + '?text=' + encodeURIComponent(text);
  }
  function shareText(l, withLink) {
    return 'السلام عليكم ورحمة الله\n\n' +
      'ده درس "' + l.title + '" خطوة بخطوة' + (withLink ? ':\n' + pdfDirectUrl(l) : '.') + '\n\n' +
      'ياريت حضراتكم تتابعوه، ولو محتاجين أي حاجة إحنا موجودين في مساعدتكم في أي وقت.';
  }
  function requestText(o) {
    const lines = ['السلام عليكم يا أحمد،', 'محتاج درس جديد في البوصلة:'];
    if (o.system) lines.push('النظام: ' + SYSTEMS[o.system].label + (o.type ? ' (' + TYPES[o.type] + ')' : ''));
    if (o.roleName) lines.push('الدور: ' + o.roleName);
    if (o.text) lines.push('بدوّر على: ' + o.text);
    if (o.lesson) lines.push('بخصوص درس: ' + o.lesson);
    lines.push('شكراً');
    return lines.join('\n');
  }
  function requestLink(o) { return waLink(requestText(o), CONFIG.REQUEST_WHATSAPP); }

  // ===== البحث بالكلام العادي =====
  const STOP = new Set(['ازاي', 'إزاي', 'ازاى', 'كيف', 'عايز', 'عاوز', 'محتاج', 'ممكن', 'اعمل', 'أعمل', 'يعني', 'في', 'من', 'على', 'علي', 'عن', 'الى', 'إلى', 'لل', 'و', 'او', 'أو', 'ايه', 'إيه', 'فين', 'هو', 'هي', 'انا', 'أنا', 'ده', 'دي', 'اللي', 'عشان', 'علشان', 'بتاع', 'بتاعة', 'لو', 'سمحت', 'طريقة', 'ازاى']);
  function norm(s) {
    return String(s || '')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // تشكيل وتطويل
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
      .toLowerCase();
  }
  function stem(w) {
    w = norm(w);
    if (w.length > 4 && /^(وال|بال|فال|كال)/.test(w)) w = w.slice(3);
    else if (w.length > 3 && /^ال/.test(w)) w = w.slice(2);
    else if (w.length > 3 && /^لل/.test(w)) w = w.slice(2);
    return w;
  }
  function tokens(s) {
    return norm(s).replace(/_/g, ' ').split(/[^\p{L}\p{N}]+/u).filter((w) => w && !STOP.has(w)).map(stem).filter((w) => w.length > 1);
  }
  // يطابق "اسجل/بسجل" مع "تسجيل"، و"غياب" مع "الغياب"
  function root3(w) {
    let x = w.replace(/^(ا|ب|ن|ي|ت|هت|ه|م)(?=...)/, '');
    x = x.replace(/ي(?=.$)/, ''); // تسجيل → سجل
    return x;
  }
  function lessonIndex(l) {
    const r = roleOf(l.system, l.role);
    const tags = (l.tags || []).map((t) => t.replace(/_/g, ' ')).join(' ');
    const text = [l.title, l.category, (l.keywords || []).join(' '), tags, l.description || '', roleNames(l).join(' '), l.system].join(' ');
    const t = tokens(text);
    return { words: t, roots: t.map(root3), title: tokens(l.title) };
  }
  function search(lessons, q) {
    const qs = tokens(q);
    if (!qs.length) return [];
    const out = [];
    lessons.forEach((l) => {
      const ix = l._ix || (l._ix = lessonIndex(l));
      let score = 0;
      qs.forEach((w) => {
        const rw = root3(w);
        let best = 0;
        ix.words.forEach((x, i) => {
          if (x === w) best = Math.max(best, 3);
          else if (w.length >= 3 && (x.includes(w) || w.includes(x) && x.length >= 3)) best = Math.max(best, 2);
          else if (rw.length >= 3 && ix.roots[i] === rw) best = Math.max(best, 2);
        });
        if (best && ix.title.some((x) => x === w || x.includes(w) || root3(x) === rw)) best += 1;
        score += best;
      });
      if (score > 0) out.push({ l, score });
    });
    return out.sort((a, b) => b.score - a.score).map((x) => x.l);
  }

  // ===== الحروف اللي بتطير في الخلفية =====
  const PAL = ['#4C5BD4', '#B4690E', '#0B7F60', '#0F7F99', '#B8405E'];
  function glyphsHTML(G, w, h, opacity, baseDur, durMod, delayStep) {
    return G.map((g, i) => '<span class="glyph" aria-hidden="true" style="left:' + (g[1] / w * 100).toFixed(2) + '%;top:' + (g[2] / h * 100).toFixed(2) + '%;font-size:' + g[3] + 'px;color:' + PAL[i % 5] + ';opacity:' + opacity + ';--r:' + g[4] + 'deg;animation-duration:' + (baseDur + (i % durMod)) + 's;animation-delay:' + ((i % 6) * delayStep).toFixed(1) + 's">' + g[0] + '</span>').join('');
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  root.Compass = {
    CONFIG, I, SYSTEMS, TYPES, ROLES, roleOf, roleKey, BUTTONS,
    PERSONAS, personaOf, canSee, canSeeRole, canSeeSystem,
    normalizeData, journeyFor, stepsText, pathLine, crumb,
    pdfUrl, pdfDirectUrl, originalUrl, videoUrl, lessonUrl, waLink, shareText, requestText, requestLink,
    search, tokens, glyphsHTML, esc, PAL,
  };
})(typeof window !== 'undefined' ? window : globalThis);
