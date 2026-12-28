const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const EMAIL = "rachayitagupta@gmail.com", root = document.documentElement;
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const visit = { ab: "A", stars: new Set(), rooms: new Set() };

/* The owl: asleep by day, awake after dark */
$$(".owl").forEach(o => o.innerHTML = `<svg viewBox="100 118 262 196" aria-hidden="true"><image href="images/owl-body.png" width="448" height="448"/><image class="wing" href="images/owl-wing.png" width="448" height="448"/><g class="lids"><circle cx="237" cy="206" r="17.5" fill="#fdf0d6"/><circle cx="303" cy="198" r="17.5" fill="#fdf0d6"/><path d="M224 206q13 12 26 0M290 198q13 12 26 0" fill="none" stroke="#1d1a18" stroke-width="4.5" stroke-linecap="round"/><g class="zz" font-family="Kalam,cursive" font-weight="700" fill="currentColor"><text x="176" y="150" font-size="20">z</text><text x="158" y="134" font-size="26">z</text></g></g></svg>`);
let hush;
const say = (t, ms = 4500) => { $(".bubble").textContent = t; $("#guide").classList.add("talk"); clearTimeout(hush); hush = setTimeout(() => $("#guide").classList.remove("talk"), ms); };

/* Billboard A/B test */
$$("[data-ab]").forEach(b => b.onclick = () => {
  visit.ab = b.dataset.ab;
  $$("[data-ab]").forEach(x => x.setAttribute("aria-pressed", x === b));
  $("#headline").textContent = HEADLINES[visit.ab][0]; $("#subline").textContent = HEADLINES[visit.ab][1];
  report();
});

/* Projects as windows */
$("#house").innerHTML = WORK.map(w => `<li><button type="button" id="w-${w.id}"><span class="pane${w.logo ? " logo-pane" : ""}"><img src="${w.image}" alt="${esc(w.alt)}"></span><span class="hook">${esc(w.hook)}</span><span class="nm">${esc(w.name)}</span></button></li>`).join("");
const bar = (who, name, v) => `<p class="bar ${who}"><span class="who-name">${name}</span><span class="line"><i style="width:${v}%"></i><b>${v}%</b></span></p>`;
const results = r => `<section class="results"><h3>${esc(r.title)}</h3><p>${esc(r.note)}</p><div class="panels">${r.panels.map(([t, rows]) => `<div><h4>${esc(t)}</h4>${rows.map(([l, dh, pv]) => `<div class="row"><p>${esc(l)}</p>${bar("dh", "Deccan Herald", dh)}${bar("pv", "Prajavani", pv)}</div>`).join("")}</div>`).join("")}</div></section>`;
const dlg = $("#back");
WORK.forEach(w => $("#w-" + w.id).onclick = () => {
  $("#b").innerHTML = `<div class="msg"><h2 id="b-title">${esc(w.hook)}</h2><p class="hand">${esc(w.why)}</p><ul>${w.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>
    <div class="addr"><p class="win">${esc(w.win)}</p><p>${esc(w.name)}</p><p>${esc(w.role)}</p><p>${esc(w.when)}</p>${(w.links || []).map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join("")}</div>${w.steps ? `<ol class="steps">${w.steps.map(([t, d]) => `<li><b>${esc(t)}</b>${esc(d)}</li>`).join("")}</ol>` : ""}${w.results ? results(w.results) : ""}${w.gallery ? `<div class="gallery">${w.gallery.map(([src, alt, cap, url]) => `<figure${url ? ' class="site"' : ""}><a href="${url || src}" target="_blank" rel="noopener"><img src="${src}" alt="${esc(alt)}"></a><figcaption>${esc(cap)}</figcaption></figure>`).join("")}</div>` : ""}`;
  dlg.showModal(); dlg.scrollTop = 0; visit.rooms.add(w.id); report();
});
$(".close").onclick = () => dlg.close();
dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
if ("IntersectionObserver" in window && !calm.matches) {
  const lamp = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { setTimeout(() => e.target.classList.remove("off"), 150 + Math.random() * 700); lamp.unobserve(e.target); } }), { threshold: .35 });
  $$("#house li").forEach(l => { l.classList.add("off"); lamp.observe(l); });
}

