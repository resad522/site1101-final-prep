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
  var exam = null; // { ids, picks, finished, scope }

  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fmt(s) {
    var codes = [];
    s = esc(s).replace(/`([^`]+)`/g, function (_, c) { codes.push(c); return "\u0001" + (codes.length - 1) + "\u0001"; });
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[\s(])_([^_]+)_(?=[\s,.;:)]|$)/g, "$1<em>$2</em>");
    return s.replace(/\u0001(\d+)\u0001/g, function (_, n) { return "<code>" + codes[+n] + "</code>"; });
  }
  function stats(list) {
    var done = 0, right = 0;
    list.forEach(function (q) { if (answers[q.id]) { done++; if (answers[q.id] === q.a) right++; } });
    return { done: done, right: right, total: list.length };
  }
  function wrongList() { return Object.keys(ALL).map(function (k) { return ALL[k]; }).filter(function (q) { return answers[q.id] && answers[q.id] !== q.a; }); }

  /* ---------- questions ---------- */

  function questionHTML(q, num, total, chosen, done, mode) {
    var right = done && chosen === q.a;
    var cls = "q" + (done ? " done " + (right ? "right" : "wrong") : "");
    var opts = q.o.map(function (text, i) {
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
    return '<article class="' + cls + '" data-id="' + q.id + '"><div class="q-head"><span>Sual ' + num + " / " + total + "</span>" + (mode === "topic" && !onlyWrongView() ? "" : "<span>Mövzu " + q.topic.id + "</span>") + "<b>" + state + '</b></div><p class="q-text">' + fmt(q.q) + '</p><div role="group" aria-label="Variantlar">' + opts + "</div>" + foot + (done ? '<p class="why"><strong>İzah.</strong> ' + fmt(q.e) + "</p>" : "") + "</article>";
  }
  function onlyWrongView() { return location.hash === "#wrong"; }
  function readPicks(card) {
    return Array.prototype.map.call(card.querySelectorAll("input:checked"), function (i) { return i.value; }).join("");
  }

  /* ---------- views ---------- */

  function home() {
    var all = stats(Object.keys(ALL).map(function (k) { return ALL[k]; }));
    var rows = TOPICS.map(function (t) {
      var s = stats(t.questions);
      return '<li><a href="#t' + t.id + '"><span class="n">' + t.id + '</span><span class="t">' + esc(t.title) + '</span><span class="p">' + (s.done ? s.right + " düzgün / " : "") + s.total + ' sual</span><span class="s">' + esc(t.weeks) + " · " + esc(t.sub) + "</span></a></li>";
    }).join("");
    main.innerHTML = "<h1>SITE 1101 final hazırlığı</h1>" +
      '<p class="lead">Bütün həftələrin qeydləri və ' + all.total + " məşq sualı. Final: 26 dekabr, şənbə.</p>" +
      '<p>Hər mövzuda əvvəlcə qısa qeydlər, sonra suallar var. Bir sualın bir və ya bir neçə düzgün cavabı ola bilər; xal yalnız düzgün variantların hamısı seçiləndə verilir. Suallar midterm üslubunda yazılıb, rəsmi imtahan sualları deyil.</p>' +
      (all.done ? "<p><strong>" + all.done + " sual cavablandı, " + all.right + " düzgün.</strong></p>" : "") +
      '<h2>Mövzular</h2><ul class="toc">' + rows + "</ul>" +
      "<h2>Sualların tələləri</h2><ol class=\"traps\">" +
      "<li><strong>Qonşu anlayış.</strong> Iteration sualına recursion, switch sualına router nümunəsi qoyulur. Hər variant üçün soruş: bu hansı anlayışın nümunəsidir?</li>" +
      "<li><strong>Mütləq sözlər.</strong> <em>Always, never, only, must, guarantees, automatically, every</em> görəndə bir istisna axtar. İstisna tapılırsa, variant səhvdir.</li>" +
      "<li><strong>Dəyişdirilmiş rollar.</strong> Hədəf ölçmə kimi, təsir feedback kimi, DRAM cache kimi təqdim olunur.</li>" +
      "<li><strong>Yarısı doğru cümlə.</strong> Başlanğıcı düzgün, səbəbi isə səhv olur (\"…, because …\"). Cümləni axıra qədər oxu.</li>" +
      "<li><strong>Bir düzgün cavab tapıb dayanmaq.</strong> Sualların çoxunda bir neçə düzgün cavab var. Beş variantın hər birini ayrıca yoxla.</li></ol>";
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
    var list = t.questions.filter(function (q) { return !onlyWrong || (answers[q.id] && answers[q.id] !== q.a); });
    var qs = list.map(function (q) { return questionHTML(q, t.questions.indexOf(q) + 1, t.questions.length, answers[q.id] || "", !!answers[q.id], "topic"); }).join("") ||
      "<p>Bu mövzuda səhv cavabın yoxdur.</p>";
    var prev = TOPICS[i - 1], next = TOPICS[i + 1];
    main.innerHTML = '<div class="meta"><span>Mövzu ' + t.id + "</span><span>" + esc(t.weeks) + '</span><a href="https://ada-site.github.io/SITE-1101/notes/' + SRC[t.id] + '/" target="_blank" rel="noopener">Kursun tam qeydi</a></div><h1>' + esc(t.title) + '</h1><p class="lead">' + esc(t.sub) + "</p>" +
      '<h2>Qeydlər</h2><div class="notes">' + notes + "</div>" +
      '<h2 id="questions">Suallar</h2><div class="bar"><span class="score" id="score"></span><button type="button" id="only" aria-pressed="' + onlyWrong + '">Yalnız səhvlərim</button><button type="button" id="reset">Bu mövzunu sıfırla</button></div><div id="qs">' + qs + "</div>" +
      '<div class="pager"><span>' + (prev ? '<a href="#t' + prev.id + '">← ' + prev.id + ". " + esc(prev.title) + "</a>" : "") + "</span><span>" + (next ? '<a href="#t' + next.id + '">' + next.id + ". " + esc(next.title) + " →</a>" : "") + "</span></div>";
    setScore(s);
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

  var SCOPES = { all: ["Bütün mövzular (1–11)", 1, 11], late: ["Midtermdən sonra (6–11)", 6, 11], early: ["Midtermə qədər (1–5)", 1, 5] };
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

  // Draws evenly: one shuffled question per topic in turn, until the count is reached.
  function draw(scope, count) {
    var pools = shuffle(TOPICS.filter(function (t) { return +t.id >= SCOPES[scope][1] && +t.id <= SCOPES[scope][2]; })).map(function (t) { return shuffle(t.questions.slice()); });
    var out = [];
    while (out.length < count && pools.some(function (p) { return p.length; })) {
      pools.forEach(function (p) { if (p.length && out.length < count) out.push(p.pop().id); });
    }
    return shuffle(out);
  }

  function examView() {
    if (!exam) {
      main.innerHTML = '<h1>Qarışıq sınaq</h1><p class="lead">Suallar seçilmiş mövzulardan bərabər paylanır. Cavablar yalnız sonda göstərilir.</p><form class="setup" id="setup"><fieldset><legend>Mövzular</legend>' +
        Object.keys(SCOPES).map(function (k, i) { return '<label class="choice" for="sc-' + k + '"><input type="radio" name="scope" id="sc-' + k + '" value="' + k + '"' + (i ? "" : " checked") + ">" + SCOPES[k][0] + "</label>"; }).join("") +
        "</fieldset><fieldset><legend>Sual sayı</legend>" +
        [20, 30, 50].map(function (n, i) { return '<label class="choice" for="ct-' + n + '"><input type="radio" name="count" id="ct-' + n + '" value="' + n + '"' + (i ? "" : " checked") + ">" + n + "</label>"; }).join("") +
        '</fieldset><button type="submit" class="main">Sınağa başla</button></form>';
      document.getElementById("setup").onsubmit = function (e) {
        e.preventDefault();
        var scope = this.elements.scope.value;
        exam = { ids: draw(scope, +this.elements.count.value), picks: {}, finished: false, scope: scope };
        examView(); window.scrollTo(0, 0); main.focus({ preventScroll: true });
      };
      return;
    }
    var qs = exam.ids.map(function (id) { return ALL[id]; });
    var top = "";
    if (exam.finished) {
      var right = qs.filter(function (q) { return exam.picks[q.id] === q.a; }).length;
      var weak = {};
      qs.forEach(function (q) { if (exam.picks[q.id] !== q.a) weak[q.topic.id] = (weak[q.topic.id] || 0) + 1; });
      var ids = Object.keys(weak).sort(function (a, b) { return weak[b] - weak[a] || a - b; }).slice(0, 4);
      top = '<div class="result" role="status"><strong>' + right + " / " + qs.length + " düzgün</strong>" + Math.round(right / qs.length * 100) + "%" +
        (ids.length ? "<ul>" + ids.map(function (k) { var t = TOPICS[+k - 1]; return '<li><a href="#t' + k + '">' + k + ". " + esc(t.title) + "</a>: " + weak[k] + " səhv</li>"; }).join("") + "</ul>" : "") + '</div><p><button type="button" class="main" id="again">Yeni sınaq</button></p>';
    }
    main.innerHTML = "<h1>Qarışıq sınaq</h1><p class=\"lead\">" + SCOPES[exam.scope][0] + ", " + qs.length + " sual</p>" + top +
      '<div id="qs">' + qs.map(function (q, i) { return questionHTML(q, i + 1, qs.length, exam.picks[q.id] || "", exam.finished, "exam"); }).join("") + "</div>" +
      (exam.finished ? "" : '<div class="bar"><span class="score" id="left"></span><button type="button" class="text" id="quit">Ləğv et</button><button type="button" class="main" id="finish">Sınağı bitir</button></div>');
    if (exam.finished) { document.getElementById("again").onclick = function () { exam = null; examView(); window.scrollTo(0, 0); }; return; }
    left();
    document.getElementById("quit").onclick = function () { exam = null; examView(); window.scrollTo(0, 0); };
    document.getElementById("finish").onclick = function () {
      exam.finished = true;
      // Mixed-exam answers also count towards topic progress and the mistakes list.
      exam.ids.forEach(function (id) { if (exam.picks[id]) answers[id] = exam.picks[id]; });
      save(); nav(); examView(); window.scrollTo(0, 0); main.focus({ preventScroll: true });
    };
  }
  function left() {
    var el = document.getElementById("left");
    if (el) el.textContent = exam.ids.filter(function (id) { return exam.picks[id]; }).length + " / " + exam.ids.length + " cavablandı";
  }

  /* ---------- events ---------- */

  main.addEventListener("change", function (e) {
    var card = e.target.closest && e.target.closest(".q");
    if (!card) return;
    var p = readPicks(card);
    if (location.hash === "#exam") { exam.picks[card.dataset.id] = p; left(); }
    else { var b = card.querySelector('[data-act="check"]'); if (b) b.disabled = !p; }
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
    var h = location.hash || "#home";
    var w = wrongList().length;
    var links = [["#home", "", "Ümumi baxış", ""], ["#exam", "", "Qarışıq sınaq", ""], ["#wrong", "", "Səhvlərim", w || ""], null].concat(TOPICS.map(function (t) {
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
    var h = location.hash || "#home", m = h.match(/^#t(\d\d)$/);
    if (h === "#main" || h === "#questions") return;
    onlyWrong = false;
    nav();
    var t = m && TOPICS.filter(function (x) { return x.id === m[1]; })[0];
    if (t) topic(t); else if (h === "#exam") examView(); else if (h === "#wrong") wrongView(); else home();
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  window.addEventListener("hashchange", route);
  route();
})();
