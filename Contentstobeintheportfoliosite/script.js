const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

document.title = `${ME.name} — ${ME.role}`;
$("navName").textContent = ME.name;
$("status").textContent = ME.status;
$("headline").textContent = ME.headline;
$("lead").textContent = ME.lead;

$("cta").innerHTML =
  `<a class="btn primary" href="#projects">View my work</a>` +
  (ME.resume ? `<a class="btn" href="${esc(ME.resume)}">Download résumé</a>` : "") +
  `<a class="btn" href="mailto:${esc(ME.email)}">Email me</a>`;

$("stats").innerHTML = ME.stats
  .map(([n, l]) => `<div class="stat"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("");

$("projectGrid").innerHTML = ME.projects.map(p => `
  <article class="card">
    <h3>${esc(p.name)}</h3><div class="sub">${esc(p.sub)}</div>
    <div class="cs">
      <div><strong>Problem</strong>${esc(p.problem)}</div>
      <div><strong>What I built</strong>${esc(p.built)}</div>
      <div><strong>Result</strong>${esc(p.result)}</div>
    </div>
    ${p.image ? `<figure class="shot"><img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.name)}" loading="lazy"><figcaption>${esc(p.imageCaption || "")}</figcaption></figure>` : ""}
    <div class="tags">${p.tech.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
    ${(p.live || p.code) ? `<div class="row">${p.live ? `<a href="${esc(p.live)}">Live demo →</a>` : ""}${p.code ? `<a href="${esc(p.code)}">Source code →</a>` : ""}</div>` : ""}
  </article>`).join("");

$("skillGrid").innerHTML = Object.entries(ME.skills).map(([k, v]) => `
  <div class="card"><h3 style="font-size:16px">${esc(k)}</h3>
  <div class="tags">${v.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div></div>`).join("");

$("timeline").innerHTML = ME.experience.map(e => `
  <article><div class="when">${esc(e.when)}</div><h3>${esc(e.title)}</h3>
  <ul>${e.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></article>`).join("");

$("academicGrid").innerHTML = (ME.academic || []).map(p => `
  <article class="card">
    <h3>${esc(p.name)}</h3>
    <ul class="plain">${p.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    <div class="tags">${p.tech.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
  </article>`).join("");
$("certList").innerHTML = (ME.certifications || []).map(c => `<li>${esc(c)}</li>`).join("");

$("cTitle").textContent = ME.contactTitle;
$("cText").textContent = ME.contactText;
$("cLinks").innerHTML =
  `<a class="btn primary" href="mailto:${esc(ME.email)}">${esc(ME.email)}</a>` +
  (ME.github ? `<a class="btn" href="${esc(ME.github)}">GitHub</a>` : "") +
  (ME.linkedin ? `<a class="btn" href="${esc(ME.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>` : "");
$("foot").textContent = `© ${new Date().getFullYear()} ${ME.name}`;

$("theme").onclick = () => {
  const r = document.documentElement;
  const dark = r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme:dark)").matches;
  r.dataset.theme = dark ? "light" : "dark";
};
