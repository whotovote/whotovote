(function () {
  'use strict';
  var D = window.WTV_DATA, M = window.WTV_MAP;
  if (!D || !M) { return; }
  var NS = 'http://www.w3.org/2000/svg';
  var $ = function (id) { return document.getElementById(id); };

  var T = {
    en: {
      navPrince: 'Crown Prince',
      prEyebrow: 'A life devoted to a free Iran',
      prH: 'Crown Prince Reza Pahlavi',
      prP1: 'For more than four decades, Crown Prince Reza Pahlavi has devoted his life to one cause: a free Iran whose people decide their own future. He has carried the voice of Iranians to parliaments, governments and the public around the world, and much of the support recorded on this page answers that call.',
      prP2: 'His goal is a national, secular and democratic state in place of the Islamic Republic. When the 2026 Freedom Prize was awarded to the Iranian nation in Frankfurt, he accepted it in trust, on the nation’s behalf.',
      cpH: 'We are taking Iran back',
      cpP: '“Iran ra pas migirim” is the national campaign led by the Crown Prince. Its website, in Persian, has campaign news, plans for the transition and for rebuilding Iran, and ways to join in or support the work.',
      evH: 'Coming up',
      skip: 'Skip to the map', brand: 'Who Stands With Iran', navMap: 'Map', navDir: 'Directory', navAbout: 'About',
      eyebrow: 'For Iranians around the world', h1: 'Know who stands with you.',
      lede: 'Politicians and officials who have publicly supported the people of Iran and their struggle for freedom — country by country, in their own words. Find the ones who represent you, and support them back.',
      mapH: 'The map', mapSub: 'Select a highlighted country or a region pin to see who spoke up there.',
      legHas: 'Support recorded', legIran: 'Iran', legPin: 'State or region',
      dirH: 'Directory', dirSub: 'Everyone on the map, grouped by country.',
      searchLabel: 'Search by name, country, party or role', empty: 'No one matches that search.',
      aboutH: 'About this page',
      a1h: 'Where the information comes from',
      a1p: 'Every entry is taken from a public post of the official Telegram channel of Prince Reza Pahlavi’s communications office (@RezaPahlaviComms), published between 4 October and 24 December 2026. Each entry links to the post it came from.',
      a2h: 'What being listed means',
      a2p: 'A person is listed because the channel reported a public statement or gesture of support, such as wearing the Lion and Sun ribbon, or a meeting. Entries marked “Meeting” record that a meeting took place, not a quoted statement. Being listed does not mean the person endorses this page. Titles are given as they were on the date of the post.',
      a3h: 'Translations and photos',
      a3p: 'The posts are in Persian; the English text is an unofficial translation, and the original wording is shown beside it. Portraits come from Wikimedia Commons under the free licences credited on each profile.',
      creditsH: 'Photo credits', foot: 'An independent, volunteer-made page. Not affiliated with any person, party or office listed here.',
      motto: 'Light will prevail over darkness.',
      sPeople: 'politicians and officials', sCountries: 'countries', sStatements: 'statements and meetings',
      vWorld: 'World', vEurope: 'Europe', vAmericas: 'Americas',
      pickH: 'Choose a country', pickP: 'Select a gold country on the map, or pick one from this list.',
      allCountries: 'All countries', wholeCountry: 'Whole country', people: 'People', national: 'National', gov: 'Governments and institutions',
      voters: 'For voters', person1: 'person', personN: 'people', entry1: 'entry', entryN: 'entries',
      source: 'Source post', original: 'Original link', quoteT: 'Quote · translated from the Persian post', quoteO: 'Quote · original wording',
      report: 'Reported by the channel', meeting: 'Meeting', showFa: 'Show the original Persian post', wiki: 'Wikipedia', photo: 'Photo',
      tAll: 'All', t_gov: 'Government', t_elected: 'Legislator', t_party: 'Party leader', t_local: 'Mayor', t_former: 'Former head of state', t_civil: 'Foundation',
      close: 'Close', zin: 'Zoom in', zout: 'Zoom out', members: 'Members who met or backed Prince Reza Pahlavi during his visit to Brussels, 3–5 November 2026.'
    },
    fa: {
      navPrince: 'شاهزاده',
      prEyebrow: 'یک عمر برای ایران آزاد',
      prH: 'شاهزاده رضا پهلوی',
      prP1: 'شاهزاده رضا پهلوی بیش از چهار دهه از زندگی خود را وقف یک آرمان کرده است: ایرانی آزاد که مردمش سرنوشت خود را تعیین کنند. او صدای ایرانیان را به پارلمان‌ها، دولت‌ها و افکار عمومی جهان رسانده و بسیاری از حمایت‌های ثبت‌شده در این صفحه پاسخی به همین فراخوان است.',
      prP2: 'هدف او برپایی حکومتی ملی، سکولار و دموکراتیک به جای جمهوری اسلامی است. هنگامی که جایزه آزادی ۲۰۲۶ در فرانکفورت به ملت ایران اهدا شد، او آن را به امانت و به نمایندگی از ملت پذیرفت.',
      cpH: 'ایران را پس می‌گیریم',
      cpP: 'کارزار ملی «ایران را پس می‌گیریم» به رهبری شاهزاده رضا پهلوی. در وب‌سایت کارزار، تازه‌ترین خبرها، برنامه‌های دوران گذار و بازسازی ایران و راه‌های پیوستن و پشتیبانی را می‌یابید.',
      evH: 'برنامه‌های پیش رو',
      skip: 'رفتن به نقشه', brand: 'چه کسی کنار ایران ایستاده است', navMap: 'نقشه', navDir: 'فهرست', navAbout: 'درباره',
      eyebrow: 'برای ایرانیان در سراسر جهان', h1: 'بدانید چه کسی کنار شما ایستاده است.',
      lede: 'سیاستمداران و مقام‌هایی که آشکارا از مردم ایران و مبارزه آنان برای آزادی حمایت کرده‌اند؛ کشور به کشور و با سخنان خودشان. نمایندگان خود را پیدا کنید و شما هم از آنها پشتیبانی کنید.',
      mapH: 'نقشه', mapSub: 'یک کشور طلایی یا نشان یک ایالت را انتخاب کنید تا ببینید چه کسانی آنجا صدای ایران شده‌اند.',
      legHas: 'حمایت ثبت‌شده', legIran: 'ایران', legPin: 'ایالت یا منطقه',
      dirH: 'فهرست', dirSub: 'همه افراد روی نقشه، به تفکیک کشور.',
      searchLabel: 'جست‌وجوی نام، کشور، حزب یا سمت', empty: 'نتیجه‌ای پیدا نشد.',
      aboutH: 'درباره این صفحه',
      a1h: 'منبع اطلاعات',
      a1p: 'همه موارد از پست‌های عمومی کانال رسمی تلگرام دفتر ارتباطات و رسانه شاهزاده رضا پهلوی (@RezaPahlaviComms) در فاصله ۴ اکتبر تا ۲۴ دسامبر ۲۰۲۶ گرفته شده است. هر مورد به پست مرجع خود پیوند دارد.',
      a2h: 'معنای حضور در این فهرست',
      a2p: 'نام هر فرد به این دلیل آمده که کانال، اظهار یا نشانه‌ای از حمایت علنی، مانند بر سینه زدن روبان شیر و خورشید، یا دیداری را گزارش کرده است. مواردی که با «دیدار» مشخص شده‌اند تنها برگزاری دیدار را ثبت می‌کنند، نه نقل‌قول. حضور در این فهرست به معنای تأیید این صفحه از سوی آن فرد نیست. سمت‌ها مطابق تاریخ انتشار پست آمده است.',
      a3h: 'ترجمه‌ها و عکس‌ها',
      a3p: 'متن فارسی عیناً از پست‌های کانال آمده و متن انگلیسی ترجمه غیررسمی آن است. عکس‌ها از ویکی‌انبار و با مجوزهای آزادِ ذکرشده در هر نمایه استفاده شده‌اند.',
      creditsH: 'منبع عکس‌ها', foot: 'صفحه‌ای مستقل و داوطلبانه؛ بدون وابستگی به هیچ فرد، حزب یا نهادی که نامش در اینجا آمده است.',
      motto: 'نور بر تاریکی پیروز است.',
      sPeople: 'سیاستمدار و مقام', sCountries: 'کشور', sStatements: 'اظهارنظر و دیدار',
      vWorld: 'جهان', vEurope: 'اروپا', vAmericas: 'قاره آمریکا',
      pickH: 'یک کشور را انتخاب کنید', pickP: 'روی یک کشور طلایی در نقشه بزنید یا از این فهرست انتخاب کنید.',
      allCountries: 'همه کشورها', wholeCountry: 'کل کشور', people: 'افراد', national: 'سراسری', gov: 'دولت‌ها و نهادها',
      voters: 'برای رأی‌دهندگان', person1: 'نفر', personN: 'نفر', entry1: 'مورد', entryN: 'مورد',
      source: 'پست مرجع', original: 'پیوند اصلی', quoteT: 'نقل‌قول', quoteO: 'نقل‌قول',
      report: 'به گزارش کانال', meeting: 'دیدار', showFa: 'متن اصلی پست', wiki: 'ویکی‌پدیا', photo: 'عکس',
      tAll: 'همه', t_gov: 'دولت', t_elected: 'قانون‌گذار', t_party: 'رهبر حزب', t_local: 'شهردار', t_former: 'رئیس‌جمهور پیشین', t_civil: 'بنیاد',
      close: 'بستن', zin: 'بزرگ‌نمایی', zout: 'کوچک‌نمایی', members: 'نمایندگانی که در سفر ۱۲ تا ۱۴ آبان شاهزاده رضا پهلوی به بروکسل با او دیدار یا از او حمایت کردند.'
    }
  };

  var lang = 'en';
  try { var saved = localStorage.getItem('wtv-lang'); if (saved === 'fa' || saved === 'en') { lang = saved; } } catch (e) {}
  function t(k) { return T[lang][k] || T.en[k] || k; }
  function L(o) { return o ? (o[lang] || o.en || '') : ''; }
  function num(n) { return lang === 'fa' ? Number(n).toLocaleString('fa-IR') : String(n); }
  function fmtDate(iso) {
    var d = new Date(iso + 'T12:00:00Z');
    try { return new Intl.DateTimeFormat(lang === 'fa' ? 'fa-IR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(d); }
    catch (e) { return iso; }
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) { n.className = cls; }
    if (text != null) { n.textContent = text; }
    return n;
  }
  function svg(tag, attrs) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) { n.setAttribute(k, attrs[k]); }
    return n;
  }
  function link(href, text, cls) {
    var a = el('a', cls, text);
    a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
    return a;
  }

  // ---------- indexes
  var byCountry = {};
  function slot(c) { return byCountry[c] || (byCountry[c] = { people: [], actions: [], notes: [] }); }
  D.people.forEach(function (p) { slot(p.country).people.push(p); });
  D.actions.forEach(function (a) { slot(a.country).actions.push(a); });
  D.notes.forEach(function (n) { slot(n.country).notes.push(n); });
  var codes = Object.keys(byCountry).sort(function (a, b) {
    return byCountry[b].people.length - byCountry[a].people.length || L(D.countries[a]).localeCompare(L(D.countries[b]));
  });
  var personById = {};
  D.people.forEach(function (p) { personById[p.id] = p; });
  function cname(c) { return L(D.countries[c]); }
  function countLabel(c) {
    var s = byCountry[c], n = s.people.length;
    if (n) { return num(n) + ' ' + (n === 1 ? t('person1') : t('personN')); }
    return num(s.actions.length) + ' ' + (s.actions.length === 1 ? t('entry1') : t('entryN'));
  }

  // ---------- state
  var sel = { country: null, region: null, group: null };

  // ---------- map
  var mapEl = $('map'), stage = $('stage'), tip = $('tip');
  var W = M.w, H = M.h, view = { k: 1, x: 0, y: 0 };
  mapEl.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  var vp = svg('g', {}), gLand = svg('g', {}), gMarks = svg('g', {}), gPins = svg('g', {});
  vp.appendChild(gLand); vp.appendChild(gPins); vp.appendChild(gMarks); mapEl.appendChild(vp);
  var pathById = {}, markById = {}, pinById = {}, scaled = [];

  M.countries.forEach(function (c) {
    var p = svg('path', { d: c.d, 'class': 'c' });
    if (byCountry[c.id]) {
      var n = byCountry[c.id].people.length;
      p.setAttribute('class', 'c has' + (n >= 4 ? ' l3' : n >= 2 ? ' l2' : ''));
      p.dataset.c = c.id;
      pathById[c.id] = p;
    } else if (c.id === '364') {
      p.setAttribute('class', 'c iran');
    }
    p.dataset.n = c.n;
    gLand.appendChild(p);
  });
  // paint highlighted countries last so their outlines sit on top
  Object.keys(pathById).forEach(function (id) { gLand.appendChild(pathById[id]); });

  if (M.mark['364']) {
    var il = svg('g', { transform: 'translate(' + M.mark['364'][0] + ',' + M.mark['364'][1] + ')' });
    var ilt = svg('text', { 'class': 'iran-label' }); il.appendChild(ilt); gMarks.appendChild(il);
    scaled.push({ g: il, x: M.mark['364'][0], y: M.mark['364'][1], label: ilt });
  }
  codes.forEach(function (c) {
    var xy = M.mark[c]; if (!xy) { return; }
    var g = svg('g', { 'class': 'mk', tabindex: '0', role: 'button' });
    g.dataset.c = c;
    var n = byCountry[c].people.length;
    g.appendChild(svg('circle', { r: n ? 8.5 : 6 }));
    var tx = svg('text', {}); tx.textContent = n ? String(n) : '';
    g.appendChild(tx);
    gMarks.appendChild(g); markById[c] = g;
    scaled.push({ g: g, x: xy[0], y: xy[1] });
  });
  Object.keys(D.regions).forEach(function (r) {
    var has = D.people.some(function (p) { return p.region === r; });
    var xy = M.region[r]; if (!has || !xy) { return; }
    var g = svg('g', { 'class': 'pin', tabindex: '0', role: 'button' });
    g.dataset.r = r;
    g.appendChild(svg('rect', { x: -4.5, y: -4.5, width: 9, height: 9, transform: 'rotate(45)' }));
    gPins.appendChild(g); pinById[r] = g;
    scaled.push({ g: g, x: xy[0], y: xy[1], pin: true });
  });

  function clamp() {
    view.k = Math.max(1, Math.min(22, view.k));
    var minX = W - W * view.k, minY = H - H * view.k;
    view.x = Math.min(0, Math.max(minX, view.x));
    view.y = Math.min(0, Math.max(minY, view.y));
  }
  function apply() {
    clamp();
    vp.setAttribute('transform', 'translate(' + view.x.toFixed(2) + ',' + view.y.toFixed(2) + ') scale(' + view.k.toFixed(4) + ')');
    var inv = 1 / view.k;
    scaled.forEach(function (s) {
      var sc = s.pin ? inv * Math.min(1.25, 0.55 + view.k / 9) : inv * Math.min(1.5, 0.8 + view.k / 10);
      s.g.setAttribute('transform', 'translate(' + s.x + ',' + s.y + ') scale(' + sc.toFixed(4) + ')');
      if (s.pin) { s.g.style.display = view.k >= 3 ? '' : 'none'; }
    });
  }
  var anim = 0;
  function flyTo(k, x, y) {
    cancelAnimationFrame(anim);
    var from = { k: view.k, x: view.x, y: view.y }, t0 = performance.now();
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { view.k = k; view.x = x; view.y = y; apply(); return; }
    (function step(now) {
      var u = Math.min(1, (now - t0) / 420), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      view.k = from.k + (k - from.k) * e; view.x = from.x + (x - from.x) * e; view.y = from.y + (y - from.y) * e;
      apply();
      if (u < 1) { anim = requestAnimationFrame(step); }
    })(t0);
  }
  function fitBox(x0, y0, x1, y1, maxK) {
    var k = Math.min(maxK || 14, W / (x1 - x0), H / (y1 - y0));
    k = Math.max(1, k);
    flyTo(k, W / 2 - k * (x0 + x1) / 2, H / 2 - k * (y0 + y1) / 2);
  }
  function fitPoints(ids, pad, maxK) {
    var xs = [], ys = [];
    ids.forEach(function (c) { var m = M.mark[c] || M.region[c]; if (m) { xs.push(m[0]); ys.push(m[1]); } });
    if (!xs.length) { return; }
    fitBox(Math.min.apply(0, xs) - pad, Math.min.apply(0, ys) - pad, Math.max.apply(0, xs) + pad, Math.max.apply(0, ys) + pad, maxK);
  }
  function focusCountry(c) {
    var p = pathById[c];
    if (!p) { return; }
    var b = p.getBBox(), m = M.mark[c];
    // very wide shapes (overseas territories, Alaska) – centre on the marker instead
    if (m && (b.width > 150 || b.height > 110)) { fitBox(m[0] - 70, m[1] - 45, m[0] + 70, m[1] + 45, 6); return; }
    if (m && (b.width > 60)) { fitBox(m[0] - 28, m[1] - 20, m[0] + 28, m[1] + 20, 12); return; }
    var pad = Math.max(7, b.width * 0.45, b.height * 0.45);
    fitBox(b.x - pad, b.y - pad, b.x + b.width + pad, b.y + b.height + pad, 14);
  }
  var EUROPE = ['620', '826', '246', '380', '616', '250', '752'];
  var AMERICAS = ['124', '032', '840', '780'];
  var views = [
    { id: 'world', fn: function () { flyTo(1, 0, 0); } },
    { id: 'europe', fn: function () { fitPoints(EUROPE, 22, 8); } },
    { id: 'americas', fn: function () { fitPoints(AMERICAS, 40, 4); } }
  ];

  function svgPoint(evt) {
    var r = mapEl.getBoundingClientRect(), s = W / r.width;
    return { x: (evt.clientX - r.left) * s, y: (evt.clientY - r.top) * s, s: s };
  }
  function zoomAt(px, py, f) {
    var k = Math.max(1, Math.min(22, view.k * f)); f = k / view.k;
    view.x = px - (px - view.x) * f; view.y = py - (py - view.y) * f; view.k = k; apply();
  }
  mapEl.addEventListener('wheel', function (e) {
    e.preventDefault(); cancelAnimationFrame(anim);
    var p = svgPoint(e); zoomAt(p.x, p.y, Math.exp(-e.deltaY * (e.ctrlKey ? 0.012 : 0.0022)));
  }, { passive: false });
  var ptrs = {}, moved = 0, pinch = 0;
  mapEl.addEventListener('pointerdown', function (e) {
    ptrs[e.pointerId] = svgPoint(e); moved = 0; cancelAnimationFrame(anim);
    var ids = Object.keys(ptrs);
    if (ids.length === 2) { pinch = dist(ptrs[ids[0]], ptrs[ids[1]]); }
  });
  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  window.addEventListener('pointermove', function (e) {
    if (!ptrs[e.pointerId]) { return; }
    var p = svgPoint(e), prev = ptrs[e.pointerId], ids = Object.keys(ptrs);
    if (ids.length === 1) {
      moved += Math.abs(p.x - prev.x) / p.s + Math.abs(p.y - prev.y) / p.s;
      if (moved > 4) { mapEl.classList.add('dragging'); hideTip(); view.x += p.x - prev.x; view.y += p.y - prev.y; apply(); }
    } else if (ids.length === 2) {
      ptrs[e.pointerId] = p;
      var a = ptrs[ids[0]], b = ptrs[ids[1]], d = dist(a, b);
      if (pinch > 0) { zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, d / pinch); }
      pinch = d; moved = 99;
    }
    ptrs[e.pointerId] = p;
  });
  function endPtr(e) { delete ptrs[e.pointerId]; pinch = 0; mapEl.classList.remove('dragging'); }
  window.addEventListener('pointerup', endPtr);
  window.addEventListener('pointercancel', endPtr);

  function targetOf(e) {
    var n = e.target;
    while (n && n !== mapEl) {
      if (n.dataset && (n.dataset.c || n.dataset.r)) { return n; }
      n = n.parentNode;
    }
    return null;
  }
  mapEl.addEventListener('click', function (e) {
    if (moved > 4) { return; }
    var n = targetOf(e); if (!n) { return; }
    if (n.dataset.r) { select(D.regions[n.dataset.r].country, n.dataset.r, true); }
    else { select(n.dataset.c, null, true); }
  });
  mapEl.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') { return; }
    var n = targetOf(e); if (!n) { return; }
    e.preventDefault();
    if (n.dataset.r) { select(D.regions[n.dataset.r].country, n.dataset.r, true); }
    else { select(n.dataset.c, null, true); }
    $('panel').focus();
  });
  function hideTip() { tip.hidden = true; }
  mapEl.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch' || mapEl.classList.contains('dragging')) { return; }
    var n = targetOf(e);
    if (!n) { hideTip(); return; }
    var r = stage.getBoundingClientRect();
    tip.textContent = '';
    if (n.dataset.r) {
      var reg = D.regions[n.dataset.r];
      tip.appendChild(document.createTextNode(L(reg) + ' · ' + cname(reg.country)));
    } else {
      tip.appendChild(document.createTextNode(cname(n.dataset.c) + ' · '));
      tip.appendChild(el('b', null, countLabel(n.dataset.c)));
    }
    tip.style.left = (e.clientX - r.left) + 'px'; tip.style.top = (e.clientY - r.top) + 'px';
    tip.hidden = false;
  });
  mapEl.addEventListener('pointerleave', hideTip);
  $('zin').addEventListener('click', function () { zoomAt(W / 2, H / 2, 1.6); });
  $('zout').addEventListener('click', function () { zoomAt(W / 2, H / 2, 1 / 1.6); });

  // ---------- cards
  function avatar(p, cls) {
    if (p.photo) {
      var img = el('img', cls || 'ava'); img.src = p.photo; img.alt = ''; img.loading = 'lazy'; img.width = 112; img.height = 112;
      return img;
    }
    var initials = p.en.split(/\s+/).map(function (w) { return w[0]; }).slice(0, 2).join('');
    return el('div', (cls || 'ava') + ' ava ph', initials);
  }
  function tags(p) {
    var box = el('div', 'tags');
    box.appendChild(el('span', 'tag' + (p.type === 'gov' ? ' t-gov' : ''), t('t_' + p.type)));
    if (p.party) { box.appendChild(el('span', 'tag', p.party)); }
    if (p.statements.every(function (s) { return s.met; })) { box.appendChild(el('span', 'tag t-met', t('meeting'))); }
    return box;
  }
  function card(p) {
    var b = el('button', 'pcard'); b.type = 'button';
    b.appendChild(avatar(p));
    var d = el('span');
    d.appendChild(el('span', 'nm', L(p)));
    d.appendChild(el('span', 'rl', L(p.role)));
    d.appendChild(tags(p));
    b.appendChild(d);
    b.addEventListener('click', function () { openPerson(p.id); });
    return b;
  }
  function meta(s) {
    var m = el('div', 'meta');
    m.appendChild(el('span', null, fmtDate(s.date)));
    m.appendChild(link(s.src, t('source') + ' ↗'));
    if (s.link) { m.appendChild(link(s.link, t('original') + ' ↗')); }
    return m;
  }

  // ---------- panel
  var panel = $('panel');
  function panelHome() {
    panel.textContent = '';
    panel.appendChild(el('h3', null, t('pickH')));
    panel.appendChild(el('p', 'hint', t('pickP')));
    var gk = Object.keys(D.groups)[0];
    if (gk) {
      var gb = el('ul', 'clist'), li0 = el('li'), b0 = el('button'); b0.type = 'button';
      b0.appendChild(el('span', null, '★ ' + L(D.groups[gk])));
      var gn = D.people.filter(function (p) { return p.group === gk; }).length;
      b0.appendChild(el('span', 'n', num(gn) + ' ' + t('personN')));
      b0.addEventListener('click', function () { selectGroup(gk); });
      li0.appendChild(b0); gb.appendChild(li0); panel.appendChild(gb);
      panel.appendChild(el('div', 'grp', t('allCountries')));
    }
    var ul = el('ul', 'clist');
    codes.forEach(function (c) {
      var li = el('li'), b = el('button'); b.type = 'button';
      b.appendChild(el('span', null, cname(c)));
      b.appendChild(el('span', 'n', countLabel(c)));
      b.addEventListener('click', function () { select(c, null, true); });
      li.appendChild(b); ul.appendChild(li);
    });
    panel.appendChild(ul);
  }
  function panelHead(title, sub) {
    var top = el('div', 'panel-top');
    top.appendChild(el('h3', null, title));
    var back = el('button', 'back', '← ' + t('allCountries')); back.type = 'button';
    if (lang === 'fa') { back.textContent = t('allCountries') + ' ←'; }
    back.addEventListener('click', function () { select(null); views[0].fn(); setView('world'); });
    top.appendChild(back);
    panel.appendChild(top);
    panel.appendChild(el('p', 'sub', sub));
  }
  function panelCountry(c, region) {
    var s = byCountry[c];
    panel.textContent = '';
    panelHead(region ? L(D.regions[region]) : cname(c), region ? cname(c) : countLabel(c));
    if (region) {
      var all = el('button', 'chip', t('wholeCountry') + ': ' + cname(c)); all.type = 'button';
      all.addEventListener('click', function () { select(c, null, true); });
      panel.appendChild(all);
    }
    if (!region) {
      s.notes.forEach(function (n) {
        var box = el('div', 'note');
        box.appendChild(el('strong', null, t('voters')));
        box.appendChild(el('span', null, lang === 'fa' ? n.fa : n.en));
        box.appendChild(meta(n));
        panel.appendChild(box);
      });
    }
    var groups = {}, order = [];
    s.people.forEach(function (p) {
      if (region && p.region !== region) { return; }
      var key = p.region || '';
      if (!groups[key]) { groups[key] = []; order.push(key); }
      groups[key].push(p);
    });
    order.sort(function (a, b) { return (a === '') - (b === '') || L(D.regions[a]).localeCompare(L(D.regions[b])); });
    var multi = order.length > 1 || (order[0] && order[0] !== '');
    order.forEach(function (key) {
      if (multi && !region) { panel.appendChild(el('div', 'grp', key ? L(D.regions[key]) : t('national'))); }
      else if (!multi && !region) { panel.appendChild(el('div', 'grp', t('people'))); }
      groups[key].forEach(function (p) { panel.appendChild(card(p)); });
    });
    if (!region && s.actions.length) {
      panel.appendChild(el('div', 'grp', t('gov')));
      s.actions.forEach(function (a) {
        var box = el('div', 'act');
        box.appendChild(el('h4', null, L(a.title)));
        var body = el('p', null, lang === 'fa' ? a.fa : a.en);
        if (lang === 'fa') { body.className = 'fa-post'; }
        box.appendChild(body);
        box.appendChild(meta(a));
        panel.appendChild(box);
      });
    }
    panel.scrollTop = 0;
  }
  function panelGroup(g) {
    panel.textContent = '';
    var list = D.people.filter(function (p) { return p.group === g; });
    panelHead(L(D.groups[g]), num(list.length) + ' ' + t('personN'));
    panel.appendChild(el('p', 'hint', t('members')));
    var by = {}, order = [];
    list.forEach(function (p) { if (!by[p.country]) { by[p.country] = []; order.push(p.country); } by[p.country].push(p); });
    order.forEach(function (c) {
      panel.appendChild(el('div', 'grp', cname(c)));
      by[c].forEach(function (p) { panel.appendChild(card(p)); });
    });
    panel.scrollTop = 0;
  }
  function paintSel() {
    Object.keys(pathById).forEach(function (c) { pathById[c].classList.toggle('sel', c === sel.country); });
    Object.keys(markById).forEach(function (c) { markById[c].classList.toggle('sel', c === sel.country); });
    Object.keys(pinById).forEach(function (r) { pinById[r].classList.toggle('sel', r === sel.region); });
  }
  function renderPanel() {
    if (sel.group) { panelGroup(sel.group); }
    else if (sel.country) { panelCountry(sel.country, sel.region); }
    else { panelHome(); }
    paintSel();
  }
  function setHash() {
    var h = sel.group ? '#g=' + sel.group : sel.country ? '#c=' + sel.country + (sel.region ? '&r=' + sel.region : '') : '#';
    try { history.replaceState(null, '', h === '#' ? location.pathname + location.search : h); } catch (e) {}
  }
  function select(c, region, fly) {
    sel = { country: c && byCountry[c] ? c : null, region: region || null, group: null };
    renderPanel(); setHash(); setView(null);
    if (fly && sel.country) {
      if (sel.region && M.region[sel.region]) { var m = M.region[sel.region]; fitBox(m[0] - 14, m[1] - 10, m[0] + 14, m[1] + 10, 16); }
      else { focusCountry(sel.country); }
    }
    if (fly && window.matchMedia('(max-width: 980px)').matches && sel.country) {
      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
  function selectGroup(g) {
    sel = { country: null, region: null, group: g };
    renderPanel(); setHash(); setView('europe'); views[1].fn();
  }

  // ---------- view chips
  var viewBox = $('views'), viewBtns = {};
  function setView(id) { Object.keys(viewBtns).forEach(function (k) { viewBtns[k].setAttribute('aria-pressed', String(k === id)); }); }
  function buildViews() {
    viewBox.textContent = ''; viewBtns = {};
    views.forEach(function (v) {
      var b = el('button', 'chip', t('v' + v.id.charAt(0).toUpperCase() + v.id.slice(1))); b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { v.fn(); setView(v.id); });
      viewBox.appendChild(b); viewBtns[v.id] = b;
    });
    Object.keys(D.groups).forEach(function (g) {
      var b = el('button', 'chip', L(D.groups[g])); b.type = 'button';
      b.appendChild(el('span', 'n', num(D.people.filter(function (p) { return p.group === g; }).length)));
      b.addEventListener('click', function () { selectGroup(g); });
      viewBox.appendChild(b);
    });
  }

  // ---------- dialog
  var dlg = $('dlg'), dlgBody = $('dlg-body');
  function openPerson(id) {
    var p = personById[id]; if (!p) { return; }
    dlgBody.textContent = '';
    var who = el('div', 'who');
    who.appendChild(avatar(p, 'big'));
    var d = el('div');
    var h = el('h3', null, L(p)); h.id = 'dlg-name'; d.appendChild(h);
    d.appendChild(el('p', 'rl', L(p.role)));
    var loc = cname(p.country);
    if (p.region) { loc = L(D.regions[p.region]) + ' · ' + loc; }
    if (p.group) { loc += ' · ' + L(D.groups[p.group]); }
    d.appendChild(el('p', 'loc', loc));
    d.appendChild(tags(p));
    who.appendChild(d); dlgBody.appendChild(who);
    if (p.caveat) { dlgBody.appendChild(el('p', 'caveat', L(p.caveat))); }
    p.statements.forEach(function (s) {
      var box = el('div', 'st');
      if (lang === 'fa') {
        box.appendChild(el('span', 'lbl', s.met ? t('meeting') : t('report')));
        box.appendChild(el('p', 'fa', s.fa));
      } else {
        box.appendChild(el('span', 'lbl', s.met ? t('meeting') : s.q ? (s.orig ? t('quoteO') : t('quoteT')) : t('report')));
        if (s.q) { box.appendChild(el('blockquote', null, '“' + s.en + '”')); }
        else { box.appendChild(el('p', 'rep', s.en)); }
        if (s.note) { box.appendChild(el('p', 'ctx', s.note)); }
        var det = el('details');
        det.appendChild(el('summary', null, t('showFa')));
        var fa = el('p', 'fa', s.fa); fa.lang = 'fa'; det.appendChild(fa);
        box.appendChild(det);
      }
      box.appendChild(meta(s));
      dlgBody.appendChild(box);
    });
    var links = el('div', 'links');
    if (p.wiki) { links.appendChild(link(p.wiki, t('wiki') + ' ↗', 'btn')); }
    dlgBody.appendChild(links);
    if (p.credit) {
      var pc = el('p', 'pc', t('photo') + ': ' + (p.credit.by || 'Wikimedia Commons') + ' · ' + (p.credit.lic || '') + ' · ');
      pc.appendChild(link(p.credit.url, 'Wikimedia Commons'));
      dlgBody.appendChild(pc);
    }
    $('dlg-x').setAttribute('aria-label', t('close'));
    if (dlg.showModal) { if (!dlg.open) { dlg.showModal(); } } else { dlg.setAttribute('open', ''); }
    dlg.scrollTop = 0;
  }
  $('dlg-x').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) { dlg.close(); } });

  // ---------- directory
  var typeFilter = 'all', query = '';
  var typeDefs = [['all', 'tAll'], ['gov', 't_gov'], ['elected', 't_elected'], ['party', 't_party'], ['local', 't_local'], ['ep', null]];
  function buildTypes() {
    var box = $('types'); box.textContent = '';
    typeDefs.forEach(function (d) {
      var b = el('button', 'chip', d[1] ? t(d[1]) : L(D.groups.ep)); b.type = 'button';
      b.setAttribute('aria-pressed', String(typeFilter === d[0]));
      b.addEventListener('click', function () { typeFilter = d[0]; buildTypes(); renderDir(); });
      box.appendChild(b);
    });
  }
  function matches(p) {
    if (typeFilter === 'ep' ? p.group !== 'ep' : typeFilter !== 'all' && p.type !== typeFilter) { return false; }
    if (!query) { return true; }
    var c = D.countries[p.country], r = p.region ? D.regions[p.region] : {};
    var hay = [p.en, p.fa, p.party, p.role.en, p.role.fa, c.en, c.fa, r.en, r.fa].join(' ').toLowerCase();
    return query.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
  }
  function renderDir() {
    var dir = $('dir'); dir.textContent = ''; var shown = 0;
    codes.forEach(function (c) {
      var list = byCountry[c].people.filter(matches); if (!list.length) { return; }
      shown += list.length;
      var g = el('div', 'dgroup'), h = el('h3'), hb = el('button', null, cname(c)); hb.type = 'button';
      hb.addEventListener('click', function () { select(c, null, true); $('map-section').scrollIntoView({ behavior: 'smooth' }); });
      h.appendChild(hb); h.appendChild(el('span', 'n', num(list.length)));
      g.appendChild(h);
      var grid = el('div', 'dgrid'); list.forEach(function (p) { grid.appendChild(card(p)); });
      g.appendChild(grid); dir.appendChild(g);
    });
    $('empty').hidden = shown > 0;
  }
  $('q').addEventListener('input', function (e) { query = e.target.value.trim().toLowerCase(); renderDir(); });

  // ---------- Crown Prince: quotes and upcoming events
  function renderPrince() {
    var box = $('words'); box.textContent = '';
    D.words.forEach(function (w) {
      var f = el('figure', 'word');
      f.appendChild(el('blockquote', null, lang === 'fa' ? '«' + w.fa + '»' : '“' + w.en + '”'));
      var c = el('figcaption', 'meta');
      if (w.ctx) { c.appendChild(el('span', null, L(w.ctx))); }
      c.appendChild(el('span', null, fmtDate(w.date)));
      c.appendChild(link(w.src, t('source') + ' ↗'));
      f.appendChild(c); box.appendChild(f);
    });
    var ev = $('events'), today = new Date().toISOString().slice(0, 10); ev.textContent = '';
    D.events.forEach(function (e) {
      if (e.end < today) { return; }
      var a = el('div', 'act');
      a.appendChild(el('p', 'when', L(e.when)));
      a.appendChild(el('h4', null, L(e.title)));
      a.appendChild(el('p', null, L(e.text)));
      var m = el('div', 'meta');
      m.appendChild(link(e.url, 'iranopasmigirim.com ↗')); m.appendChild(link(e.src, t('source') + ' ↗'));
      a.appendChild(m); ev.appendChild(a);
    });
    $('events-box').hidden = !ev.children.length;
  }

  // ---------- static text
  function renderStatic() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.title = t('brand');
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    Array.prototype.forEach.call(document.querySelectorAll('.lang button'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    $('q').placeholder = t('searchLabel');
    $('zin').setAttribute('aria-label', t('zin')); $('zout').setAttribute('aria-label', t('zout'));
    var stats = $('stats'); stats.textContent = '';
    var nSt = D.people.reduce(function (a, p) { return a + p.statements.length; }, 0);
    [[D.people.length, 'sPeople'], [codes.length, 'sCountries'], [nSt, 'sStatements']].forEach(function (s) {
      var d = el('div'); d.appendChild(el('dd', null, num(s[0]))); d.appendChild(el('dt', null, t(s[1]))); stats.appendChild(d);
    });
    scaled.forEach(function (s) { if (s.label) { s.label.textContent = lang === 'fa' ? 'ایران' : 'IRAN'; } });
    Object.keys(markById).forEach(function (c) {
      markById[c].setAttribute('aria-label', cname(c) + ', ' + countLabel(c));
      var n = byCountry[c].people.length; markById[c].querySelector('text').textContent = n ? num(n) : '';
    });
    Object.keys(pinById).forEach(function (r) { pinById[r].setAttribute('aria-label', L(D.regions[r]) + ', ' + cname(D.regions[r].country)); });
    var cr = $('credits'); cr.textContent = '';
    D.people.forEach(function (p) {
      if (!p.credit) { return; }
      var li = el('li', null, p.en + ' — ' + (p.credit.by || 'Wikimedia Commons') + ', ' + (p.credit.lic || '') + ' ');
      li.appendChild(link(p.credit.url, '↗')); cr.appendChild(li);
    });
    buildViews(); buildTypes(); renderDir(); renderPanel(); renderPrince();
  }
  Array.prototype.forEach.call(document.querySelectorAll('.lang button'), function (b) {
    b.addEventListener('click', function () {
      lang = b.dataset.lang; try { localStorage.setItem('wtv-lang', lang); } catch (e) {}
      if (dlg.open) { dlg.close(); }
      renderStatic();
    });
  });

  // ---------- boot
  apply();
  var h = location.hash.replace(/^#/, ''), params = {};
  h.split('&').forEach(function (kv) { var i = kv.indexOf('='); if (i > 0) { params[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); } });
  if (params.g && D.groups[params.g]) { sel.group = params.g; }
  else if (params.c && byCountry[params.c]) { sel.country = params.c; if (params.r && D.regions[params.r] && D.regions[params.r].country === params.c) { sel.region = params.r; } }
  renderStatic();
  if (!sel.country && !sel.group) { setView('world'); }
  else if (sel.country) { requestAnimationFrame(function () { focusCountry(sel.country); }); }
  else { views[1].fn(); }
})();
