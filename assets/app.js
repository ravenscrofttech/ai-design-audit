(function () {
  "use strict";
  var A = window.AUDIT;
  var KEY = "ai-design-audit-v2";
  var CFG = window.AUDIT_CONFIG || {};

  // Fictional example so the first view shows what the tool does.
  var EXAMPLE = {
    example: true,
    school: "Harbor Day School (fictional example)",
    assignments: [
      { name: "8th-grade argumentative essay", option: "impossible", deliberate: "no" },
      { name: "10th-grade lab report", option: "open", deliberate: "no" },
      { name: "4th-grade animal research project", option: "boundaries", deliberate: "yes" }
    ],
    posture: { vision: 2, sequence: 1, assessment: 1, guidance: 1, faculty: 1, translation: 1, leadership: 1, voice: 1, governance: 2, evidence: 0 },
    coverage: {
      inquiry: ["gap", "emerging", "strong", "strong"],
      discernment: ["emerging", "emerging", "strong", "emerging"],
      synthesis: ["gap", "gap", "emerging", "emerging"],
      ethics: ["emerging", "strong", "strong", "strong"],
      metacognition: ["gap", "gap", "gap", "emerging"]
    },
    goal: "Every graduate can explain when they used AI, what they kept, and why.",
    ind: {
      cls: "Students write a short AI use label on major projects",
      div: "Each department names the AI option for its common assessments",
      sch: "A PreK–12 progression every teacher can find their grade in"
    },
    earlyWin: "Grade 3–5 teams add a two-minute AI learning log to one unit, then look at the logs together at their next team meeting.",
    concern: "Students will just use it to cheat.",
    response: "Detection doesn't work and cheating hasn't spiked. Students need to know what's allowed, so every major task will name its AI option."
  };

  function blank() {
    var cov = {};
    A.pillars.forEach(function (p) { cov[p.id] = [null, null, null, null]; });
    var post = {};
    A.dimensions.forEach(function (d) { post[d.id] = null; });
    return {
      example: false, school: "",
      assignments: [0, 1, 2].map(function () { return { name: "", option: null, deliberate: null }; }),
      posture: post, coverage: cov, goal: "", ind: { cls: "", div: "", sch: "" },
      earlyWin: "", concern: "", response: ""
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* storage unavailable */ }
    return CFG.start === "blank" ? blank() : JSON.parse(JSON.stringify(EXAMPLE));
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ }
  }

  var S = load();
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "html") n.innerHTML = attrs[k];
      else if (k.indexOf("on") === 0) n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function changed() { save(); renderResults(); markSteps(); }

  // ---------- Example banner ----------
  function renderBanner() {
    var b = $("exampleBanner");
    b.hidden = !S.example;
    var le = $("btnLoadExample");
    if (le) le.hidden = S.example;
  }
  if ($("btnLoadExample")) $("btnLoadExample").addEventListener("click", function () {
    S = JSON.parse(JSON.stringify(EXAMPLE)); save(); renderAll();
    $("exampleBanner").scrollIntoView();
  });
  if ($("btnPrint")) {
    $("btnPrint").hidden = !CFG.canPrint;
    $("btnPrint").addEventListener("click", function () { window.print(); });
  }
  $("btnClearExample").addEventListener("click", function () {
    S = blank(); save(); renderAll();
    $("schoolName").focus();
  });
  $("btnKeepExample").addEventListener("click", function () {
    S.example = false; S.school = S.school.replace(" (fictional example)", ""); changed(); renderBanner(); $("schoolName").value = S.school;
  });

  // ---------- Team ----------
  $("schoolName").addEventListener("input", function (e) { S.school = e.target.value; changed(); });

  // ---------- Step 1 ----------
  function renderOptionsKey() {
    var ol = $("optionsKey"); ol.textContent = "";
    A.options.forEach(function (o) {
      ol.appendChild(el("li", null, [el("strong", { text: o.name }), o.desc]));
    });
  }
  function renderAssignments() {
    var box = $("assignments"); box.textContent = "";
    S.assignments.forEach(function (a, i) {
      var nameId = "asg-" + i;
      var card = el("div", { class: "assignment" });
      card.appendChild(el("label", { class: "row-label", for: nameId, text: "Assignment " + (i + 1) }));
      var inp = el("input", { type: "text", id: nameId, maxlength: "90", placeholder: ["e.g. 8th-grade argumentative essay", "e.g. 10th-grade lab report", "e.g. 4th-grade research project"][i], autocomplete: "off" });
      inp.value = a.name;
      inp.addEventListener("input", function () { a.name = inp.value; changed(); });
      card.appendChild(inp);

      var seg = el("fieldset", { class: "seg" }, [el("legend", { text: "Where it sits today" })]);
      A.options.forEach(function (o) {
        var r = el("input", { type: "radio", name: "opt-" + i, value: o.id, id: "opt-" + i + "-" + o.id });
        if (a.option === o.id) r.checked = true;
        r.addEventListener("change", function () { a.option = o.id; changed(); });
        seg.appendChild(el("label", null, [r, el("span", { text: o.short })]));
      });
      card.appendChild(seg);

      var seg2 = el("fieldset", { class: "seg" }, [el("legend", { text: "Did someone choose that on purpose?" })]);
      [["yes", "Yes, by design"], ["no", "Not really, by default"]].forEach(function (p) {
        var r = el("input", { type: "radio", name: "del-" + i, value: p[0], id: "del-" + i + "-" + p[0] });
        if (a.deliberate === p[0]) r.checked = true;
        r.addEventListener("change", function () { a.deliberate = p[0]; changed(); });
        seg2.appendChild(el("label", null, [r, el("span", { text: p[1] })]));
      });
      card.appendChild(seg2);
      box.appendChild(card);
    });
  }

  // ---------- Step 2 ----------
  function renderPaths() {
    var dl = $("pathsKey"); dl.textContent = "";
    A.levels.slice(1).forEach(function (l) {
      dl.appendChild(el("div", null, [el("dt", { text: l.name }), el("dd", { text: l.gloss })]));
    });
  }
  function renderDimensions() {
    var box = $("dimensions"); box.textContent = "";
    A.dimensions.forEach(function (d) {
      var fs = el("fieldset", { class: "dim" });
      fs.appendChild(el("legend", null, [el("h3", { text: d.name })]));
      fs.appendChild(el("p", { class: "q", text: d.question }));
      if (d.note) fs.appendChild(el("p", { class: "note", text: d.note }));
      var tiles = el("div", { class: "tiles" });
      d.d.forEach(function (desc, idx) {
        var lvl = idx + 1;
        var r = el("input", { type: "radio", name: "dim-" + d.id, value: String(lvl), id: "dim-" + d.id + "-" + lvl });
        if (S.posture[d.id] === lvl) r.checked = true;
        r.addEventListener("change", function () { S.posture[d.id] = lvl; changed(); });
        tiles.appendChild(el("label", { class: "tile" }, [r, el("b", { text: A.levels[lvl].name }), desc]));
      });
      fs.appendChild(tiles);
      var r0 = el("input", { type: "radio", name: "dim-" + d.id, value: "0", id: "dim-" + d.id + "-0" });
      if (S.posture[d.id] === 0) r0.checked = true;
      r0.addEventListener("change", function () { S.posture[d.id] = 0; changed(); });
      fs.appendChild(el("label", { class: "not-started" }, [r0, "We haven't started on this"]));
      box.appendChild(fs);
    });
  }

  // ---------- Step 3 ----------
  var ORDER = [null, "strong", "emerging", "gap"];
  var LABEL = { strong: "Strength", emerging: "Emerging", gap: "Gap" };
  var openPillar = null;

  function renderLegend() {
    var lg = $("coverageLegend"); lg.textContent = "";
    [["strong", "Strength: students reliably build this here"], ["emerging", "Emerging: it happens in some classrooms"], ["gap", "Gap: it isn't happening yet"]].forEach(function (p) {
      var sw = el("i", { class: "swatch" });
      sw.style.background = "var(--" + p[0] + "-soft)"; sw.style.borderColor = "var(--" + p[0] + ")";
      lg.appendChild(el("span", null, [sw, p[1]]));
    });
    lg.appendChild(el("span", { text: "Blank: not sure yet, which is a useful answer. It marks where to look first." }));
  }
  function renderCoverage() {
    var t = $("coverage");
    Array.prototype.slice.call(t.querySelectorAll("thead,tbody")).forEach(function (n) { n.remove(); });
    var head = el("tr", null, [el("th", { scope: "col", text: "Pillar" })]);
    A.bands.forEach(function (b) { head.appendChild(el("th", { scope: "col", text: b })); });
    t.appendChild(el("thead", null, [head]));
    var tb = el("tbody");
    A.pillars.forEach(function (p) {
      var btn = el("button", { type: "button", "aria-expanded": String(openPillar === p.id), "aria-controls": "pillarDetail", text: p.name });
      btn.addEventListener("click", function () { openPillar = openPillar === p.id ? null : p.id; renderCoverage(); renderDetail(); });
      var tr = el("tr", null, [el("th", { scope: "row" }, [btn])]);
      A.bands.forEach(function (band, bi) {
        var v = S.coverage[p.id][bi];
        var c = el("button", { type: "button", class: "cell", "data-v": v || "", "aria-label": p.name + ", " + band + ": " + (v ? LABEL[v] : "not marked") + ". Tap to change.", text: v ? LABEL[v] : "" });
        c.addEventListener("click", function () {
          var cur = S.coverage[p.id][bi];
          var next = ORDER[(ORDER.indexOf(cur) + 1) % ORDER.length];
          S.coverage[p.id][bi] = next;
          c.setAttribute("data-v", next || "");
          c.textContent = next ? LABEL[next] : "";
          c.setAttribute("aria-label", p.name + ", " + band + ": " + (next ? LABEL[next] : "not marked") + ". Tap to change.");
          changed();
        });
        tr.appendChild(el("td", null, [c]));
      });
      tb.appendChild(tr);
    });
    t.appendChild(tb);
  }
  function renderDetail() {
    var d = $("pillarDetail"); d.textContent = "";
    var p = A.pillars.find(function (x) { return x.id === openPillar; });
    if (!p) { d.hidden = true; return; }
    d.hidden = false;
    d.appendChild(el("h3", { text: p.name }));
    d.appendChild(el("p", { text: p.def }));
    var dl = el("dl");
    A.bands.forEach(function (b, i) { dl.appendChild(el("dt", { text: "What it can look like in " + b })); dl.appendChild(el("dd", { text: p.ex[i] })); });
    d.appendChild(dl);
  }

  // ---------- Step 4 ----------
  function bindField(id, get, set) {
    var n = $(id); n.value = get() || "";
    n.oninput = function () { set(n.value); changed(); };
  }
  function renderPlan() {
    bindField("goal", function () { return S.goal; }, function (v) { S.goal = v; });
    bindField("ind-class", function () { return S.ind.cls; }, function (v) { S.ind.cls = v; });
    bindField("ind-div", function () { return S.ind.div; }, function (v) { S.ind.div = v; });
    bindField("ind-school", function () { return S.ind.sch; }, function (v) { S.ind.sch = v; });
    bindField("earlyWin", function () { return S.earlyWin; }, function (v) { S.earlyWin = v; });
    bindField("response", function () { return S.response; }, function (v) { S.response = v; });
    var sel = $("concern");
    if (sel.options.length === 1) A.concerns.forEach(function (c) { sel.appendChild(el("option", { value: c.text, text: c.text })); });
    sel.value = S.concern || "";
    var showNote = function () {
      var c = A.concerns.find(function (x) { return x.text === sel.value; });
      var n = $("concernNote"); n.textContent = c ? "What the research says: " + c.note : ""; n.hidden = !c;
    };
    showNote();
    sel.onchange = function () { S.concern = sel.value; showNote(); changed(); };
  }
  function gaps() {
    var out = [];
    A.pillars.forEach(function (p) {
      S.coverage[p.id].forEach(function (v, i) { if (v === "gap") out.push({ p: p, i: i }); });
    });
    return out;
  }
  function renderHint() {
    var h = $("earlyWinHint"); h.textContent = "";
    var g = gaps();
    if (!g.length) { h.textContent = "Mark a gap in step 3 and a suggestion will appear here."; return; }
    var first = g[0];
    h.appendChild(document.createTextNode("Your first gap is " + first.p.name + " in " + A.bands[first.i] + ". Try one small change, then look at student work together. For example: "));
    h.appendChild(document.createTextNode(first.p.ex[first.i] + " "));
    var b = el("button", { type: "button", text: "Use this" });
    b.addEventListener("click", function () {
      S.earlyWin = A.bands[first.i] + " teachers try one routine and review student work together at the next team meeting: " + first.p.ex[first.i];
      $("earlyWin").value = S.earlyWin; changed();
    });
    h.appendChild(b);
  }

  // ---------- Results ----------
  function postureSummary() {
    var vals = A.dimensions.map(function (d) { return S.posture[d.id]; }).filter(function (v) { return v !== null && v !== undefined; });
    if (!vals.length) return null;
    var avg = vals.reduce(function (a, b) { return a + b; }, 0) / vals.length;
    var name = avg < 0.75 ? "Getting Started" : avg < 1.67 ? "Explorer" : avg < 2.5 ? "Evolver" : "Trailblazer";
    return { avg: avg, name: name, n: vals.length };
  }
  // position on a 3-band tape: level 1 → centre of band 1, etc. Level 0 sits at the left edge.
  function pos(v) { return v <= 0 ? 2 : ((v - 0.5) / 3) * 100; }

  function plural(n, word) { return n + " " + word + (n === 1 ? "" : "s"); }

  function renderResults() {
    var R = $("resultsBody"); R.textContent = "";
    var who = S.school ? S.school : "Your school";
    var ps = postureSummary();

    var verdict = el("p", { class: "verdict" });
    if (ps) {
      verdict.appendChild(document.createTextNode(who + " reads as "));
      verdict.appendChild(el("strong", { text: ps.name }));
      verdict.appendChild(document.createTextNode(" overall, with an average of " + ps.avg.toFixed(1) + " on a 0–3 scale across " + ps.n + " of " + A.dimensions.length + " dimensions."));
    } else {
      verdict.textContent = "Place your school on at least one dimension in step 2 to see your posture.";
    }
    R.appendChild(verdict);

    // Altitude tape
    var tape = el("div", { class: "tape", role: "img", "aria-label": "Posture by dimension on the Explorer, Evolver, Trailblazer path" });
    var scale = el("div", { class: "scale" }, [el("span", { text: "Explorer" }), el("span", { text: "Evolver" }), el("span", { text: "Trailblazer" })]);
    tape.appendChild(el("div", { class: "tape-head" }, [el("span"), scale]));
    A.dimensions.forEach(function (d) {
      var v = S.posture[d.id];
      var track = el("div", { class: "track" }, [el("i"), el("i"), el("i")]);
      if (v === null || v === undefined) track.classList.add("unanswered");
      else if (v === 0) track.classList.add("none");
      else { var m = el("span", { class: "marker" }); m.style.left = pos(v) + "%"; track.appendChild(m); }
      tape.appendChild(el("div", { class: "tape-row" }, [el("span", { class: "name", text: d.name }), track]));
    });
    if (ps) {
      var tr = el("div", { class: "track" }, [el("i"), el("i"), el("i")]);
      var mk = el("span", { class: "marker" }); mk.style.left = pos(ps.avg) + "%"; tr.appendChild(mk);
      tape.appendChild(el("div", { class: "tape-row overall" }, [el("span", { class: "name", text: "Overall" }), tr]));
    }
    R.appendChild(el("div", { class: "res-block" }, [el("h3", { text: "Where you are on the path" }), tape]));

    // Assignments
    var named = S.assignments.filter(function (a) { return a.option; });
    var ab = el("div", { class: "res-block" }, [el("h3", { text: "How your assignments respond to AI" })]);
    if (!named.length) ab.appendChild(el("p", { class: "empty", text: "No assignments placed yet." }));
    else {
      var ul = el("ul");
      named.forEach(function (a) {
        var o = A.options.find(function (x) { return x.id === a.option; });
        var how = a.deliberate === "yes" ? "chosen on purpose" : a.deliberate === "no" ? "by default" : "intent not marked";
        ul.appendChild(el("li", { text: (a.name || "Unnamed assignment") + ": " + o.name + " (" + how + ")" }));
      });
      ab.appendChild(ul);
      var byDefault = named.filter(function (a) { return a.deliberate === "no"; }).length;
      if (byDefault) ab.appendChild(el("p", { text: byDefault + " of " + named.length + " landed by default. Those are the first conversations to have: not which option is right, but who decides." }));
      var noAiDefault = named.filter(function (a) { return a.option === "impossible" && a.deliberate === "no"; }).length;
      if (noAiDefault) ab.appendChild(el("p", { class: "note", text: "\"No AI Use\" is often a default rooted in integrity worries, sometimes even among teachers who use AI to plan and grade. Ask whether that choice serves the learning goal." }));
    }
    R.appendChild(ab);

    // Coverage
    var cb = el("div", { class: "res-block" }, [el("h3", { text: "Where the gaps are" })]);
    var counts = { strong: 0, emerging: 0, gap: 0, blank: 0 };
    A.pillars.forEach(function (p) { S.coverage[p.id].forEach(function (v) { counts[v || "blank"]++; }); });
    var total = A.pillars.length * A.bands.length;
    var mix = el("div", { class: "mix", role: "img", "aria-label": counts.strong + " strengths, " + counts.emerging + " emerging, " + counts.gap + " gaps, " + counts.blank + " unmarked, of " + total + " cells" });
    [["strong", "var(--strong)"], ["emerging", "var(--emerging)"], ["gap", "var(--gap)"]].forEach(function (k) {
      if (!counts[k[0]]) return;
      var s = el("span"); s.style.width = (counts[k[0]] / total * 100) + "%"; s.style.background = k[1]; mix.appendChild(s);
    });
    cb.appendChild(mix);
    cb.appendChild(el("p", { class: "mix-legend", text: plural(counts.strong, "strength") + ", " + counts.emerging + " emerging, " + plural(counts.gap, "gap") + " and " + counts.blank + " not sure, out of " + total + " cells" }));
    var g = gaps();
    if (g.length) {
      var gl = el("ul", { class: "gap-list" });
      g.slice(0, 4).forEach(function (x) {
        gl.appendChild(el("li", null, [el("b", { text: x.p.name + ", " + A.bands[x.i] }), el("small", { text: "One way in: " + x.p.ex[x.i] })]));
      });
      cb.appendChild(gl);
      if (g.length > 4) cb.appendChild(el("p", { class: "empty", text: (g.length - 4) + " more gap" + (g.length - 4 === 1 ? "" : "s") + " marked in step 3." }));
    } else cb.appendChild(el("p", { class: "empty", text: "No gaps marked yet." }));
    R.appendChild(cb);

    // Plan
    var pb = el("div", { class: "res-block plan" }, [el("h3", { text: "Your first move" })]);
    var dl = el("dl");
    [["Goal", S.goal], ["In classrooms you'd see", S.ind.cls], ["In a division you'd see", S.ind.div], ["Across the school you'd see", S.ind.sch], ["Early win, next 30 days", S.earlyWin], ["The first \"yes, but…\"", S.concern], ["Your answer", S.response]].forEach(function (r) {
      if (!r[1]) return;
      dl.appendChild(el("dt", { text: r[0] })); dl.appendChild(el("dd", { text: r[1] }));
    });
    if (dl.childNodes.length) pb.appendChild(dl); else pb.appendChild(el("p", { class: "empty", text: "Fill in step 4 to build your plan." }));
    R.appendChild(pb);

    renderHint();
  }

  function summaryText() {
    var L = [];
    var ps = postureSummary();
    L.push("AI DESIGN AUDIT" + (S.school ? " — " + S.school : ""));
    L.push("");
    if (ps) L.push("Overall: " + ps.name + " (" + ps.avg.toFixed(1) + " of 3, " + ps.n + " dimensions)");
    A.dimensions.forEach(function (d) {
      var v = S.posture[d.id];
      L.push("  " + d.name + ": " + (v === null || v === undefined ? "not answered" : A.levels[v].name));
    });
    L.push("");
    L.push("Assignments");
    S.assignments.forEach(function (a) {
      if (!a.option) return;
      var o = A.options.find(function (x) { return x.id === a.option; });
      L.push("  " + (a.name || "Unnamed") + ": " + o.name + (a.deliberate === "yes" ? " (by design)" : a.deliberate === "no" ? " (by default)" : ""));
    });
    L.push("");
    L.push("Pillar coverage (" + A.bands.join(" | ") + ")");
    A.pillars.forEach(function (p) {
      L.push("  " + p.name + ": " + S.coverage[p.id].map(function (v) { return v ? LABEL[v] : "—"; }).join(" | "));
    });
    L.push("");
    if (S.goal) L.push("Goal: " + S.goal);
    if (S.ind.cls) L.push("Classroom indicator: " + S.ind.cls);
    if (S.ind.div) L.push("Division indicator: " + S.ind.div);
    if (S.ind.sch) L.push("School indicator: " + S.ind.sch);
    if (S.earlyWin) L.push("Early win: " + S.earlyWin);
    if (S.concern) L.push("Yes, but: " + S.concern);
    if (S.response) L.push("Response: " + S.response);
    return L.join("\n");
  }

  function toast(msg) { var t = $("toast"); t.textContent = msg; setTimeout(function () { if (t.textContent === msg) t.textContent = ""; }, 4000); }

  $("btnCopy").addEventListener("click", function () {
    var txt = summaryText();
    var done = function () { toast("Summary copied. Paste it into a doc or email."); };
    var fallback = function () {
      var old = document.querySelector(".copy-fallback"); if (old) old.remove();
      var ta = el("textarea", { class: "copy-fallback", readonly: "", "aria-label": "Summary text to copy" });
      ta.value = txt;
      $("toast").before(ta); ta.focus(); ta.select();
      toast("Your browser blocked copying. The summary is selected above; copy it yourself.");
    };
    try { navigator.clipboard.writeText(txt).then(done, fallback); } catch (e) { fallback(); }
  });

  var armed = false;
  $("btnReset").addEventListener("click", function () {
    var b = $("btnReset");
    if (!armed) { armed = true; b.textContent = "Tap again to clear everything"; b.classList.add("confirm"); setTimeout(function () { armed = false; b.textContent = "Start over"; b.classList.remove("confirm"); }, 4000); return; }
    armed = false; b.textContent = "Start over"; b.classList.remove("confirm");
    S = blank(); save(); renderAll(); toast("Cleared. Start with step 1.");
    document.getElementById("step-1").scrollIntoView();
  });

  // ---------- Step progress ----------
  function markSteps() {
    var done = {
      1: S.assignments.some(function (a) { return a.option; }),
      2: A.dimensions.every(function (d) { return S.posture[d.id] !== null && S.posture[d.id] !== undefined; }),
      3: A.pillars.some(function (p) { return S.coverage[p.id].some(Boolean); }),
      4: !!(S.goal && S.earlyWin)
    };
    document.querySelectorAll(".steps a").forEach(function (a) {
      var n = a.getAttribute("data-step");
      a.classList.toggle("done", !!done[n]);
    });
  }

  function renderAll() {
    renderBanner();
    $("schoolName").value = S.school || "";
    renderOptionsKey(); renderAssignments(); renderPaths(); renderDimensions();
    renderLegend(); renderCoverage(); renderDetail(); renderPlan(); renderResults(); markSteps();
  }
  renderAll();
})();
