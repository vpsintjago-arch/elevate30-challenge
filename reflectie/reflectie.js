(function () {
  "use strict";
  const app = document.getElementById("app"), bar = document.getElementById("bar"), KEY = "e30-reflectie-2026";
  const leeg = () => ({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), stap: 0, a: {}, naam: "", email: "", akkoord: false, verzonden: "" });
  let st = leeg();
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.a) st = Object.assign(leeg(), s); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

  let lang = (() => {
    const p = new URLSearchParams(location.search).get("lang");
    if (p === "nl" || p === "en") return p;
    try { const l = localStorage.getItem("e30-lang"); if (l === "nl" || l === "en") return l; } catch (e) {}
    return (navigator.language || "nl").toLowerCase().startsWith("nl") ? "nl" : "en";
  })();
  const L = (p, l) => p[(l || lang) === "en" ? 1 : 0];
  const t = (k, l) => L(T[k], l);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const N = SCHERMEN.length;
  let zendStatus = "";

  /* ---------- Antwoorden ---------- */
  const vraagMap = {};
  SCHERMEN.forEach(s => s.vragen.forEach(v => vraagMap[v.id] = v));
  const heeft = v => { const x = st.a[v.id]; return Array.isArray(x) ? x.length > 0 : typeof x === "number" ? true : !!(x && x.trim()); };
  function lees(id, l) {
    const v = vraagMap[id], x = st.a[id];
    if (!heeft(v)) return "";
    if (v.type === "chips") return x.map(i => L(v.opties[i], l)).join("; ");
    if (v.type === "keuze") return L(v.opties[x], l);
    return String(x).trim();
  }

  /* ---------- Uitslag ---------- */
  function bereken() {
    const scores = SCHERMEN.filter(s => s.pijler).map(s => ({ id: s.pijler, score: s.vragen.reduce((n, v) => n + st.a[v.id] + 1, 0) / s.vragen.length }));
    // Bij gelijke scores gaat de pijler met de meeste invloed op de rest voor
    const prio = ["structuur", "herstel", "voeding", "training", "mindset"];
    const rij = scores.slice().sort((a, b) => a.score - b.score || prio.indexOf(a.id) - prio.indexOf(b.id));
    const gem = scores.reduce((n, s) => n + s.score, 0) / scores.length;
    return { scores, gem, aandacht: rij.slice(0, 2), sterk: rij.slice(-2).reverse(), fase: FASEN.find(f => gem < f.onder) };
  }
  const sterkTekst = (s, l) => L(PIJLERS[s.id][s.score >= 3.5 ? "sterk" : "basis"], l);
  const aandachtTekst = (s, l) => L(PIJLERS[s.id][s.score >= 4 ? "verfijn" : "aandacht"], l);
  const getal = (n, l) => { const s = Number.isInteger(n) ? String(n) : n.toFixed(1); return (l || lang) === "en" ? s : s.replace(".", ","); };
  const advies = l => st.a.obstakel.map(i => L(OBSTAKEL_TIPS[i], l)).concat(t(st.a.vertrouwen < 7 ? "aLaag" : "aHoog", l).replace("{n}", st.a.vertrouwen));

  /* ---------- Versturen: de coachsamenvatting is altijd Nederlands ---------- */
  function payload() {
    const u = bereken(), nl = "nl", sig = [];
    if (st.a.vertrouwen < 7) sig.push("Vertrouwen in het plan is een " + st.a.vertrouwen + ": maak de eerste stap samen kleiner.");
    u.scores.filter(s => s.score <= 2).forEach(s => sig.push(L(PIJLERS[s.id].naam, nl) + " scoort " + getal(s.score, nl) + " van 5."));
    if (st.a.obstakel.includes(6)) sig.push("Noemt een blessure of gezondheid als obstakel.");
    return {
      id: st.id, taal: lang, naam: st.naam.trim(), email: st.email.trim(), bijgewerkt: !!st.verzonden, website: st.website || "",
      fase: L(u.fase.naam, nl), gemiddelde: getal(Math.round(u.gem * 10) / 10, nl),
      scores: u.scores.map(s => ({ naam: L(PIJLERS[s.id].naam, nl), score: s.score })),
      sterk: u.sterk.map(s => ({ naam: L(PIJLERS[s.id].naam, nl), tekst: sterkTekst(s, nl) })),
      aandacht: u.aandacht.map(s => ({ naam: L(PIJLERS[s.id].naam, nl), tekst: aandachtTekst(s, nl), vraag: PIJLERS[s.id].coach })),
      signalen: sig, nodig: lees("nodig", nl), vertrouwen: st.a.vertrouwen,
      plan: [["Doel 2027", lees("doel", nl)], ["Op 1 april", lees("doel90", nl)], ["Elke week", lees("trainingen", nl)], ["Vaste gewoonte", lees("gewoonte", nl)], ["Binnen 48 uur", lees("stap", nl)], ["Als", lees("als", nl)], ["Dan", lees("dan", nl)]],
      advies: advies(nl),
      antwoorden: SCHERMEN.map(s => ({ deel: L(s.deel, nl) + ": " + L(s.titel, nl), vragen: s.vragen.filter(heeft).map(v => [L(v.vraag, nl), lees(v.id, nl)]) })).filter(s => s.vragen.length),
    };
  }
  // Vingerafdruk van de antwoorden: hetzelfde wordt nooit twee keer verstuurd
  const afdruk = () => JSON.stringify([st.naam, st.email, st.a]);
  async function verstuur() {
    if (st.verzonden === afdruk()) { zendStatus = "gelukt"; return toonStatus(); }
    if (zendStatus === "zenden") return;
    zendStatus = "zenden"; toonStatus();
    const nu = afdruk();
    try {
      if (!CONFIG.webhook) throw new Error("geen webhook");
      const r = await fetch(CONFIG.webhook, { method: "POST", body: new URLSearchParams({ payload: JSON.stringify(payload()) }), signal: AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined });
      if (!r.ok) throw new Error(r.status);
      st.verzonden = nu; save(); zendStatus = "gelukt";
    } catch (e) { zendStatus = "mislukt"; }
    toonStatus();
  }
  function mailLink() {
    const p = payload();
    const tekst = [p.naam + " (" + p.email + ")", "Focus: " + p.fase, "Scores: " + p.scores.map(s => s.naam + " " + getal(s.score, "nl")).join(", "), ""].concat(p.plan.map(r => r[0] + ": " + r[1])).join("\n").slice(0, 1500);
    return "mailto:" + CONFIG.mail + "?subject=" + encodeURIComponent("Jaarreflectie 2026: " + p.naam) + "&body=" + encodeURIComponent(tekst);
  }
  function toonStatus() {
    const el = document.getElementById("status"); if (!el) return;
    el.className = "status " + zendStatus;
    el.innerHTML = "<span>" + (zendStatus === "gelukt" ? "✓ " : "") + t(zendStatus) + "</span>";
    if (zendStatus === "mislukt") {
      el.innerHTML += '<div class="rij"><button type="button" class="btn klein" id="nogmaals">' + t("opnieuw") + '</button><a class="btn stil klein" href="' + esc(mailLink()) + '">' + t("mailen") + "</a></div>";
      document.getElementById("nogmaals").onclick = verstuur;
    }
  }

  /* ---------- Schermen ---------- */
  function veld(v) {
    const id = "q-" + v.id, x = st.a[v.id], opt = v.optioneel ? ' <span class="opt">(' + t("optioneel") + ")</span>" : "", hulp = v.hulp ? '<p class="hulp" id="' + id + '-h">' + esc(L(v.hulp)) + "</p>" : "", fout = '<p class="fout" id="' + id + '-f" hidden></p>', besch = ' aria-describedby="' + (v.hulp ? id + "-h " : "") + id + '-f"';
    if (v.type === "tekst" || v.type === "verhaal") {
      const kop = '<label class="vraag" for="' + id + '">' + esc(L(v.vraag)) + opt + "</label>" + hulp;
      return '<div class="veld" data-v="' + v.id + '">' + kop + (v.type === "tekst" ? '<input type="text" maxlength="300" id="' + id + '" value="' + esc(x) + '"' + besch + ">" : '<textarea rows="4" maxlength="1200" id="' + id + '"' + besch + ">" + esc(x) + "</textarea>") + fout + "</div>";
    }
    const multi = v.type === "chips" && v.max > 1;
    const lijst = v.type === "schaal" ? Array.from({ length: 10 }, (_, i) => [i + 1, i + 1]) : v.opties.map((o, i) => [i, L(o)]);
    const aan = w => Array.isArray(x) ? x.includes(w) : x === w;
    return '<fieldset class="veld" data-v="' + v.id + '"' + besch + '><legend class="vraag">' + esc(L(v.vraag)) + opt + "</legend>" + hulp + '<div class="opties ' + v.type + '">' +
      lijst.map(o => '<label class="optie"><input type="' + (multi ? "checkbox" : "radio") + '" name="' + id + '" value="' + o[0] + '"' + (aan(o[0]) ? " checked" : "") + "><span>" + esc(o[1]) + "</span></label>").join("") + "</div>" +
      (v.uitersten ? '<div class="uiter"><span>1: ' + L(v.uitersten[0]) + "</span><span>10: " + L(v.uitersten[1]) + "</span></div>" : "") + fout + "</fieldset>";
  }
  function bind(v) {
    const el = app.querySelector('[data-v="' + v.id + '"]');
    el.addEventListener("input", e => {
      if (v.type === "tekst" || v.type === "verhaal") st.a[v.id] = e.target.value;
      else if (v.type === "chips") {
        st.a[v.id] = [...el.querySelectorAll("input:checked")].map(i => +i.value);
        begrens(v, el);
      } else st.a[v.id] = +e.target.value;
      if (heeft(v)) fout(el, "");
      save();
    });
    if (v.type === "chips") begrens(v, el);
  }
  function begrens(v, el) {
    if (v.max < 2) return;
    const vol = el.querySelectorAll("input:checked").length >= v.max;
    el.querySelectorAll("input").forEach(i => i.disabled = vol && !i.checked);
  }
  function fout(el, tekst) {
    const f = el.querySelector(".fout"); f.textContent = tekst; f.hidden = !tekst;
    el.classList.toggle("mis", !!tekst);
    el.querySelectorAll("input,textarea").forEach(i => tekst ? i.setAttribute("aria-invalid", "true") : i.removeAttribute("aria-invalid"));
  }
  function toonFouten(lijst) {
    if (!lijst.length) return false;
    const i = lijst[0].querySelector("input:checked,input:not([disabled]),textarea");
    i.focus({ preventScroll: true }); lijst[0].scrollIntoView({ block: "center" });
    return true;
  }

  function intro() {
    app.innerHTML = '<form class="intro" novalidate><p class="tag">' + t("introTag") + "</p><h1>" + t("introTitel") + '</h1><p class="lead">' + t("introTekst") + '</p><p class="hulp">' + t("introTijd") + "</p>" +
      '<div class="kaart"><div class="twee"><div class="veld" id="v-naam"><label class="vraag" for="naam">' + t("naam") + '</label><input id="naam" type="text" maxlength="100" autocomplete="name" value="' + esc(st.naam) + '" aria-describedby="fn"><p class="fout" id="fn" hidden></p></div>' +
      '<div class="veld" id="v-email"><label class="vraag" for="email">' + t("email") + '</label><input id="email" type="email" maxlength="200" autocomplete="email" value="' + esc(st.email) + '" aria-describedby="fe"><p class="fout" id="fe" hidden></p></div></div>' +
      '<div class="val" aria-hidden="true"><label for="website">Website</label><input id="website" type="text" tabindex="-1" autocomplete="off"></div>' +
      '<div class="veld" id="v-akkoord"><label class="akkoord"><input id="akkoord" type="checkbox"' + (st.akkoord ? " checked" : "") + ' aria-describedby="fa"><span>' + t("akkoord") + ' <a href="' + esc(CONFIG.privacy) + '" target="_blank" rel="noopener">' + t("privacy") + '</a></span></label><p class="fout" id="fa" hidden></p></div>' +
      '<button class="btn" type="submit">' + t("start") + '</button><p class="hulp klein">' + t("bewaard") + "</p></div></form>";
    const $ = id => document.getElementById(id);
    app.oninput = null;
    $("naam").oninput = e => { st.naam = e.target.value; fout($("v-naam"), ""); save(); };
    $("email").oninput = e => { st.email = e.target.value; fout($("v-email"), ""); save(); };
    $("website").oninput = e => { st.website = e.target.value; };
    $("akkoord").onchange = e => { st.akkoord = e.target.checked; fout($("v-akkoord"), ""); save(); };
    app.querySelector("form").onsubmit = e => {
      e.preventDefault(); const mis = [];
      const zet = (el, s) => { fout(el, s); if (s) mis.push(el); };
      zet($("v-naam"), st.naam.trim() ? "" : t("foutVeld"));
      zet($("v-email"), /^\S+@\S+\.\S{2,}$/.test(st.email.trim()) ? "" : t("foutMail"));
      zet($("v-akkoord"), st.akkoord ? "" : t("foutAkkoord"));
      if (!toonFouten(mis)) ga(1);
    };
  }
  function scherm(n) {
    const s = SCHERMEN[n - 1];
    app.innerHTML = '<form class="stap" novalidate><p class="tag">' + esc(L(s.deel)) + '<span>' + t("stap") + " " + n + " " + t("van") + " " + N + '</span></p><h1 tabindex="-1">' + esc(L(s.titel)) + "</h1>" + (s.intro ? '<p class="lead">' + esc(L(s.intro)) + "</p>" : "") + s.vragen.map(veld).join("") +
      '<div class="rij nav"><button type="button" class="btn stil" id="terug">' + t("terug") + '</button><button type="submit" class="btn">' + t(n === N ? "klaar" : "verder") + "</button></div></form>";
    s.vragen.forEach(bind);
    document.getElementById("terug").onclick = () => ga(n - 1);
    app.querySelector("form").onsubmit = e => {
      e.preventDefault(); const mis = [];
      s.vragen.forEach(v => { const el = app.querySelector('[data-v="' + v.id + '"]'), ok = v.optioneel || heeft(v); fout(el, ok ? "" : t("foutVeld")); if (!ok) mis.push(el); });
      if (!toonFouten(mis)) ga(n + 1);
    };
  }
  function uitslag() {
    const u = bereken(), q = id => esc(lees(id)), voornaam = esc(st.naam.trim().split(/\s+/)[0]);
    const rij = (k, w) => "<div><dt>" + t(k) + "</dt><dd>" + w + "</dd></div>";
    const kwart = (k, w) => "<li><b>" + t(k) + "</b><p>" + w + "</p></li>";
    const pn = s => L(PIJLERS[s.id].naam), a1 = s => L(PIJLERS[s.id].acties[0]);
    app.innerHTML = '<div class="uitslag"><p class="tag">' + t("uTag") + '</p><h1 tabindex="-1">' + voornaam + (lang === "en" ? ", this is your 2027" : ", dit is jouw 2027") + '</h1><div id="status" role="status"></div>' +
      '<section class="fase"><p>' + t("uFase") + "</p><h2>" + L(u.fase.naam) + "</h2><p>" + L(u.fase.tekst) + "</p></section>" +
      "<section><h2>" + t("uTrots") + '</h2><ul class="trots">' + st.a.trots.map(i => "<li>" + esc(L(vraagMap.trots.opties[i])) + "</li>").join("") + '</ul><blockquote><cite>' + t("uMoment") + "</cite>" + q("trotsMoment") + "</blockquote></section>" +
      "<section><h2>" + t("uScore") + '</h2><p class="hulp">' + t("uScoreNoot") + '</p><ul class="scores">' + u.scores.map(s => "<li><span>" + pn(s) + '</span><i aria-hidden="true"><u style="width:' + s.score * 20 + '%"></u></i><b>' + getal(s.score) + "</b></li>").join("") + "</ul></section>" +
      "<section><h2>" + t("uSterk") + '</h2><div class="twee">' + u.sterk.map(s => '<div class="kaart"><h3>' + pn(s) + "</h3><p>" + sterkTekst(s) + "</p></div>").join("") + "</div></section>" +
      "<section><h2>" + t("uAandacht") + '</h2><div class="twee">' + u.aandacht.map(s => '<div class="kaart"><h3>' + pn(s) + "</h3><p>" + aandachtTekst(s) + '</p><p class="doen">' + t("uDoen") + "</p><ul>" + PIJLERS[s.id].acties.map(a => "<li>" + L(a) + "</li>").join("") + "</ul></div>").join("") + "</div></section>" +
      '<section class="visie"><h2>' + t("uVisie") + "</h2><p>" + q("visie") + '</p><p class="woorden">' + st.a.woorden.map(i => "<span>" + L(vraagMap.woorden.opties[i]) + "</span>").join("") + "</p><h3>" + t("uWaarom") + "</h3><p>" + q("waarom") + "</p></section>" +
      "<section><h2>" + t("uPlan") + '</h2><dl class="plan">' + rij("pDoel", "<strong>" + q("doel") + "</strong>") + rij("p90", q("doel90")) + rij("pTrain", q("trainingen")) + rij("pGew", q("gewoonte")) + rij("pStap", q("stap")) + rij("pAls", "<em>" + t("als") + ":</em> " + q("als") + "<br><em>" + t("dan") + ":</em> " + q("dan")) + "</dl></section>" +
      "<section><h2>" + t("uJaar") + '</h2><ol class="jaar">' + kwart("k1", "<strong>" + t("focusOp") + " " + pn(u.aandacht[0]).toLowerCase() + ".</strong> " + a1(u.aandacht[0])) + kwart("k2", "<strong>" + t("focusOp") + " " + pn(u.aandacht[1]).toLowerCase() + ".</strong> " + a1(u.aandacht[1])) + kwart("k3", t("k3t") + " " + pn(u.sterk[0]).toLowerCase() + ".") + kwart("k4", t("k4t")) + "</ol></section>" +
      "<section><h2>" + t("uAdvies") + '</h2><ul class="advies">' + advies().map(x => "<li>" + esc(x) + "</li>").join("") + '</ul><p class="slot">' + t("slot") + "</p></section>" +
      '<div class="rij knoppen"><button type="button" class="btn" id="pdf">' + t("pdf") + '</button><button type="button" class="btn stil" id="wijzig">' + t("wijzig") + '</button><button type="button" class="link" id="wis">' + t("wis") + "</button></div></div>";
    document.getElementById("pdf").onclick = () => window.print();
    document.getElementById("wijzig").onclick = () => ga(1);
    document.getElementById("wis").onclick = () => { if (confirm(t("wisZeker"))) { st = leeg(); zendStatus = ""; save(); ga(0); } };
  }

  /* ---------- Navigatie ---------- */
  function eersteOpen() { // laagste scherm dat nog niet compleet is
    if (!st.naam.trim() || !st.email.trim() || !st.akkoord) return 0;
    const i = SCHERMEN.findIndex(s => s.vragen.some(v => !v.optioneel && !heeft(v)));
    return i < 0 ? N + 1 : i + 1;
  }
  function teken(focus) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-lang]").forEach(b => { b.classList.toggle("active", b.dataset.lang === lang); b.setAttribute("aria-pressed", b.dataset.lang === lang); });
    const pct = Math.round(st.stap / (N + 1) * 100);
    bar.firstElementChild.style.width = pct + "%"; bar.setAttribute("aria-valuenow", pct); bar.setAttribute("aria-label", lang === "en" ? "Progress" : "Voortgang");
    if (st.stap === 0) intro(); else if (st.stap <= N) scherm(st.stap); else { uitslag(); verstuur(); }
    if (focus) { window.scrollTo(0, 0); const h = app.querySelector("h1[tabindex]"); if (h) h.focus({ preventScroll: true }); }
  }
  function ga(n, geenHistorie) {
    st.stap = Math.max(0, Math.min(n, eersteOpen())); save();
    if (!geenHistorie) history.pushState({ n: st.stap }, "");
    teken(true);
  }
  window.addEventListener("popstate", e => ga(e.state && typeof e.state.n === "number" ? e.state.n : 0, true));
  document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => { lang = b.dataset.lang; try { localStorage.setItem("e30-lang", lang); } catch (e) {} teken(); });
  st.stap = Math.min(st.stap, eersteOpen());
  history.replaceState({ n: st.stap }, "");
  teken();
})();
