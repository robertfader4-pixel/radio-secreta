/* Тајни талас — бирач стила: пет српских изгледа. Чува избор у localStorage («tt-tema»). */
(function () {
  const TEME = [
    { id: "vez",      sr: "Вез",            es: "Bordado",        tc: "#f6efe3" },
    { id: "manastir", sr: "Манастир",       es: "Monasterio",     tc: "#141a33" },
    { id: "kafana",   sr: "Кафана",         es: "Taberna",        tc: "#2a1810" },
    { id: "cilim",    sr: "Пиротски ћилим", es: "Alfombra de Pirot", tc: "#b5121b" },
    { id: "beton",    sr: "Нови Београд",   es: "Hormigón",       tc: "#c9c8c3" }
  ];
  const KEY = "tt-tema", body = document.body, meta = document.querySelector('meta[name="theme-color"]');
  let cur; try { cur = localStorage.getItem(KEY); } catch { }
  if (!TEME.some(t => t.id === cur)) cur = "vez";

  const ul = document.createElement("ul");
  ul.className = "teme";
  ul.innerHTML = TEME.map(t =>
    `<li><button type="button" data-tema="${t.id}"><span class="sw sw-${t.id}"></span><span><b></b><small></small></span></button></li>`).join("");
  document.querySelector("header").appendChild(ul);

  function apply(id) {
    cur = id; body.dataset.tema = id;
    const t = TEME.find(x => x.id === id);
    if (meta) meta.content = t.tc;
    ul.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.tema === id));
    try { localStorage.setItem(KEY, id); } catch { }
  }
  function labels() {
    const es = document.documentElement.lang === "es";
    ul.setAttribute("aria-label", es ? "Estilo" : "Стил");
    ul.querySelectorAll("button").forEach(b => {
      const t = TEME.find(x => x.id === b.dataset.tema);
      b.querySelector("b").textContent = es ? t.es : t.sr;
      b.querySelector("small").textContent = es ? t.sr : t.es;
    });
  }
  ul.addEventListener("click", e => { const b = e.target.closest("button[data-tema]"); if (b) apply(b.dataset.tema); });
  new MutationObserver(labels).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  apply(cur); labels();
})();