/* Lightbulb constellation */
const LINES = STARS.map((_, i) => [i, (i + 1) % STARS.length]);
// One curve per pair of neighbouring stars: round glass, narrow neck, screw cap
const CURVES = ["M50 5A36 36 0 0 1 75.5 15.5", "M75.5 15.5A36 36 0 0 1 86 41", "M86 41C86 55 68 58 66 69", "M66 69V84Q66 88 62 88", "M62 88Q50 97 38 88", "M38 88Q34 88 34 84V69", "M34 69C32 58 14 55 14 41", "M14 41A36 36 0 0 1 24.5 15.5", "M24.5 15.5A36 36 0 0 1 50 5"];
$("#constellation svg").innerHTML = `<path class="glass" d="M50 5A36 36 0 0 1 86 41C86 55 68 58 66 69H34C32 58 14 55 14 41A36 36 0 0 1 50 5z"/>` +
  CURVES.map(d => `<path class="edge" d="${d}"/>`).join("") +
  '<path class="wire" d="M34 69H66M34 76H66M34 83H66M43 69V50q0-7 3.5-7t3.5 7q0-7 3.5-7t3.5 7V69"/><path class="rays" d="M50-4v-5M82 9l3.5-3.5M18 9l-3.5-3.5M95 41h4.5M5 41H.5"/>';
STARS.forEach(([x, y, t, d], i) => {
  const b = document.createElement("button");
  b.type = "button"; b.style.left = x + "%"; b.style.top = y + "%"; b.setAttribute("aria-label", "Star " + (i + 1));
  b.innerHTML = `<i></i><span>${esc(t)}</span>`;
  b.onclick = () => {
    visit.stars.add(i); b.classList.add("found"); b.setAttribute("aria-label", t);
    $("#s-title").textContent = t; $("#s-text").textContent = d;
    $$("#constellation .edge").forEach((l, k) => l.classList.toggle("on", LINES[k].every(n => visit.stars.has(n))));
    if (visit.stars.size === STARS.length && !$(".whole")) { $("#constellation").classList.add("whole"); say("Now there’s a bright idea!", 6000); }
    report();
  };
  $("#constellation").append(b);
});

/* How the evening went */
function report() {
  const s = visit.stars.size, r = visit.rooms.size;
  const bits = [`left headline ${visit.ab} on the billboard`];
  if (r) bits.push(`knocked on ${r} ${r === 1 ? "window" : "windows"}`);
  if (s) bits.push(`found ${s} of ${STARS.length} stars`);
  $("#report").textContent = `You watched the sun set${bits.length > 1 ? ", " + bits.slice(0, -1).join(", ") : ""} and ${bits.at(-1)}. Now it’s your turn to tell me something.`;
}
report();

/* The evening itself: t runs from 0 (afternoon) to 1 (midnight) */
let stops = [], vh = innerHeight, vw = innerWidth, routeTop = 0, routeLen = 1, owlWas = null, queued = false;
const clamp = x => Math.max(0, Math.min(1, x)), ramp = (t, a, b) => clamp((t - a) / (b - a));
const top_ = s => $(s).getBoundingClientRect().top + scrollY;
// The train slows down and waits at each city
const cities = $$(".city").length, ride = x => { const i = Math.floor(x), f = clamp((x - i - .22) / .56); return i + f * f * (3 - 2 * f); };
function measure() {
  vh = innerHeight; vw = root.clientWidth; routeTop = top_("#route"); routeLen = Math.max(1, $("#route").offsetHeight - $(".stage").offsetHeight);
  stops = [[0, 0], [top_("#about") - vh * .4, .08], [routeTop, .24], [routeTop + routeLen, .62], [top_("#work"), .74], [top_("#night") - vh * .4, .92], [top_("#contact") - vh * .5, 1]];
  tick();
}
function timeAt(y) {
  for (let i = 1; i < stops.length; i++) if (y <= stops[i][0]) { const [a, p] = stops[i - 1], [b, q] = stops[i]; return p + (q - p) * clamp((y - a) / Math.max(1, b - a)); }
  return 1;
}
function tick() {
  queued = false;
  const y = scrollY, t = timeAt(y);
  $(".sunset").style.opacity = ramp(t, .06, .3); $(".dusk").style.opacity = ramp(t, .4, .6); $(".night").style.opacity = ramp(t, .64, .86); $(".stars").style.opacity = ramp(t, .56, .84);
  $(".sun").style.transform = `translateY(${(8 + ramp(t, 0, .56) * 86 + ramp(t, .5, .66) * 60).toFixed(2)}vh) scale(${(1 + ramp(t, 0, .5) * .5).toFixed(3)})`;
  $(".moon").style.transform = `translateY(${(110 - ramp(t, .62, .94) * 96).toFixed(2)}vh)`;
  if (!calm.matches) $("#track").style.transform = `translate3d(${(-ride(clamp((y - routeTop) / routeLen) * (cities - 1)) * vw).toFixed(1)}px,0,0)`;
  const m = Math.min(1438, Math.round(990 + t * 448)), h = Math.floor(m / 60);
  $("#clock").textContent = `${h > 12 ? h - 12 : h}:${String(m % 60).padStart(2, "0")} pm`;
  const dark = t > .5, awake = t > .63;
  root.classList.toggle("dark", dark); root.classList.toggle("awake", awake);
  $("#guide").classList.toggle("on", y > vh * .8 && y < top_("#contact") - vh * .35);
  if (owlWas !== null && awake !== owlWas) say(awake ? "Oh good, it’s dark. Morning!" : "Too bright. Zzz.");
  owlWas = awake;
}
addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(tick); } }, { passive: true });
addEventListener("resize", measure); addEventListener("load", measure);
document.fonts?.ready.then(measure); new ResizeObserver(measure).observe(document.body);
let pokes = 0;
$("#guide").onclick = () => say(root.classList.contains("awake") ? ["Hoo’s there?", "Have you tried the stars?", "I do my best work after 8."][pokes++ % 3] : ["Zzz. Come back after sunset.", "Five more minutes…"][pokes++ % 2]);

