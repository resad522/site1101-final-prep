(function () {
  "use strict";

  var TOPICS = window.SITE_TOPICS;
  var SRC = {
    "01": "01_intro", "02": "02_binary_logic", "03": "03_hardware", "04": "04_algorithms",
    "05": "05_software", "06": "06_networks", "07": "07_internet_www", "08": "08_databases",
    "09": "09_AI", "10": "10_SDLC", "11": "11_ethics"
  };
  var KEY = "site1101-answers-v2";
  var OLD_KEY = "site1101-answers-v1"; // saved before option E existed
  var main = document.getElementById("main");
  var side = document.getElementById("side-list");
  var pick = document.getElementById("pick");

  // Every question gets a stable id "topic-index"; saved answers are stored under it.
  var ALL = {};
  TOPICS.forEach(function (t) {
    t.questions.forEach(function (q, i) {
      q.id = t.id + "-" + (i + 1);
      q.topic = t;
      ALL[q.id] = q;
    });
  });

  // The midterm questions: ids "M-1"... They have a topic, but stay out of its quiz and of the other exams.
  var MIDTERM = (window.SITE_MIDTERM || []).map(function (q, i) {
    q.id = "M-" + (i + 1);
    q.topic = TOPICS[+q.t - 1];
    ALL[q.id] = q;
    return q.id;
  });
  function isMidterm(id) { return id.indexOf("M-") === 0; }

  // The order on the topic page: old, new and typed questions are mixed evenly, and the first ones are new.
  // It is the same on every visit, and the ids above do not depend on it.
  function mixed(t) {
    var seed = +t.id * 7919 + 26;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var groups = [[], [], []];
    t.questions.forEach(function (q) { groups[q.w ? 2 : q.added ? 1 : 0].push(q); });
    var out = [];
    groups.forEach(function (g, k) {
      for (var i = g.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), x = g[i]; g[i] = g[j]; g[j] = x; }
      var start = k === 0 ? 0.15 : 0;
      g.forEach(function (q, i) { out.push({ q: q, at: start + (1 - start) * (i + rnd()) / g.length }); });
    });
    return out.sort(function (a, b) { return a.at - b.at; }).map(function (x) { return x.q; });
  }
  TOPICS.forEach(function (t) { t.order = mixed(t); });

  var answers = {}; // id -> letters chosen, e.g. "AC"
  try {
    var stored = localStorage.getItem(KEY);
    if (stored) answers = JSON.parse(stored) || {};
    else {
      // Convert answers given when questions had four options: a fully correct one stays correct.
      var old = JSON.parse(localStorage.getItem(OLD_KEY)) || {};
      Object.keys(old).forEach(function (id) {
        if (ALL[id]) answers[id] = old[id] === ALL[id].a.replace("E", "") ? ALL[id].a : old[id];
      });
      localStorage.setItem(KEY, JSON.stringify(answers));
    }
  } catch (e) { answers = answers || {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(answers)); } catch (e) { /* the page works without storage */ } }

  var onlyWrong = false;
  var KINDS = { all: "Hamısı", choice: "Seçimli", typed: "Yazmalı" };
  var kind = "all";
  // Every exam ever started, oldest first: { n, name, at, ids, picks, done, right }. It stays in this browser.
  var EXAM_KEY = "site1101-exams-v1";
  var exams = [];
  try { exams = JSON.parse(localStorage.getItem(EXAM_KEY)) || []; } catch (e) { exams = []; }
  exams = exams.filter(function (x) { return x && x.ids && x.ids.every(function (id) { return ALL[id]; }); });
  function saveExams() { try { localStorage.setItem(EXAM_KEY, JSON.stringify(exams)); } catch (e) { /* the page works without storage */ } }
  var exam = null; // the exam that is open now

  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fmt(s) {
    var codes = [], blocks = [];
    s = esc(s).replace(/\n?```([\s\S]+?)```/g, function (_, c) { blocks.push(c); return "\u0002" + (blocks.length - 1) + "\u0002"; });
    s = s.replace(/`([^`]+)`/g, function (_, c) { codes.push(c); return "\u0001" + (codes.length - 1) + "\u0001"; });
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[\s(])_([^_]+)_(?=[\s,.;:)]|$)/g, "$1<em>$2</em>");
    return s.replace(/\u0001(\d+)\u0001/g, function (_, n) { return "<code>" + codes[+n] + "</code>"; })
      .replace(/\u0002(\d+)\u0002/g, function (_, n) { return '<code class="block" lang="en">' + blocks[+n] + "</code>"; });
  }
  // Typed answers: case, hyphens, articles, Azerbaijani i/ı and one wrong letter in a longer word are forgiven.
  function norm(s) {
    s = String(s).replace(/[İı]/g, "i").toLowerCase().replace(/[`"'“”‘’]/g, "").replace(/^\s*[-–−]\s*(?=\d)/, "−").replace(/[-_\s]+/g, " ").replace(/^ | $|[.!?]+ ?$/g, "").replace(/^(a|an|the) /, "");
    return /^\d+,\d+$/.test(s) ? s.replace(",", ".") : s;
  }
  function near(a, b) { // at most one letter added, missing, changed or swapped with its neighbour
    // The first letter must be right: "synchronous" is not a typo of "asynchronous".
    if (a[0] !== b[0] || Math.abs(a.length - b.length) > 1) return false;
    var i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    var x = a.slice(i), y = b.slice(i);
    return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
  }
  function ok(q, val) {
    if (!val) return false;
    if (!q.w) return val === q.a;
    var v = norm(val);
    if (/^−?\d+(\.\d+)?$/.test(norm(q.w[0]))) v = v.replace(/^(−?\d[\d., ]*?) ?(%|[a-z]{2,})$/, "$1"); // "16 seconds" counts as 16
    return q.w.some(function (w) { w = norm(w); return v === w || (w.length > 5 && !/\d/.test(w) && near(v, w)); });
  }
  function stats(list) {
    var done = 0, right = 0;
    list.forEach(function (q) { if (answers[q.id]) { done++; if (ok(q, answers[q.id])) right++; } });
    return { done: done, right: right, total: list.length };
  }
  function wrongList() { return Object.keys(ALL).map(function (k) { return ALL[k]; }).filter(function (q) { return answers[q.id] && !ok(q, answers[q.id]); }); }

  /* ---------- questions ---------- */

  function questionHTML(q, num, total, chosen, done, mode) {
    var right = done && ok(q, chosen);
    var cls = "q" + (done ? " done " + (right ? "right" : "wrong") : "");
    var opts = q.w ? typedHTML(q, chosen, done, right, mode) : q.o.map(function (text, i) {
      var l = "ABCDE"[i], isKey = q.a.indexOf(l) >= 0, picked = chosen.indexOf(l) >= 0, tag = "", c = "opt";
      if (done) {
        if (isKey) { c += " is-key"; tag = picked ? "✓ Düzgün" : "Bunu buraxdın"; }
        else if (picked) { c += " is-miss"; tag = "✗ Səhv seçim"; }
      }
      if (done && isKey && !chosen) tag = "✓ Düzgün";
      var id = mode + "-" + q.id + "-" + l;
      return '<label class="' + c + '" for="' + id + '"><input type="checkbox" id="' + id + '" value="' + l + '"' + (picked ? " checked" : "") + (done ? " disabled" : "") + '><span class="l">' + l + "</span><span>" + fmt(text) + '</span><span class="r">' + tag + "</span></label>";
    }).join("");
    var foot = "";
    if (mode === "topic") {
      foot = '<div class="q-foot">' + (done ? '<button type="button" data-act="retry">Yenidən cavabla</button>' : '<button type="button" class="main" data-act="check"' + (chosen ? "" : " disabled") + ">Yoxla</button>") + "</div>";
    }
    var state = done ? (right ? "Düzgün" : chosen ? "Səhv" : "Cavabsız") : "";
    return '<article class="' + cls + '" data-id="' + q.id + '"><div class="q-head"><span>Sual ' + num + " / " + total + "</span>" + (mode === "topic" && !onlyWrongView() ? "" : "<span>Mövzu " + q.topic.id + "</span>") + (q.w ? "<span>Yazmalı</span>" : "") + "<b>" + state + '</b></div><p class="q-text">' + fmt(q.q) + '</p><div role="group" aria-label="' + (q.w ? "Cavab" : "Variantlar") + '">' + opts + "</div>" + foot + (done ? '<p class="why"><strong>İzah.</strong> ' + fmt(q.e) + "</p>" : "") + "</article>";
  }
  function typedHTML(q, chosen, done, right, mode) {
    var id = mode + "-" + q.id + "-w";
    return '<div class="typed"><label for="' + id + '">Cavabın</label><input type="text" id="' + id + '" value="' + esc(chosen) + '"' + (done ? " disabled" : "") + ' lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">' +
      (done ? '<span class="key">Düzgün cavab: <strong>' + esc(q.w[0]) + "</strong></span>" : "") + "</div>";
  }
  function onlyWrongView() { return location.hash === "#wrong"; }
  function readPicks(card) {
    var typed = card.querySelector('input[type="text"]');
    if (typed) return typed.value.trim();
    return Array.prototype.map.call(card.querySelectorAll("input:checked"), function (i) { return i.value; }).join("");
  }

  /* ---------- views ---------- */

  function home() {
    var all = stats(Object.keys(ALL).filter(function (k) { return !isMidterm(k); }).map(function (k) { return ALL[k]; }));
    var rows = TOPICS.map(function (t) {
      var s = stats(t.questions);
      return '<li><a href="#t' + t.id + '"><span class="n">' + t.id + '</span><span class="t">' + esc(t.title) + '</span><span class="p">' + (s.done ? s.right + " düzgün / " : "") + s.total + ' sual</span><span class="s">' + esc(t.weeks) + " · " + esc(t.sub) + "</span></a></li>";
    }).join("");
    main.innerHTML = "<h1>SITE 1101 final hazırlığı</h1>" +
      '<p class="lead">Bütün həftələrin qeydləri və ' + all.total + " məşq sualı. Final: 26 dekabr, şənbə.</p>" +
      '<p>Hər mövzuda əvvəlcə qısa qeydlər, sonra suallar var. Bir sualın bir və ya bir neçə düzgün cavabı ola bilər; xal yalnız düzgün variantların hamısı seçiləndə verilir. <strong>Yazmalı</strong> suallarda boşluğa uyğun termini və ya rəqəmi ingiliscə yazırsan. Suallar midterm üslubunda yazılıb, rəsmi imtahan sualları deyil.</p>' +
      (all.done ? "<p><strong>" + all.done + " sual cavablandı, " + all.right + " düzgün.</strong></p>" : "") +
      '<p><a href="#exam">Final formatında sınaqlar</a>: 25 sual, nəticələr faizlə saxlanılır.</p>' +
      '<h2>Mövzular</h2><ul class="toc">' + rows + "</ul>" +
      "<h2>Sualların tələləri</h2><ol class=\"traps\">" +
      "<li><strong>Qonşu anlayış.</strong> Iteration sualına recursion, switch sualına router nümunəsi qoyulur. Hər variant üçün soruş: bu hansı anlayışın nümunəsidir?</li>" +
      "<li><strong>Mütləq sözlər.</strong> <em>Always, never, only, must, guarantees, automatically, every</em> görəndə bir istisna axtar. İstisna tapılırsa, variant səhvdir.</li>" +
      "<li><strong>Dəyişdirilmiş rollar.</strong> Hədəf ölçmə kimi, təsir feedback kimi, DRAM cache kimi təqdim olunur.</li>" +
      "<li><strong>Yarısı doğru cümlə.</strong> Başlanğıcı düzgün, səbəbi isə səhv olur (\"…, because …\"). Cümləni axıra qədər oxu.</li>" +
      "<li><strong>Bir düzgün cavab tapıb dayanmaq.</strong> Sualların çoxunda bir neçə düzgün cavab var. Variantların hər birini ayrıca yoxla.</li></ol>";
  }

  function topic(t) {
    var s = stats(t.questions);
    var i = TOPICS.indexOf(t);
    var notes = t.notes.map(function (n) {
      var items = n.items.map(function (x) {
        var warn = x.indexOf("**Diqqət**") === 0 || x.indexOf("**Important**") === 0;
        return "<li" + (warn ? ' class="warn"' : "") + ">" + fmt(x) + "</li>";
      }).join("");
      return '<section class="note' + (n.items.length > 4 ? " wide" : "") + '"><h3>' + esc(n.h) + "</h3><ul>" + items + "</ul></section>";
    }).join("");
    var list = t.order.filter(function (q) { return (kind === "all" || (kind === "typed") === !!q.w) && (!onlyWrong || (answers[q.id] && !ok(q, answers[q.id]))); });
    var qs = list.map(function (q) { return questionHTML(q, t.order.indexOf(q) + 1, t.questions.length, answers[q.id] || "", !!answers[q.id], "topic"); }).join("") ||
      "<p>Bu siyahıda səhv cavabın yoxdur.</p>";
    var prev = TOPICS[i - 1], next = TOPICS[i + 1];
    main.innerHTML = '<div class="meta"><span>Mövzu ' + t.id + "</span><span>" + esc(t.weeks) + '</span><a href="https://ada-site.github.io/SITE-1101/notes/' + SRC[t.id] + '/" target="_blank" rel="noopener">Kursun tam qeydi</a></div><h1>' + esc(t.title) + '</h1><p class="lead">' + esc(t.sub) + "</p>" +
      '<h2>Qeydlər</h2><div class="notes">' + notes + "</div>" +
      '<h2 id="questions">Suallar</h2><div class="bar kinds" role="group" aria-label="Sual tipi">' + Object.keys(KINDS).map(function (k) { return '<button type="button" data-kind="' + k + '" aria-pressed="' + (k === kind) + '">' + KINDS[k] + " (" + t.questions.filter(function (q) { return k === "all" || (k === "typed") === !!q.w; }).length + ")</button>"; }).join("") + '</div><div class="bar"><span class="score" id="score"></span><button type="button" id="only" aria-pressed="' + onlyWrong + '">Yalnız səhvlərim</button><button type="button" id="reset">Bu mövzunu sıfırla</button></div><div id="qs">' + qs + "</div>" +
      '<div class="pager"><span>' + (prev ? '<a href="#t' + prev.id + '">← ' + prev.id + ". " + esc(prev.title) + "</a>" : "") + "</span><span>" + (next ? '<a href="#t' + next.id + '">' + next.id + ". " + esc(next.title) + " →</a>" : "") + "</span></div>";
    setScore(s);
    Array.prototype.forEach.call(main.querySelectorAll("[data-kind]"), function (b) {
      b.onclick = function () { kind = b.dataset.kind; topic(t); main.querySelector('[data-kind="' + kind + '"]').focus(); document.getElementById("questions").scrollIntoView(); };
    });
    document.getElementById("only").onclick = function () { onlyWrong = !onlyWrong; topic(t); document.getElementById("only").focus(); document.getElementById("questions").scrollIntoView(); };
    document.getElementById("reset").onclick = function () {
      if (this.dataset.sure) { t.questions.forEach(function (q) { delete answers[q.id]; }); save(); onlyWrong = false; topic(t); nav(); document.getElementById("questions").scrollIntoView(); }
      else { this.dataset.sure = "1"; this.textContent = "Cavablar silinsin? Təsdiqlə"; }
    };
  }
  function setScore(s) {
    var el = document.getElementById("score");
    if (el) el.textContent = s.done ? s.right + " düzgün, " + (s.done - s.right) + " səhv, " + (s.total - s.done) + " qalıb" : s.total + " sual";
  }

  function wrongView() {
    var list = wrongList();
    main.innerHTML = '<h1>Səhvlərim</h1><p class="lead">' + (list.length ? "Bütün mövzulardan səhv cavabladığın " + list.length + " sual. Yenidən cavablayıb düzgün seçsən, növbəti açılışda siyahıdan çıxır." : "Hələ səhv cavab yoxdur. Mövzulardakı sualları cavabladıqca səhvlər burada toplanır.") + '</p><div id="qs">' + list.map(function (q, i) { return questionHTML(q, i + 1, list.length, answers[q.id], true, "topic"); }).join("") + "</div>";
  }

  var VARIANTS = (window.SITE_VARIANTS || []).filter(function (v) { return v.every(function (id) { return ALL[id]; }); });
  var SCOPES = { all: ["Bütün mövzular (1–11)", 1, 11], late: ["Midtermdən sonra (6–11)", 6, 11], early: ["Midtermə qədər (1–5)", 1, 5] };
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  function isChoice(q) { return !q.w; }
  function isTyped(q) { return !!q.w; }
  function isEarly(q) { return +q.topic.id <= 5; }

  // The official structure of the final: before the midterm 3 + 2, after the midterm 15 + 5.
  // Only questions in the style of the real midterm are drawn (window.SITE_FINAL_POOL).
  var POOL = {};
  (window.SITE_FINAL_POOL || Object.keys(ALL)).forEach(function (id) { POOL[id] = true; });
  function drawFinal() {
    var c = function (q) { return POOL[q.id] && isChoice(q); }, t = function (q) { return POOL[q.id] && isTyped(q); };
    return shuffle(draw("early", 3, c).concat(draw("early", 2, t), draw("late", 15, c), draw("late", 5, t)));
  }
  // Draws evenly: one question per topic in turn, until the count is reached. Questions from earlier exams come last.
  function draw(scope, count, fits) {
    var used = {};
    exams.forEach(function (x) { x.ids.forEach(function (id) { used[id] = (used[id] || 0) + 1; }); });
    var pools = shuffle(TOPICS.filter(function (t) { return +t.id >= SCOPES[scope][1] && +t.id <= SCOPES[scope][2]; })).map(function (t) {
      return shuffle(fits ? t.questions.filter(fits) : t.questions.slice()).sort(function (a, b) { return (used[b.id] || 0) - (used[a.id] || 0); });
    });
    var out = [];
    while (out.length < count && pools.some(function (p) { return p.length; })) {
      pools.forEach(function (p) { if (p.length && out.length < count) out.push(p.pop().id); });
    }
    return shuffle(out);
  }

  function startExam(name, ids, ready) {
    var n = exams.reduce(function (m, x) { return Math.max(m, x.n); }, 0) + 1;
    exams.push({ n: n, name: name, at: Date.now(), ids: ids, picks: {}, done: false, right: 0, ready: ready || 0 });
    saveExams();
    location.hash = "#exam-" + n;
  }
  // Ready exams 3-20 were rebuilt once; an exam started from an older version keeps its own questions.
  function current(x) { return !!x.ready && !!VARIANTS[x.ready - 1] && x.ids.slice().sort().join() === VARIANTS[x.ready - 1].slice().sort().join(); }
  function pct(x) { return Math.round(x.right / x.ids.length * 100); }
  function answered(x) { return x.ids.filter(function (id) { return x.picks[id]; }).length; }
  function when(ms) {
    var d = new Date(ms), two = function (v) { return (v < 10 ? "0" : "") + v; };
    return two(d.getDate()) + "." + two(d.getMonth() + 1) + "." + d.getFullYear() + ", " + two(d.getHours()) + ":" + two(d.getMinutes());
  }
  function twoStep(b, text, act) { // the first press asks, the second one does it
    b.onclick = function () { if (b.dataset.sure) act(); else { b.dataset.sure = "1"; b.textContent = text; } };
  }

  function examList() {
    var done = exams.filter(function (x) { return x.done; });
    var history = exams.slice().reverse().map(function (x) {
      return '<li><a href="#exam-' + x.n + '"><span class="n">' + x.n + '</span><span class="t">' + esc(x.name) + (x.ready && !current(x) ? " (köhnə variant)" : "") + '</span><span class="p">' +
        (x.done ? "<strong>" + pct(x) + "%</strong> · " + x.right + " / " + x.ids.length : "Davam et · " + answered(x) + " / " + x.ids.length) +
        '</span><span class="s">' + when(x.at) + "</span>" + (x.done ? '<span class="pct"><i style="width:' + pct(x) + '%"></i></span>' : "") + "</a></li>";
    }).join("");
    var ready = VARIANTS.map(function (ids, i) {
      var tries = done.filter(function (x) { return x.ready === i + 1 && current(x); }), best = tries.length ? Math.max.apply(null, tries.map(pct)) : -1;
      return '<button type="button" data-ready="' + (i + 1) + '">Sınaq ' + (i + 1) + "<small>" + (best < 0 ? "işlənməyib" : "ən yaxşı " + best + "%") + "</small></button>";
    }).join("");
    var mid = done.filter(function (x) { return x.ids.every(isMidterm); });
    main.innerHTML = '<h1>Sınaqlar</h1><p class="lead">Final kimi 25 sual, hər sual 1 xal. Cavablar yalnız sonda göstərilir.</p>' +
      '<table class="plan"><thead><tr><th></th><th>Seçimli</th><th>Yazmalı</th><th>Cəmi</th></tr></thead><tbody>' +
      "<tr><th>Midtermə qədər (1–5)</th><td>3</td><td>2</td><td>5</td></tr><tr><th>Midtermdən sonra (6–11)</th><td>15</td><td>5</td><td>20</td></tr><tr><th>Cəmi</th><td>18</td><td>7</td><td>25</td></tr></tbody></table>" +
      '<p><button type="button" class="main" id="final">Yeni təsadüfi final sınağı</button></p>' +
      (VARIANTS.length ? "<h2>Hazır sınaqlar</h2><p>" + VARIANTS.length + ' sınaq, hamısı final formatında. Suallar sınaqlar arasında təkrarlanmır.</p><div class="ready">' + ready + "</div>" : "") +
      (MIDTERM.length ? "<h2>Midterm sualları</h2><p>Midtermdə düşən " + MIDTERM.length + ' sual, öz sırası ilə. Yuxarıdakı 20 sınağa daxil deyil.</p><div class="ready"><button type="button" id="midterm">Midterm sualları<small>' + (mid.length ? "ən yaxşı " + Math.max.apply(null, mid.map(pct)) + "%" : "işlənməyib") + "</small></button></div>" : "") +
      '<h2 id="history">Sınaqlarım</h2>' + (done.length ? "<p>" + done.length + " sınaq bitib. Orta nəticə <strong>" + Math.round(done.reduce(function (s, x) { return s + pct(x); }, 0) / done.length) + "%</strong>, ən yaxşı <strong>" + Math.max.apply(null, done.map(pct)) + "%</strong>.</p>" : "") +
      (history ? '<ul class="toc">' + history + "</ul>" : "<p>Hələ sınaq yoxdur. Başladığın hər sınaq faizi ilə burada qalacaq.</p>") +
      '<h2>Öz sınağını qur</h2><form class="setup" id="setup"><fieldset><legend>Mövzular</legend>' +
      Object.keys(SCOPES).map(function (k, i) { return '<label class="choice" for="sc-' + k + '"><input type="radio" name="scope" id="sc-' + k + '" value="' + k + '"' + (i ? "" : " checked") + ">" + SCOPES[k][0] + "</label>"; }).join("") +
      "</fieldset><fieldset><legend>Sual sayı</legend>" +
      [20, 30, 50].map(function (n, i) { return '<label class="choice" for="ct-' + n + '"><input type="radio" name="count" id="ct-' + n + '" value="' + n + '"' + (i ? "" : " checked") + ">" + n + "</label>"; }).join("") +
      '</fieldset><button type="submit" class="main">Sınağa başla</button></form>';
    document.getElementById("final").onclick = function () { startExam("Final sınağı", drawFinal()); };
    if (MIDTERM.length) document.getElementById("midterm").onclick = function () {
      var open = exams.filter(function (x) { return !x.done && x.ids.every(isMidterm); })[0];
      if (open) location.hash = "#exam-" + open.n; else startExam("Midterm sualları", MIDTERM.slice());
    };
    Array.prototype.forEach.call(main.querySelectorAll("[data-ready]"), function (b) {
      b.onclick = function () {
        var k = +b.dataset.ready, open = exams.filter(function (x) { return x.ready === k && !x.done && current(x); })[0];
        if (open) location.hash = "#exam-" + open.n; else startExam("Hazır sınaq " + k, VARIANTS[k - 1].slice(), k);
      };
    });
    document.getElementById("setup").onsubmit = function (e) {
      e.preventDefault();
      var scope = this.elements.scope.value, count = +this.elements.count.value;
      startExam(SCOPES[scope][0] + ", " + count + " sual", draw(scope, count));
    };
  }

  function examView() {
    var qs = exam.ids.map(function (id) { return ALL[id]; });
    var top = "";
    if (exam.done) {
      var weak = {};
      qs.forEach(function (q) { if (!ok(q, exam.picks[q.id])) weak[q.topic.id] = (weak[q.topic.id] || 0) + 1; });
      var ids = Object.keys(weak).sort(function (a, b) { return weak[b] - weak[a] || a - b; }).slice(0, 4);
      var part = function (name, fits) {
        var l = qs.filter(fits), r = l.filter(function (q) { return ok(q, exam.picks[q.id]); }).length;
        return l.length ? "<li>" + name + ": " + r + " / " + l.length + "</li>" : "";
      };
      top = '<div class="result" role="status"><strong>' + pct(exam) + "%</strong>" + exam.right + " / " + qs.length + " düzgün" +
        "<ul>" + part("Midtermə qədər", isEarly) + part("Midtermdən sonra", function (q) { return !isEarly(q); }) + part("Seçimli", isChoice) + part("Yazmalı", isTyped) + "</ul>" +
        (ids.length ? "<p>Ən çox səhv olan mövzular:</p><ul>" + ids.map(function (k) { var t = TOPICS[+k - 1]; return '<li><a href="#t' + k + '">' + k + ". " + esc(t.title) + "</a>: " + weak[k] + " səhv</li>"; }).join("") + "</ul>" : "") +
        '</div><div class="bar"><button type="button" class="main" id="again">Eyni sınağı yenidən işlə</button><button type="button" id="fresh">Yeni final sınağı</button><button type="button" class="text" id="drop">Tarixçədən sil</button></div>';
    }
    main.innerHTML = '<div class="meta"><a href="#exam">← Bütün sınaqlar</a><span>' + when(exam.at) + "</span></div><h1>" + exam.n + ". " + esc(exam.name) + '</h1><p class="lead">' + qs.length + " sual" + (exam.done ? "" : ". Cavabların yadda qalır, sonra davam edə bilərsən.") + "</p>" + top +
      '<div id="qs">' + qs.map(function (q, i) { return questionHTML(q, i + 1, qs.length, exam.picks[q.id] || "", exam.done, "exam"); }).join("") + "</div>" +
      (exam.done ? "" : '<div class="bar"><span class="score" id="left"></span><button type="button" class="text" id="drop">Sınağı sil</button><button type="button" class="main" id="finish">Sınağı bitir</button></div>');
    var me = exam;
    twoStep(document.getElementById("drop"), "Silinsin? Təsdiqlə", function () { exams.splice(exams.indexOf(me), 1); saveExams(); location.hash = "#exam"; });
    if (exam.done) {
      document.getElementById("again").onclick = function () { startExam(me.name, me.ids.every(isMidterm) ? MIDTERM.slice() : shuffle(me.ids.slice()), me.ready); };
      document.getElementById("fresh").onclick = function () { startExam("Final sınağı", drawFinal()); };
      return;
    }
    left();
    var finish = function () {
      me.right = qs.filter(function (q) { return ok(q, me.picks[q.id]); }).length;
      me.done = true;
      saveExams();
      // Exam answers also count towards topic progress and the mistakes list.
      me.ids.forEach(function (id) { if (me.picks[id]) answers[id] = me.picks[id]; });
      save(); nav(); examView(); window.scrollTo(0, 0); main.focus({ preventScroll: true });
    };
    var b = document.getElementById("finish");
    b.onclick = function () {
      var empty = me.ids.length - answered(me);
      if (!empty || b.dataset.sure) finish(); else { b.dataset.sure = "1"; b.textContent = empty + " sual cavabsızdır. Yenə də bitir"; }
    };
  }
  function left() {
    var el = document.getElementById("left");
    if (el) el.textContent = exam.ids.filter(function (id) { return exam.picks[id]; }).length + " / " + exam.ids.length + " cavablandı";
  }

  /* ---------- events ---------- */

  function picked(e) {
    var card = e.target.closest && e.target.closest(".q");
    if (!card) return;
    var p = readPicks(card);
    if (exam && !exam.done) {
      if (p) exam.picks[card.dataset.id] = p; else delete exam.picks[card.dataset.id];
      saveExams(); left();
    }
    else { var b = card.querySelector('[data-act="check"]'); if (b) b.disabled = !p; }
  }
  main.addEventListener("change", picked);
  main.addEventListener("input", function (e) { if (e.target.type === "text") picked(e); });
  main.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" || e.target.type !== "text") return;
    var b = e.target.closest(".q").querySelector('[data-act="check"]');
    if (b && !b.disabled) b.click();
  });
  main.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-act]");
    if (!b) return;
    var card = b.closest(".q"), q = ALL[card.dataset.id], done = b.dataset.act === "check";
    var label = card.querySelector(".q-head span").textContent.match(/(\d+) \/ (\d+)/);
    if (done) answers[q.id] = readPicks(card); else delete answers[q.id];
    save();
    var tmp = document.createElement("div");
    tmp.innerHTML = questionHTML(q, label[1], label[2], answers[q.id] || "", done, "topic");
    var fresh = tmp.firstChild;
    card.replaceWith(fresh);
    (done ? fresh.querySelector('[data-act="retry"]') : fresh.querySelector("input")).focus({ preventScroll: true });
    if (location.hash !== "#wrong") setScore(stats(q.topic.questions));
    nav();
  });

  /* ---------- navigation ---------- */

  function nav() {
    var h = (location.hash || "#home").replace(/^#exam-\d+$/, "#exam");
    var w = wrongList().length;
    var links = [["#home", "", "Ümumi baxış", ""], ["#exam", "", "Sınaqlar", exams.length || ""], ["#wrong", "", "Səhvlərim", w || ""], null].concat(TOPICS.map(function (t) {
      var s = stats(t.questions);
      return ["#t" + t.id, t.id, t.title, s.done ? s.done + "/" + s.total : s.total];
    }));
    side.innerHTML = links.map(function (l) {
      return l ? '<a href="' + l[0] + '"' + (l[0] === h ? ' aria-current="page"' : "") + '><span class="n">' + l[1] + "</span><span>" + esc(l[2]) + '</span><span class="c">' + l[3] + "</span></a>" : "<hr>";
    }).join("");
    pick.innerHTML = links.filter(Boolean).map(function (l) { return '<option value="' + l[0] + '"' + (l[0] === h ? " selected" : "") + ">" + (l[1] ? l[1] + ". " : "") + esc(l[2]) + "</option>"; }).join("");
  }
  pick.addEventListener("change", function () { location.hash = pick.value; });

  function route() {
    var h = location.hash || "#home", m = h.match(/^#t(\d\d)$/), x = h.match(/^#exam-(\d+)$/);
    if (h === "#main" || h === "#questions") return;
    onlyWrong = false;
    exam = x && exams.filter(function (y) { return y.n === +x[1]; })[0] || null;
    nav();
    var t = m && TOPICS.filter(function (x) { return x.id === m[1]; })[0];
    if (t) topic(t); else if (exam) examView(); else if (h === "#exam" || x) examList(); else if (h === "#wrong") wrongView(); else home();
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  window.addEventListener("hashchange", route);
  route();
})();
