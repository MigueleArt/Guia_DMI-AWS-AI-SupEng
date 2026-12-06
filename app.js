(() => {
  const STORAGE_KEY = "dmi_2026_study_state_v1";

  const defaultState = {
    view: "home",
    readChapters: [],
    bestQuizPct: 0,
    openChecked: {},
    theme: "light",
    // Presentations state
    activeDeckId: "encuadre",
    slideIndex: 0,
    showNotes: true,
    presViewMode: "pdf", // pdf | notes
    // Exams state
    examTab: "quiz", // quiz | open | defense
    quizFilter: "all",
    quizQueue: [],
    quizPos: 0,
    quizScore: 0,
    quizAnswered: false,
    quizSelected: null,
    quizWrongIds: [],
    quizFinished: false,
    openIndex: 0,
    openRevealed: {},
    openDrafts: {},
    defenseIndex: 0,
    defenseRevealed: false,
    // Glossary state
    glossQuery: "",
    glossCat: "all",
    glossFlashcardMode: false,
    glossCardIndex: 0,
    glossCardFlipped: false
  };

  let state = loadState();
  let defenseTimer = null;
  let defenseSeconds = 60;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        ...defaultState,
        readChapters: Array.isArray(saved.readChapters) ? saved.readChapters : [],
        bestQuizPct: typeof saved.bestQuizPct === "number" ? saved.bestQuizPct : 0,
        openChecked: saved.openChecked || {},
        theme: saved.theme === "dark" ? "dark" : "light"
      };
    } catch {
      return { ...defaultState };
    }
  }

  function persistState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          readChapters: state.readChapters,
          bestQuizPct: state.bestQuizPct,
          openChecked: state.openChecked,
          theme: state.theme
        })
      );
    } catch {}
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const ICONS = {
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    bookOpen: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    presentation: '<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
    clipboard: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    circle: '<circle cx="12" cy="12" r="10"/>',
    xCircle: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    pointer: '<path d="m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/><path d="m13 13 6 6"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    fileText: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    note: '<path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    shuffle: '<path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'
  };

  function ico(name, sm = false) {
    return `<svg class="${sm ? "ico-sm" : "ico"}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("btn-theme");
    if (btn) {
      btn.innerHTML = state.theme === "dark"
        ? `${ico("sun")} <span>Modo claro</span>`
        : `${ico("moon")} <span>Modo nocturno</span>`;
    }
  }

  function navigate(view) {
    clearDefenseTimer();
    state.view = view;
    document.getElementById("sidebar")?.classList.remove("open");
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderSidebar() {
    const mainNav = document.getElementById("nav-main");
    const toolsNav = document.getElementById("nav-tools");
    const chapters = window.DMI_GUIDE_CHAPTERS || [];

    const mainItems = [
      { id: "home", icon: "home", label: "Inicio y Dashboard", pill: "", done: false },
      ...chapters.map((c) => {
        const done = state.readChapters.includes(c.id);
        return {
          id: "chapter:" + c.id,
          icon: "book",
          label: c.title.length > 24 ? c.title.slice(0, 23) + "…" : c.title,
          pill: done ? `${ico("check", true)}` : c.readTime,
          done
        };
      })
    ];

    const toolItems = [
      { id: "presentations", icon: "presentation", label: "Presentaciones 2026", pill: String((window.DMI_PRESENTATIONS || []).length) },
      { id: "exams", icon: "clipboard", label: "Simulacro y Exámenes", pill: "30+10" },
      { id: "glossary", icon: "bookOpen", label: "Glosario y Flashcards", pill: String((window.DMI_GLOSSARY || []).length) }
    ];

    mainNav.innerHTML = mainItems
      .map(
        (it) => `<button class="nav-btn ${state.view === it.id ? "active" : ""}" data-nav="${it.id}">
          <span class="nav-label">${ico(it.icon)} <span>${esc(it.label)}</span></span>${it.pill ? `<span class="nav-pill ${it.done ? "done" : ""}">${it.done ? it.pill : esc(it.pill)}</span>` : ""}
        </button>`
      )
      .join("");

    toolsNav.innerHTML = toolItems
      .map(
        (it) => `<button class="nav-btn ${state.view === it.id ? "active" : ""}" data-nav="${it.id}">
          <span class="nav-label">${ico(it.icon)} <span>${esc(it.label)}</span></span><span class="nav-pill">${esc(it.pill)}</span>
        </button>`
      )
      .join("");

    const pct = chapters.length ? Math.round((state.readChapters.length / chapters.length) * 100) : 0;
    document.getElementById("sidebar-progress-pct").textContent = `${pct}%`;
    document.getElementById("sidebar-progress-fill").style.width = `${pct}%`;

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => navigate(btn.dataset.nav));
    });
  }

  function renderHome() {
    const chapters = window.DMI_GUIDE_CHAPTERS || [];
    const totalChecked = Object.values(state.openChecked).filter(Boolean).length;
    const maxOpenChecks = (window.DMI_OPEN_EXAM || []).length * 4;

    return `
      <section class="hero">
        <span class="badge badge-amber">Evaluación Individual · Escrito en Papel + Defensa Oral</span>
        <h1>Súper Guía Interactiva — DMI 2026</h1>
        <p>Todo tu temario en un solo lugar: <strong>CampusOps (Semanas 1–10)</strong>, disección clara de tu <strong>Remedial Parcial 1</strong>, arquitectura completa de <strong>AI Support Engine</strong>, <strong>AWS Academy Cloud Foundations</strong>, visor de presentaciones y simulacros con retroalimentación inmediata.</p>
        <div class="hero-actions">
          <button class="btn btn-primary" data-nav="chapter:metodo">Empezar por Método 4-Pasos</button>
          <button class="btn btn-amber" data-nav="exams">Ir al Simulacro de Examen</button>
          <button class="btn" data-nav="presentations">Revisar Presentaciones (7)</button>
          <button class="btn" data-nav="glossary">Abrir Glosario</button>
        </div>
      </section>

      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-value">${state.readChapters.length}/${chapters.length}</div>
          <div class="stat-label">Capítulos completados</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${state.bestQuizPct}%</div>
          <div class="stat-label">Mejor nota en Quiz</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${totalChecked}/${maxOpenChecks}</div>
          <div class="stat-label">Criterios Examen Escrito</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${(window.DMI_PRESENTATIONS || []).reduce((a, d) => a + d.slideCount, 0)}</div>
          <div class="stat-label">Diapositivas 2026 indexadas</div>
        </div>
      </section>

      <div class="section-block">
        <h2>Ruta recomendada de estudio</h2>
        <div class="grid-2">
          ${chapters
            .map((c) => {
              const done = state.readChapters.includes(c.id);
              return `
            <article class="card card-clickable" data-nav="chapter:${c.id}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span class="badge">${esc(c.badge)}</span>
                <span class="time-capsule ${done ? "done" : ""}">
                  ${done ? `${ico("checkCircle", true)} Estudiado` : `${ico("clock", true)} ${esc(c.readTime)}`}
                </span>
              </div>
              <h3>${esc(c.title)}</h3>
              <p>${esc(c.subtitle)}</p>
            </article>`;
            })
            .join("")}
        </div>
      </div>

      <div class="section-block">
        <h2>Herramientas activas de práctica</h2>
        <div class="grid-3">
          <article class="card card-clickable" data-nav="presentations">
            <span class="badge badge-amber">7 Decks · 114 Slides</span>
            <h3>Visor de Presentaciones</h3>
            <p>Navega cada presentación de 2026 con teclado, lee las notas del docente y descarga los .pptx originales.</p>
          </article>
          <article class="card card-clickable" data-nav="exams">
            <span class="badge badge-sage">Quiz + Escrito + Oral</span>
            <h3>Centro de Simulacros</h3>
            <p>30 preguntas opción múltiple con feedback, 10 casos abiertos en 4 pasos y 12 tarjetas de defensa oral con reloj.</p>
          </article>
          <article class="card card-clickable" data-nav="glossary">
            <span class="badge">${(window.DMI_GLOSSARY || []).length} Términos</span>
            <h3>Glosario + Flashcards</h3>
            <p>Todas las palabras técnicas de DMI, AI-Sup y AWS explicadas en lenguaje claro con ejemplos reales.</p>
          </article>
        </div>
      </div>
    `;
  }

  function renderDiagramHtml(id) {
    const d = (window.DMI_DIAGRAMS || {})[id];
    if (!d) return "";
    return `
      <div class="diagram-box" data-diagram="${id}">
        <div class="diagram-header">
          <h3>${esc(d.title)}</h3>
          <span class="diagram-hint inline-label">${ico("pointer", true)} Haz clic en cada bloque para inspeccionar</span>
        </div>
        <div class="diagram-svg-wrap">${d.svg}</div>
        <div class="diagram-caption" id="cap-${id}">${esc(d.defaultCaption)}</div>
      </div>
    `;
  }

  function renderChapter(chapterId) {
    const chapters = window.DMI_GUIDE_CHAPTERS || [];
    const idx = chapters.findIndex((c) => c.id === chapterId);
    const ch = chapters[idx];
    if (!ch) return renderHome();

    const isRead = state.readChapters.includes(ch.id);
    const prev = idx > 0 ? chapters[idx - 1] : null;
    const next = idx < chapters.length - 1 ? chapters[idx + 1] : null;

    const diagramsHtml = (ch.diagrams || []).map(renderDiagramHtml).join("");

    const renderExplainBox = (eb) => {
      if (!eb) return "";
      return `
        <div class="explain-panel">
          <div class="explain-panel-title inline-label">${ico("info")} <span>${esc(eb.title || "Para entenderlo mejor")}</span></div>
          <div class="explain-panel-grid">
            <div class="explain-col"><strong>¿Qué es?</strong>${esc(eb.what)}</div>
            <div class="explain-col"><strong>¿Cómo funciona?</strong>${esc(eb.how)}</div>
            <div class="explain-col"><strong>¿Para qué sirve?</strong>${esc(eb.why)}</div>
          </div>
        </div>`;
    };

    const sectionsHtml = (ch.sections || [])
      .map((sec) => {
        if (sec.type === "steps") {
          return `
            <div class="section-block">
              <h2>${esc(sec.heading)}</h2>
              <div class="steps-grid">
                ${sec.items
                  .map(
                    (it) => `
                  <div class="step-card">
                    <div class="step-num">PASO ${esc(it.num)}</div>
                    <h3>${esc(it.title)}</h3>
                    <p>${esc(it.desc)}</p>
                  </div>`
                  )
                  .join("")}
              </div>
              ${renderExplainBox(sec.explainBox)}
            </div>`;
        }
        if (sec.type === "callout") {
          return `
            <div class="section-block">
              <div class="callout">
                <h3>${esc(sec.title)}</h3>
                <ul>${sec.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
              </div>
              ${renderExplainBox(sec.explainBox)}
            </div>`;
        }
        if (sec.type === "cards") {
          return `
            <div class="section-block">
              <h2>${esc(sec.heading)}</h2>
              <div class="grid-2">
                ${sec.items
                  .map(
                    (it) => `
                  <div class="card">
                    <h3 style="margin-top:0;">${esc(it.title)}</h3>
                    <p>${esc(it.text)}</p>
                  </div>`
                  )
                  .join("")}
              </div>
              ${renderExplainBox(sec.explainBox)}
            </div>`;
        }
        if (sec.type === "table") {
          return `
            <div class="section-block">
              <h2>${esc(sec.heading)}</h2>
              <div class="editorial-table-wrap">
                <table class="editorial-table">
                  <thead><tr>${sec.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
                  <tbody>
                    ${sec.rows
                      .map((r) => `<tr>${r.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`)
                      .join("")}
                  </tbody>
                </table>
              </div>
              ${renderExplainBox(sec.explainBox)}
            </div>`;
        }
        if (sec.type === "code") {
          return `
            <div class="section-block">
              ${sec.heading ? `<h2>${esc(sec.heading)}</h2>` : ""}
              <div class="code-card">
                <div class="code-card-head">${esc(sec.label || "Ejemplo / Pseudocódigo")}</div>
                <pre><code>${esc(sec.code)}</code></pre>
              </div>
              ${sec.note ? `<p style="font-size:13px;color:var(--muted-foreground);margin:4px 0 0;">${esc(sec.note)}</p>` : ""}
              ${renderExplainBox(sec.explainBox)}
            </div>`;
        }
        if (sec.type === "lessons") {
          return `
            <div class="section-block">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
                <h2 style="margin:0;border:none;padding:0;">${esc(sec.heading)}</h2>
                <div style="display:flex;gap:8px;">
                  <button class="btn btn-sm" data-acc-all="open" type="button">Abrir todos</button>
                  <button class="btn btn-sm" data-acc-all="close" type="button">Cerrar todos</button>
                </div>
              </div>
              ${sec.items
                .map(
                  (it, i) => `
                <div class="remedial-item ${i === 0 ? "open" : ""}">
                  <button class="remedial-head" type="button">
                    <span class="remedial-code">${esc(it.tag)}</span>
                    <span class="remedial-title">${esc(it.title)}</span>
                    <span style="color:var(--ink-muted);display:inline-flex;">${ico("chevronDown")}</span>
                  </button>
                  <div class="remedial-body">
                    <p class="lesson-explain">${esc(it.explain)}</p>
                    <div class="lesson-grid">
                      <div class="lesson-box"><strong class="inline-label">${ico("compass", true)} Analogía real:</strong> ${esc(it.analogy)}</div>
                      <div class="lesson-box warn"><strong class="inline-label">${ico("alert", true)} Error típico / trampa:</strong> ${esc(it.trap)}</div>
                    </div>
                    ${it.link ? `<div class="lesson-box" style="margin-top:10px;"><strong class="inline-label">${ico("link", true)} Conexión clave:</strong> ${esc(it.link)}</div>` : ""}
                  </div>
                </div>`
                )
                .join("")}
            </div>`;
        }
        if (sec.type === "remedial") {
          return `
            <div class="section-block">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
                <h2 style="margin:0;">${esc(sec.heading)}</h2>
                <div style="display:flex;gap:8px;">
                  <button class="btn btn-sm" id="btn-expand-all" type="button">Abrir todos</button>
                  <button class="btn btn-sm" id="btn-collapse-all" type="button">Cerrar todos</button>
                </div>
              </div>
              ${sec.items
                .map(
                  (it, i) => `
                <div class="remedial-item ${i === 0 ? "open" : ""}">
                  <button class="remedial-head" type="button">
                    <span class="remedial-code">${esc(it.code)}</span>
                    <span class="remedial-title">${esc(it.title)}</span>
                    <span style="color:var(--ink-muted);display:inline-flex;">${ico("chevronDown")}</span>
                  </button>
                  <div class="remedial-body">
                    ${
                      it.question
                        ? `<div class="remedial-question">
                            ${it.topic ? `<div class="rq-topic">${esc(it.topic)}</div>` : ""}
                            <strong class="inline-label">${ico("fileText", true)} Pregunta completa del examen:</strong><br/>
                            ${esc(it.question).replace(/\n/g, "<br/>")}
                          </div>`
                        : ""
                    }
                    <div class="remedial-simple"><strong class="inline-label">${ico("lightbulb", true)} En palabras sencillas:</strong> ${esc(it.simple)}</div>
                    <div class="remedial-before"><strong class="inline-label">${ico("alert", true)} Qué faltó en tu respuesta anterior:</strong> ${esc(it.before)}</div>
                    <div class="remedial-steps">
                      <strong class="inline-label">${ico("checkCircle", true)} Respuesta modelo 10/10 (4 pasos):</strong>
                      <ol>${it.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
                    </div>
                  </div>
                </div>`
                )
                .join("")}
            </div>`;
        }
        return "";
      })
      .join("");

    return `
      <div class="chapter-header">
        <span class="badge">${esc(ch.badge)}</span>
        <h1>${esc(ch.title)}</h1>
        <p class="lead">${esc(ch.intro)}</p>
        <div class="chapter-meta">
          <button class="btn btn-sm ${isRead ? "btn-primary" : ""}" id="btn-toggle-read" data-ch="${ch.id}" type="button">
            ${isRead ? `${ico("checkCircle", true)} Capítulo estudiado` : `${ico("circle", true)} Marcar como estudiado`}
          </button>
          <span class="time-capsule ${isRead ? "done" : ""}">${ico("clock", true)} Lectura estimada: ${esc(ch.readTime)}</span>
        </div>
      </div>

      ${diagramsHtml}
      ${sectionsHtml}

      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:32px;padding-top:20px;border-top:1px solid var(--border);">
        ${prev ? `<button class="btn" data-nav="chapter:${prev.id}">← ${esc(prev.title)}</button>` : `<button class="btn" data-nav="home">← Volver al inicio</button>`}
        ${next ? `<button class="btn btn-primary" data-nav="chapter:${next.id}">${esc(next.title)} →</button>` : `<button class="btn btn-amber" data-nav="exams">Ir al Simulacro de Examen →</button>`}
      </div>
    `;
  }

  function renderPresentations() {
    const decks = window.DMI_PRESENTATIONS || [];
    const deck = decks.find((d) => d.id === state.activeDeckId) || decks[0];
    if (!deck) return "<p>No se encontraron presentaciones.</p>";

    if (state.slideIndex >= deck.slides.length) state.slideIndex = 0;
    const slide = deck.slides[state.slideIndex];

    return `
      <div class="chapter-header">
        <span class="badge badge-amber">Material Oficial 2026</span>
        <h1>Visor de Presentaciones CampusOps (PDF + Notas)</h1>
        <p class="lead">Visualiza las 7 presentaciones de 2026 directamente en <strong>PDF original</strong>, descárgalas o cambia al modo <strong>Texto + Notas del docente</strong> para repasar diapositiva por diapositiva con las flechas <code>←</code> y <code>→</code>.</p>
      </div>

      <div class="deck-grid">
        ${decks
          .map(
            (d) => `
          <div class="card card-clickable" data-deck="${d.id}" style="${d.id === deck.id ? "border-color:var(--primary);background:var(--secondary);" : ""}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span class="badge">${esc(d.week)}</span>
              <span class="time-capsule">${d.slideCount} slides · PDF</span>
            </div>
            <h3 style="font-size:15px;margin:8px 0 4px;">${esc(d.title)}</h3>
            <p style="font-size:12.5px;">${esc(d.subtitle)}</p>
          </div>`
          )
          .join("")}
      </div>

      <div class="tabs">
        <button class="tab-btn ${state.presViewMode === "pdf" ? "active" : ""}" data-pmode="pdf" type="button">Visor PDF original</button>
        <button class="tab-btn ${state.presViewMode === "notes" ? "active" : ""}" data-pmode="notes" type="button">Texto + Notas del docente</button>
      </div>

      <div class="slide-stage">
        <div class="slide-toolbar">
          <div>
            <strong>${esc(deck.week)} · ${esc(deck.title)}</strong>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${
              state.presViewMode === "notes"
                ? `<button class="btn btn-sm" id="btn-slide-prev" type="button" ${state.slideIndex === 0 ? "disabled" : ""}>← Anterior</button>
                   <button class="btn btn-sm btn-primary" id="btn-slide-next" type="button" ${state.slideIndex === deck.slides.length - 1 ? "disabled" : ""}>Siguiente →</button>
                   <button class="btn btn-sm" id="btn-toggle-notes" type="button">${state.showNotes ? "Ocultar notas" : "Mostrar notas"}</button>`
                : `<a class="btn btn-sm" href="${esc(deck.file)}" target="_blank" rel="noopener">Abrir PDF en pestaña</a>`
            }
            <a class="btn btn-sm btn-primary" href="${esc(deck.file)}" download>${ico("download", true)} Descargar .pdf</a>
          </div>
        </div>

        ${
          state.presViewMode === "pdf"
            ? `<div class="pdf-viewer-wrap">
                <iframe class="pdf-frame" src="${esc(deck.file)}#view=FitH" title="${esc(deck.title)}"></iframe>
              </div>`
            : `<div class="slide-canvas">
                <div class="slide-counter">DIAPOSITIVA ${slide.number} DE ${deck.slides.length}</div>
                <h2>${esc(slide.heading)}</h2>
                <ul class="slide-lines">
                  ${slide.lines.map((l) => `<li>${esc(l)}</li>`).join("")}
                </ul>
              </div>
              ${
                state.showNotes
                  ? `<div class="slide-notes">
                      <strong class="inline-label">${ico("note", true)} Notas del docente:</strong><br/>
                      ${slide.notes ? esc(slide.notes).replace(/\n/g, "<br/>") : "<em>Esta diapositiva no contiene notas adicionales del docente.</em>"}
                    </div>`
                  : ""
              }
              <div class="slide-thumbs">
                ${deck.slides
                  .map(
                    (s, i) => `<button class="thumb-btn ${i === state.slideIndex ? "active" : ""}" data-slide-idx="${i}" type="button">${s.number}</button>`
                  )
                  .join("")}
              </div>`
        }
      </div>
    `;
  }

  function startQuiz(filter, customIds = null) {
    const all = window.DMI_QUIZ_QUESTIONS || [];
    state.quizFilter = filter;
    let pool = customIds ? all.filter((q) => customIds.includes(q.id)) : filter === "all" ? [...all] : all.filter((q) => q.topic === filter);
    state.quizQueue = pool;
    state.quizPos = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    state.quizSelected = null;
    state.quizWrongIds = [];
    state.quizFinished = false;
  }

  function renderQuizTab() {
    if (!state.quizQueue.length && !state.quizFinished) {
      startQuiz(state.quizFilter || "all");
    }

    const filters = [
      { id: "all", label: "Todos (30)" },
      { id: "dmi", label: "DMI Sem. 1–10 (14)" },
      { id: "ai", label: "AI Support Engine (6)" },
      { id: "aws", label: "AWS Foundations (10)" }
    ];

    let bodyHtml = "";
    if (state.quizFinished) {
      const total = state.quizQueue.length || 1;
      const pct = Math.round((state.quizScore / total) * 100);
      bodyHtml = `
        <div class="quiz-card" style="text-align:center;">
          <span class="badge ${pct >= 80 ? "badge-sage" : "badge-amber"}">Simulacro finalizado</span>
          <h2 style="font-size:32px;margin:12px 0 6px;">${state.quizScore} / ${total} aciertos (${pct}%)</h2>
          <p style="color:var(--ink-soft);margin-bottom:22px;">
            ${pct >= 85 ? "¡Excelente dominio! Estás muy sólido en la teoría y criterios técnicos." : pct >= 65 ? "Buen avance. Revisa las preguntas que fallaste para blindar tu examen." : "Conviene repasar los capítulos y reintentar las preguntas falladas."}
          </p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            ${state.quizWrongIds.length ? `<button class="btn btn-amber" id="btn-retry-wrong" type="button">Reintentar solo las falladas (${state.quizWrongIds.length})</button>` : ""}
            <button class="btn btn-primary" id="btn-restart-quiz" type="button">Repetir este bloque</button>
          </div>
        </div>`;
    } else {
      const q = state.quizQueue[state.quizPos];
      const letters = ["A", "B", "C", "D"];
      bodyHtml = `
        <div class="quiz-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <span class="badge">${esc(q.tag)}</span>
            <span style="font-family:var(--font-mono);font-size:12.5px;color:var(--ink-muted);">
              Pregunta ${state.quizPos + 1} / ${state.quizQueue.length} · Aciertos: ${state.quizScore}
            </span>
          </div>
          <div class="quiz-q">${esc(q.question)}</div>
          <div class="options-list">
            ${q.options
              .map((opt, idx) => {
                let cls = "";
                if (state.quizAnswered) {
                  if (idx === q.answer) cls = "correct";
                  else if (idx === state.quizSelected) cls = "wrong";
                }
                return `<button class="opt-btn ${cls}" data-opt="${idx}" ${state.quizAnswered ? "disabled" : ""} type="button">
                  <span class="opt-letter">${letters[idx]}.</span>
                  <span>${esc(opt)}</span>
                </button>`;
              })
              .join("")}
          </div>
          ${
            state.quizAnswered
              ? `<div class="feedback-box ${state.quizSelected === q.answer ? "ok" : "err"}">
                  <strong class="inline-label">${state.quizSelected === q.answer ? `${ico("checkCircle", true)} ¡Correcto!` : `${ico("xCircle", true)} Respuesta incorrecta`}</strong><br/>
                  ${esc(q.explanation)}
                </div>
                <div style="margin-top:16px;display:flex;justify-content:flex-end;">
                  <button class="btn btn-primary" id="btn-next-q" type="button">
                    ${state.quizPos + 1 < state.quizQueue.length ? "Siguiente pregunta →" : "Ver resultado final →"}
                  </button>
                </div>`
              : ""
          }
        </div>`;
    }

    return `
      <div class="tabs">
        ${filters
          .map((f) => `<button class="tab-btn ${state.quizFilter === f.id ? "active" : ""}" data-qfilter="${f.id}" type="button">${f.label}</button>`)
          .join("")}
      </div>
      ${bodyHtml}
    `;
  }

  function renderOpenExamTab() {
    const cases = window.DMI_OPEN_EXAM || [];
    const item = cases[state.openIndex] || cases[0];
    const draft = state.openDrafts[item.id] || { d: "", c: "", v: "", r: "" };
    const revealed = !!state.openRevealed[item.id];

    const totalChecks = Object.values(state.openChecked).filter(Boolean).length;
    const rawScore = Math.round((totalChecks / (cases.length * 4)) * 100);
    const cappedScore = Math.min(rawScore, 80);

    return `
      <div class="callout" style="margin-bottom:18px;">
        <h3>Puntaje autoevaluado: ${rawScore}/100 bruto · Nota registrable recuperación: ${cappedScore}/80</h3>
        <div style="font-size:13.5px;">Selecciona un escenario, redacta tus 4 bloques como en papel, luego revela la respuesta modelo y marca qué criterios sí cubriste.</div>
      </div>

      <div class="tabs">
        ${cases
          .map(
            (c, i) => `<button class="tab-btn ${i === state.openIndex ? "active" : ""}" data-open-idx="${i}" type="button">${esc(c.id)}</button>`
          )
          .join("")}
      </div>

      <div class="quiz-card">
        <span class="badge">${esc(item.tag)} · ${esc(item.id)}</span>
        <h3 style="font-size:22px;margin:10px 0 8px;">${esc(item.title)}</h3>
        <p style="background:var(--bg-soft);padding:14px 16px;border-radius:10px;font-size:14.5px;margin:0 0 10px;"><strong>Escenario:</strong> ${esc(item.scenario)}</p>
        <p style="font-size:14.5px;color:var(--navy);font-weight:600;margin:0 0 14px;">${esc(item.prompt)}</p>

        <div class="step-inputs">
          <div class="step-input-group">
            <label>1. Diagnóstico del problema</label>
            <textarea data-draft="d" placeholder="¿Qué falla exactamente y por qué?">${esc(draft.d)}</textarea>
          </div>
          <div class="step-input-group">
            <label>2. Decisión / cambio técnico concreto</label>
            <textarea data-draft="c" placeholder="¿Qué cambias en arquitectura, código, CI o AWS?">${esc(draft.c)}</textarea>
          </div>
          <div class="step-input-group">
            <label>3. Verificación objetiva</label>
            <textarea data-draft="v" placeholder="¿Qué prueba determinista o evidencia demuestra que funciona?">${esc(draft.v)}</textarea>
          </div>
          <div class="step-input-group">
            <label>4. Restricción o riesgo residual</label>
            <textarea data-draft="r" placeholder="¿Qué trade-off existe o qué NO resuelve este control?">${esc(draft.r)}</textarea>
          </div>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:space-between;align-items:center;">
          <button class="btn btn-primary" id="btn-reveal-open" type="button">
            ${revealed ? "Ocultar respuesta modelo" : "Revelar respuesta modelo y autoevaluar"}
          </button>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-sm" id="btn-open-prev" ${state.openIndex === 0 ? "disabled" : ""} type="button">← Anterior</button>
            <button class="btn btn-sm" id="btn-open-next" ${state.openIndex === cases.length - 1 ? "disabled" : ""} type="button">Siguiente →</button>
          </div>
        </div>

        ${
          revealed
            ? `<div style="margin-top:20px;padding-top:18px;border-top:1px solid var(--border);">
                <div class="remedial-steps" style="margin-bottom:16px;">
                  <strong class="inline-label">${ico("checkCircle", true)} Respuesta modelo (4 pasos):</strong>
                  <ol>
                    <li><strong>Diagnóstico:</strong> ${esc(item.model.diagnostico)}</li>
                    <li><strong>Decisión concreta:</strong> ${esc(item.model.decision)}</li>
                    <li><strong>Verificación objetiva:</strong> ${esc(item.model.verificacion)}</li>
                    <li><strong>Riesgo residual:</strong> ${esc(item.model.riesgo)}</li>
                  </ol>
                </div>
                <strong style="display:block;margin-bottom:8px;font-size:14px;">Autoevaluación (marca lo que sí incluiste en tu respuesta):</strong>
                ${item.checklist
                  .map((txt, ci) => {
                    const key = `${item.id}_${ci}`;
                    const checked = !!state.openChecked[key];
                    return `<label class="checklist-item">
                      <input type="checkbox" data-check="${key}" ${checked ? "checked" : ""} />
                      <span>${esc(txt)}</span>
                    </label>`;
                  })
                  .join("")}
              </div>`
            : ""
        }
      </div>
    `;
  }

  function clearDefenseTimer() {
    if (defenseTimer) {
      clearInterval(defenseTimer);
      defenseTimer = null;
    }
  }

  function renderDefenseTab() {
    const cards = window.DMI_DEFENSE_CARDS || [];
    const card = cards[state.defenseIndex] || cards[0];

    return `
      <div class="defense-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <span class="badge">${esc(card.topic)} · Tarjeta ${state.defenseIndex + 1}/${cards.length}</span>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="timer-badge inline-label" id="defense-timer-val">${ico("clock", true)} ${defenseSeconds}s</span>
            <button class="btn btn-sm" id="btn-timer-start" type="button">${ico("play", true)} Iniciar 60s</button>
            <button class="btn btn-sm" id="btn-timer-reset" type="button" aria-label="Reiniciar reloj">${ico("rotate", true)}</button>
          </div>
        </div>

        <h2 style="font-size:24px;margin:8px 0 18px;line-height:1.3;">"${esc(card.question)}"</h2>
        <p style="font-size:13.5px;color:var(--ink-muted);margin-bottom:18px;">Intenta responder en voz alta en 20–30 segundos usando: <em>Diagnóstico → Decisión → Prueba → Límite</em>.</p>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
          <button class="btn btn-primary" id="btn-toggle-def-ans" type="button">
            ${state.defenseRevealed ? "Ocultar respuesta" : "Ver respuesta modelo"}
          </button>
          <button class="btn" id="btn-def-next" type="button">Siguiente pregunta →</button>
          <button class="btn" id="btn-def-rand" type="button">${ico("shuffle", true)} Aleatoria</button>
        </div>

        ${
          state.defenseRevealed
            ? `<div class="feedback-box ok">
                <strong>Respuesta sugerida (20–30 s):</strong><br/>
                ${esc(card.answer)}
                <div style="margin-top:8px;font-size:13px;color:var(--navy);"><strong class="inline-label">${ico("lightbulb", true)} Tip extra:</strong> ${esc(card.tip)}</div>
              </div>`
            : ""
        }
      </div>
    `;
  }

  function renderExams() {
    return `
      <div class="chapter-header">
        <span class="badge badge-sage">Práctica Activa</span>
        <h1>Centro de Simulacros y Defensa Oral</h1>
        <p class="lead">Alterna entre el <strong>Quiz de Opción Múltiple</strong> con retroalimentación inmediata, el <strong>Examen Escrito de 4 Pasos</strong> y el <strong>Entrenador de Defensa Oral</strong>.</p>
      </div>

      <div class="tabs">
        <button class="tab-btn ${state.examTab === "quiz" ? "active" : ""}" data-etab="quiz" type="button">1. Quiz Opción Múltiple (30)</button>
        <button class="tab-btn ${state.examTab === "open" ? "active" : ""}" data-etab="open" type="button">2. Examen Escrito 4 Pasos (10)</button>
        <button class="tab-btn ${state.examTab === "defense" ? "active" : ""}" data-etab="defense" type="button">3. Defensa Oral Ping-Pong (12)</button>
      </div>

      ${state.examTab === "quiz" ? renderQuizTab() : state.examTab === "open" ? renderOpenExamTab() : renderDefenseTab()}
    `;
  }

  function renderGlossary() {
    const all = window.DMI_GLOSSARY || [];
    const q = state.glossQuery.trim().toLowerCase();
    const filtered = all.filter((g) => {
      const catOk = state.glossCat === "all" || g.cat === state.glossCat;
      const textOk = !q || g.term.toLowerCase().includes(q) || g.simple.toLowerCase().includes(q) || g.example.toLowerCase().includes(q);
      return catOk && textOk;
    });

    const catLabel = { dmi: "DMI / Móvil", ai: "AI Support Engine", aws: "AWS Foundations" };
    let body = "";

    if (state.glossFlashcardMode && filtered.length) {
      if (state.glossCardIndex >= filtered.length) state.glossCardIndex = 0;
      const fc = filtered[state.glossCardIndex];
      body = `
        <div class="defense-card" style="text-align:center;">
          <span class="badge">${catLabel[fc.cat] || fc.cat} · Flashcard ${state.glossCardIndex + 1}/${filtered.length}</span>
          <h2 style="font-size:28px;margin:18px 0;">${esc(fc.term)}</h2>
          ${
            state.glossCardFlipped
              ? `<p style="font-size:16px;max-width:56ch;margin:0 auto 12px;">${esc(fc.simple)}</p>
                 <p style="font-size:13.5px;color:var(--ink-soft);"><strong>Ejemplo:</strong> ${esc(fc.example)}</p>
                 <p style="font-size:13.5px;color:var(--sage);"><strong>Qué evita:</strong> ${esc(fc.avoids)}</p>`
              : `<p style="color:var(--ink-muted);">Piensa cómo explicarías este término en 1 frase sencilla...</p>`
          }
          <div style="display:flex;justify-content:center;gap:10px;margin-top:20px;flex-wrap:wrap;">
            <button class="btn btn-primary" id="btn-fc-flip" type="button">${state.glossCardFlipped ? "Ocultar definición" : "Voltear tarjeta"}</button>
            <button class="btn" id="btn-fc-next" type="button">Siguiente término →</button>
          </div>
        </div>`;
    } else {
      body = `
        <div class="glossary-grid">
          ${
            filtered.length
              ? filtered
                  .map(
                    (g) => `
              <article class="gloss-card">
                <span class="badge ${g.cat === "ai" ? "badge-amber" : g.cat === "aws" ? "badge-sage" : ""}">${catLabel[g.cat] || g.cat}</span>
                <div class="gloss-term">${esc(g.term)}</div>
                <p class="gloss-simple">${esc(g.simple)}</p>
                <p class="gloss-meta"><strong>Ejemplo:</strong> ${esc(g.example)}</p>
                <p class="gloss-meta"><strong>Por qué importa:</strong> ${esc(g.avoids)}</p>
              </article>`
                  )
                  .join("")
              : `<p style="color:var(--ink-muted);">No se encontraron términos con "${esc(state.glossQuery)}".</p>`
          }
        </div>`;
    }

    return `
      <div class="chapter-header">
        <span class="badge">Diccionario Técnico Claro</span>
        <h1>Glosario de Términos (${filtered.length})</h1>
        <p class="lead">Cada palabra técnica de DMI, AI Support Engine y AWS explicada en lenguaje sencillo, con ejemplo real y el error que evita.</p>
      </div>

      <div class="glossary-controls">
        <input class="input-search" id="gloss-search" type="text" value="${esc(state.glossQuery)}" placeholder="Filtrar término o palabra clave..." />
        <button class="btn ${state.glossFlashcardMode ? "btn-amber" : ""}" id="btn-gloss-mode" type="button">
          ${state.glossFlashcardMode ? `${ico("list", true)} Ver lista completa` : `${ico("layers", true)} Modo Flashcards`}
        </button>
      </div>

      <div class="tabs">
        <button class="tab-btn ${state.glossCat === "all" ? "active" : ""}" data-gcat="all" type="button">Todos (${all.length})</button>
        <button class="tab-btn ${state.glossCat === "dmi" ? "active" : ""}" data-gcat="dmi" type="button">DMI / Móvil</button>
        <button class="tab-btn ${state.glossCat === "ai" ? "active" : ""}" data-gcat="ai" type="button">AI Support Engine</button>
        <button class="tab-btn ${state.glossCat === "aws" ? "active" : ""}" data-gcat="aws" type="button">AWS Foundations</button>
      </div>

      ${body}
    `;
  }

  function bindDynamicEvents() {
    document.querySelectorAll("#app-content [data-nav]").forEach((el) => {
      el.addEventListener("click", () => navigate(el.dataset.nav));
    });

    // Interactive SVG diagrams
    document.querySelectorAll(".diagram-box").forEach((box) => {
      const id = box.dataset.diagram;
      const d = (window.DMI_DIAGRAMS || {})[id];
      const cap = document.getElementById("cap-" + id);
      if (!d || !cap) return;
      box.querySelectorAll(".svg-node").forEach((node) => {
        node.addEventListener("click", () => {
          const key = node.dataset.note;
          if (d.notes[key]) cap.innerHTML = `<strong>Detalle:</strong> ${esc(d.notes[key])}`;
        });
      });
    });

    // Chapter mark read
    const readBtn = document.getElementById("btn-toggle-read");
    if (readBtn) {
      readBtn.addEventListener("click", () => {
        const chId = readBtn.dataset.ch;
        if (state.readChapters.includes(chId)) {
          state.readChapters = state.readChapters.filter((x) => x !== chId);
        } else {
          state.readChapters.push(chId);
        }
        persistState();
        renderAll();
      });
    }

    // Remedial accordions
    document.querySelectorAll(".remedial-head").forEach((btn) => {
      btn.addEventListener("click", () => btn.parentElement.classList.toggle("open"));
    });
    document.getElementById("btn-expand-all")?.addEventListener("click", () => {
      document.querySelectorAll(".remedial-item").forEach((el) => el.classList.add("open"));
    });
    document.getElementById("btn-collapse-all")?.addEventListener("click", () => {
      document.querySelectorAll(".remedial-item").forEach((el) => el.classList.remove("open"));
    });
    document.querySelectorAll("[data-acc-all]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const block = btn.closest(".section-block");
        const open = btn.dataset.accAll === "open";
        block?.querySelectorAll(".remedial-item").forEach((el) => el.classList.toggle("open", open));
      });
    });

    // Presentations
    document.querySelectorAll("[data-pmode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.presViewMode = btn.dataset.pmode;
        renderContent();
      });
    });
    document.querySelectorAll("[data-deck]").forEach((el) => {
      el.addEventListener("click", () => {
        state.activeDeckId = el.dataset.deck;
        state.slideIndex = 0;
        renderContent();
      });
    });
    document.getElementById("btn-slide-prev")?.addEventListener("click", () => {
      if (state.slideIndex > 0) { state.slideIndex--; renderContent(); }
    });
    document.getElementById("btn-slide-next")?.addEventListener("click", () => {
      const deck = (window.DMI_PRESENTATIONS || []).find((d) => d.id === state.activeDeckId);
      if (deck && state.slideIndex < deck.slides.length - 1) { state.slideIndex++; renderContent(); }
    });
    document.getElementById("btn-toggle-notes")?.addEventListener("click", () => {
      state.showNotes = !state.showNotes;
      renderContent();
    });
    document.querySelectorAll("[data-slide-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.slideIndex = Number(btn.dataset.slideIdx);
        renderContent();
      });
    });

    // Exams tabs
    document.querySelectorAll("[data-etab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        clearDefenseTimer();
        state.examTab = btn.dataset.etab;
        renderContent();
      });
    });
    document.querySelectorAll("[data-qfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        startQuiz(btn.dataset.qfilter);
        renderContent();
      });
    });
    document.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.quizAnswered) return;
        const idx = Number(btn.dataset.opt);
        const q = state.quizQueue[state.quizPos];
        state.quizAnswered = true;
        state.quizSelected = idx;
        if (idx === q.answer) state.quizScore++;
        else state.quizWrongIds.push(q.id);
        renderContent();
      });
    });
    document.getElementById("btn-next-q")?.addEventListener("click", () => {
      if (state.quizPos + 1 < state.quizQueue.length) {
        state.quizPos++;
        state.quizAnswered = false;
        state.quizSelected = null;
      } else {
        state.quizFinished = true;
        const pct = Math.round((state.quizScore / Math.max(1, state.quizQueue.length)) * 100);
        if (pct > state.bestQuizPct) {
          state.bestQuizPct = pct;
          persistState();
        }
      }
      renderContent();
    });
    document.getElementById("btn-restart-quiz")?.addEventListener("click", () => {
      startQuiz(state.quizFilter);
      renderContent();
    });
    document.getElementById("btn-retry-wrong")?.addEventListener("click", () => {
      startQuiz(state.quizFilter, [...state.quizWrongIds]);
      renderContent();
    });

    // Open exam events
    document.querySelectorAll("[data-open-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.openIndex = Number(btn.dataset.openIdx);
        renderContent();
      });
    });
    document.querySelectorAll("[data-draft]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const item = (window.DMI_OPEN_EXAM || [])[state.openIndex];
        if (!item) return;
        if (!state.openDrafts[item.id]) state.openDrafts[item.id] = { d: "", c: "", v: "", r: "" };
        state.openDrafts[item.id][ta.dataset.draft] = ta.value;
      });
    });
    document.getElementById("btn-reveal-open")?.addEventListener("click", () => {
      const item = (window.DMI_OPEN_EXAM || [])[state.openIndex];
      if (!item) return;
      state.openRevealed[item.id] = !state.openRevealed[item.id];
      renderContent();
    });
    document.getElementById("btn-open-prev")?.addEventListener("click", () => {
      if (state.openIndex > 0) { state.openIndex--; renderContent(); }
    });
    document.getElementById("btn-open-next")?.addEventListener("click", () => {
      if (state.openIndex < (window.DMI_OPEN_EXAM || []).length - 1) { state.openIndex++; renderContent(); }
    });
    document.querySelectorAll("[data-check]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.openChecked[cb.dataset.check] = cb.checked;
        persistState();
        renderContent();
      });
    });

    // Defense oral events
    document.getElementById("btn-toggle-def-ans")?.addEventListener("click", () => {
      state.defenseRevealed = !state.defenseRevealed;
      renderContent();
    });
    document.getElementById("btn-def-next")?.addEventListener("click", () => {
      clearDefenseTimer();
      defenseSeconds = 60;
      state.defenseIndex = (state.defenseIndex + 1) % (window.DMI_DEFENSE_CARDS || []).length;
      state.defenseRevealed = false;
      renderContent();
    });
    document.getElementById("btn-def-rand")?.addEventListener("click", () => {
      clearDefenseTimer();
      defenseSeconds = 60;
      const len = (window.DMI_DEFENSE_CARDS || []).length;
      state.defenseIndex = Math.floor(Math.random() * len);
      state.defenseRevealed = false;
      renderContent();
    });
    document.getElementById("btn-timer-start")?.addEventListener("click", () => {
      clearDefenseTimer();
      if (defenseSeconds <= 0) defenseSeconds = 60;
      defenseTimer = setInterval(() => {
        defenseSeconds--;
        const el = document.getElementById("defense-timer-val");
        if (el) el.innerHTML = defenseSeconds > 0 ? `${ico("clock", true)} ${defenseSeconds}s` : `${ico("alert", true)} Tiempo`;
        if (defenseSeconds <= 0) clearDefenseTimer();
      }, 1000);
    });
    document.getElementById("btn-timer-reset")?.addEventListener("click", () => {
      clearDefenseTimer();
      defenseSeconds = 60;
      const el = document.getElementById("defense-timer-val");
      if (el) el.innerHTML = `${ico("clock", true)} 60s`;
    });

    // Glossary events
    const gs = document.getElementById("gloss-search");
    if (gs) {
      gs.addEventListener("input", () => {
        state.glossQuery = gs.value;
        renderContent();
        const fresh = document.getElementById("gloss-search");
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      });
    }
    document.querySelectorAll("[data-gcat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.glossCat = btn.dataset.gcat;
        state.glossCardIndex = 0;
        state.glossCardFlipped = false;
        renderContent();
      });
    });
    document.getElementById("btn-gloss-mode")?.addEventListener("click", () => {
      state.glossFlashcardMode = !state.glossFlashcardMode;
      state.glossCardFlipped = false;
      renderContent();
    });
    document.getElementById("btn-fc-flip")?.addEventListener("click", () => {
      state.glossCardFlipped = !state.glossCardFlipped;
      renderContent();
    });
    document.getElementById("btn-fc-next")?.addEventListener("click", () => {
      state.glossCardIndex++;
      state.glossCardFlipped = false;
      renderContent();
    });
  }

  function renderContent() {
    const container = document.getElementById("app-content");
    if (state.view === "home") container.innerHTML = renderHome();
    else if (state.view.startsWith("chapter:")) container.innerHTML = renderChapter(state.view.slice(8));
    else if (state.view === "presentations") container.innerHTML = renderPresentations();
    else if (state.view === "exams") container.innerHTML = renderExams();
    else if (state.view === "glossary") container.innerHTML = renderGlossary();
    else container.innerHTML = renderHome();
    bindDynamicEvents();
  }

  function renderAll() {
    applyTheme();
    renderSidebar();
    renderContent();
  }

  // Global Search (Ctrl+K)
  function openSearch() {
    const modal = document.getElementById("search-modal");
    const input = document.getElementById("global-search-input");
    modal.classList.add("open");
    input.value = "";
    renderSearchResults("");
    setTimeout(() => input.focus(), 20);
  }
  function closeSearch() {
    document.getElementById("search-modal").classList.remove("open");
  }
  function renderSearchResults(q) {
    const box = document.getElementById("global-search-results");
    const term = q.trim().toLowerCase();
    const hits = [];

    (window.DMI_GUIDE_CHAPTERS || []).forEach((c) => {
      if (!term || c.title.toLowerCase().includes(term) || c.subtitle.toLowerCase().includes(term)) {
        hits.push({ title: c.title, sub: "Capítulo · " + c.badge, action: () => navigate("chapter:" + c.id) });
      }
    });
    (window.DMI_GLOSSARY || []).forEach((g) => {
      if (term && (g.term.toLowerCase().includes(term) || g.simple.toLowerCase().includes(term))) {
        hits.push({
          title: g.term,
          sub: "Glosario · " + g.simple.slice(0, 75),
          action: () => {
            state.glossQuery = g.term;
            state.glossCat = "all";
            state.glossFlashcardMode = false;
            navigate("glossary");
          }
        });
      }
    });
    (window.DMI_PRESENTATIONS || []).forEach((d) => {
      d.slides.forEach((s, idx) => {
        if (term && (s.heading.toLowerCase().includes(term) || s.lines.join(" ").toLowerCase().includes(term))) {
          hits.push({
            title: `${d.week} · Slide ${s.number}: ${s.heading}`,
            sub: "Presentación · " + d.title,
            action: () => {
              state.activeDeckId = d.id;
              state.slideIndex = idx;
              navigate("presentations");
            }
          });
        }
      });
    });

    const limited = hits.slice(0, 14);
    box.innerHTML = limited.length
      ? limited
          .map(
            (h, i) => `<button class="search-res-item" data-sidx="${i}" type="button">
              <strong>${esc(h.title)}</strong>
              <small>${esc(h.sub)}</small>
            </button>`
          )
          .join("")
      : `<div style="padding:16px;color:var(--ink-muted);font-size:13.5px;">Sin resultados para "${esc(q)}".</div>`;

    box.querySelectorAll("[data-sidx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeSearch();
        limited[Number(btn.dataset.sidx)].action();
      });
    });
  }

  // Global Listeners
  document.getElementById("btn-theme").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    persistState();
    applyTheme();
  });
  document.getElementById("btn-menu").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });
  document.getElementById("btn-quick-quiz").addEventListener("click", () => {
    state.examTab = "quiz";
    navigate("exams");
  });
  document.getElementById("btn-open-search").addEventListener("click", openSearch);
  document.getElementById("search-modal").addEventListener("click", (e) => {
    if (e.target.id === "search-modal") closeSearch();
  });
  document.getElementById("global-search-input").addEventListener("input", (e) => {
    renderSearchResults(e.target.value);
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    } else if (e.key === "Escape") {
      closeSearch();
    } else if (state.view === "presentations" && !document.getElementById("search-modal").classList.contains("open")) {
      const deck = (window.DMI_PRESENTATIONS || []).find((d) => d.id === state.activeDeckId);
      if (!deck) return;
      if (e.key === "ArrowRight" && state.slideIndex < deck.slides.length - 1) {
        state.slideIndex++;
        renderContent();
      } else if (e.key === "ArrowLeft" && state.slideIndex > 0) {
        state.slideIndex--;
        renderContent();
      }
    }
  });

  renderAll();
})();