/* Owl post: card into the envelope, owl swoops in, picks it up and flies to the moon. Then your email app opens. */
const wait = ms => new Promise(r => setTimeout(r, ms));
async function owlPost() {
  const box = $("#mailer"), owl = $("#courier"), mail = $("#parcel"), r = box.getBoundingClientRect(), W = innerWidth, H = innerHeight;
  const cx = r.left + r.width / 2, cy = Math.max(H * .45, Math.min(H * .72, r.top + r.height / 2)), size = Math.min(210, W * .42);
  const at = (x, y, s = 1, a = 0) => ({ transform: `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${a}deg) scale(${s})` });
  const hang = size * .5; // the envelope hangs this far below the owl
  owl.style.width = size + "px"; mail.style.width = size * .8 + "px";
  box.classList.add("in"); await wait(950);
  box.style.transformOrigin = `50% ${cy - r.top}px`;
  box.animate([{ transform: "none", opacity: 1 }, { transform: "scale(.2)", opacity: 1, offset: .85 }, { transform: "scale(.17)", opacity: 0 }], { duration: 600, easing: "ease-in", fill: "forwards" });
  await wait(480); mail.classList.add("on"); mail.animate([at(cx, cy)], { duration: 1, fill: "forwards" });
  owl.classList.add("on");
  await owl.animate([at(W + size, H * .08, .8, -14), at(cx + W * .22, cy - H * .34, .95, -10), at(cx, cy - hang, 1, 0)], { duration: 1050, easing: "cubic-bezier(.3,.1,.4,1)", fill: "forwards" }).finished;
  const m = $(".moon").getBoundingClientRect(), mx = m.left + m.width / 2, my = Math.max(20, m.top + m.height / 2);
  const path = [[cx, cy - hang, 1, 0], [cx, cy - hang + 12, 1, 3], [cx - W * .16, cy - H * .2, .92, -8], [cx - W * .04, cy - H * .42, .66, 8], [mx, my, .06, 14]];
  const go = { duration: 2000, easing: "ease-in-out", fill: "forwards" };
  mail.animate(path.map(([x, y, s, a]) => at(x, y + hang * s, s, a * .6)), go);
  await owl.animate(path.map(q => at(...q)), go).finished;
}
function resetPost() {
  const box = $("#mailer"); box.classList.remove("in");
  [box, $("#courier"), $("#parcel")].forEach(e => { e.getAnimations().forEach(a => a.cancel()); e.classList.remove("on"); });
}
let busy = false;
$("#card").onsubmit = async e => {
  e.preventDefault(); if (busy) return;
  const name = $("#from").value.trim(), msg = $("#message").value.trim();
  if (!msg) { $("#message").focus(); return; }
  const url = `mailto:${EMAIL}?subject=${encodeURIComponent("A postcard" + (name ? " from " + name : " for you"))}&body=${encodeURIComponent("Dear Rachayita,\n\n" + msg + (name ? "\n\n" + name : ""))}`;
  busy = true;
  if (!calm.matches && Element.prototype.animate) { $("#hint").textContent = "Owl post, coming to collect…"; try { await owlPost(); } catch { /* the message matters more than the show */ } }
  location.href = url;
  $("#hint").innerHTML = `Your email app should be open. Press send there to finish. Nothing opened? <a href="${esc(url)}">Try again</a> or write to ${EMAIL}.`;
  resetPost(); busy = false;
};
$("#copy").onclick = async e => {
  try { await navigator.clipboard.writeText(EMAIL); e.target.textContent = "Copied!"; } catch { e.target.textContent = EMAIL; }
  setTimeout(() => e.target.textContent = "Copy email", 2500);
};
$("#year").textContent = new Date().getFullYear();
