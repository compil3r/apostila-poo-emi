/* Visualizador de apostila: monta a página a partir dos blocos registrados
   em window.POO.apostilas[<id>], com sumário lateral, scrollspy, cópia de
   código e menu responsivo. */
(function () {
  "use strict";
  const POO = (window.POO = window.POO || {});

  /* ---------- utilidades ---------- */
  function el(tag, props, children) {
    const node = document.createElement(tag);
    if (props) {
      for (const k in props) {
        if (k === "class") node.className = props[k];
        else if (k === "html") node.innerHTML = props[k];
        else if (k === "text") node.textContent = props[k];
        else if (k.startsWith("on") && typeof props[k] === "function")
          node.addEventListener(k.slice(2), props[k]);
        else if (props[k] != null) node.setAttribute(k, props[k]);
      }
    }
    (children || []).forEach((c) => {
      if (c == null) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }
  const slugNum = (txt) => {
    const m = /^\s*(\d+)\.\s*/.exec(txt);
    return m ? m[1] : null;
  };
  const stripNum = (txt) => txt.replace(/^\s*\d+\.\s*/, "");
  const ICONS = {
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  };

  /* ---------- agrupamento dos blocos em módulos → seções → subseções ----------
     Bloco { type:'module', num?, label, title, desc? } abre um módulo. Apostilas
     sem blocos de módulo continuam funcionando: as seções caem num módulo
     implícito (sem faixa de abertura). */
  function buildModel(blocks) {
    const modules = [];
    let mod = null;
    let sec = null;
    let sub = null;
    let modCount = 0;
    let secCount = 0;

    const ensureModule = () => {
      if (!mod) {
        modCount += 1;
        mod = { id: "mod-" + modCount, hasHeader: false, sections: [] };
        modules.push(mod);
      }
    };
    const ensureSection = () => {
      ensureModule();
      if (!sec) {
        secCount += 1;
        sec = { num: String(secCount), title: "", id: "sec-" + secCount, parts: [] };
        mod.sections.push(sec);
      }
    };

    for (const b of blocks) {
      if (b.type === "module") {
        modCount += 1;
        mod = {
          id: "mod-" + modCount,
          hasHeader: true,
          num: b.num || null,
          label: b.label || "",
          title: b.title || "",
          desc: b.desc || "",
          sections: [],
        };
        modules.push(mod);
        sec = null;
        sub = null;
        continue;
      }
      if (b.type === "h2") {
        ensureModule();
        secCount += 1;
        sec = {
          num: slugNum(b.text) || String(secCount),
          title: stripNum(b.text),
          id: "sec-" + secCount,
          parts: [],
        };
        mod.sections.push(sec);
        sub = null;
        continue;
      }
      ensureSection();
      if (b.type === "h3") {
        sub = { title: b.text, blocks: [], id: sec.id + "-sub-" + (sec.parts.length + 1) };
        sec.parts.push({ kind: "sub", sub });
        continue;
      }
      if (b.type === "hr") {
        sub = null; // não absorve blocos soltos após a divisória
        sec.parts.push({ kind: "rule" });
        continue;
      }
      if (sub) sub.blocks.push(b);
      else sec.parts.push({ kind: "block", block: b });
    }
    // remove divisória final redundante de cada seção
    modules.forEach((m) =>
      m.sections.forEach((s) => {
        while (s.parts.length && s.parts[s.parts.length - 1].kind === "rule") s.parts.pop();
      })
    );
    return modules;
  }

  /* ---------- render de blocos individuais ---------- */
  function renderBlock(b) {
    if (b.type === "p") return el("p", { class: "prose prose-p", html: b.text });
    if (b.type === "quote")
      return el("figure", { class: "reflection" }, [
        el("span", { class: "reflection__eyebrow", text: "Pare e pense" }),
        el("p", { class: "reflection__text", html: b.text }),
      ]);
    if (b.type === "callout")
      return el("div", { class: "callout" }, [
        el("p", { class: "callout__text", html: b.text }),
      ]);
    if (b.type === "list") {
      const ul = el("ul", { class: "prose prose-list prose-list--" + (b.list || "ul") });
      b.items.forEach((it) => ul.appendChild(el("li", { html: it })));
      return ul;
    }
    if (b.type === "code") return renderCode(b.code);
    return null;
  }

  function inferFilename(code) {
    const m = /class\s+([A-Za-z_]\w*)/.exec(code);
    if (m) return m[1].replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase() + ".py";
    if (/^\s*(try|import|from)\b/.test(code)) return "exemplo.py";
    return "exemplo.py";
  }

  function renderCode(code) {
    const lines = POO.highlightLines(code);
    const isSnippet = lines.length < 3;
    const raw = code.replace(/\n$/, "");

    const copyBtn = el("button", {
      class: "code-ide__copy",
      type: "button",
      "aria-label": "Copiar código",
      html: ICONS.copy + "<span>Copiar</span>",
      onclick: function () {
        const restore = () => {
          copyBtn.classList.remove("is-done");
          copyBtn.innerHTML = ICONS.copy + "<span>Copiar</span>";
        };
        const done = () => {
          copyBtn.classList.add("is-done");
          copyBtn.innerHTML = ICONS.check + "<span>Copiado</span>";
          clearTimeout(copyBtn._t);
          copyBtn._t = setTimeout(restore, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(raw).then(done, () => fallbackCopy(raw, done));
        } else fallbackCopy(raw, done);
      },
    });

    const bar = el("div", { class: "code-ide__bar" }, [
      el("span", { class: "code-ide__dots" }, [el("span"), el("span"), el("span")]),
      isSnippet ? null : el("span", { class: "code-ide__file", text: inferFilename(code) }),
      el("span", { class: "code-ide__lang", text: "PYTHON" }),
      copyBtn,
    ]);

    const codeEl = el("div", { class: "code-ide__code" });
    lines.forEach((html, idx) => {
      codeEl.appendChild(
        el("div", { class: "code-line" }, [
          el("span", { class: "code-line__gutter", text: String(idx + 1) }),
          el("span", { class: "code-line__text", html: html || "&nbsp;" }),
        ])
      );
    });

    return el("div", { class: "code-ide" + (isSnippet ? " code-ide--snippet" : "") }, [
      bar,
      el("div", { class: "code-ide__scroll" }, [codeEl]),
    ]);
  }

  function fallbackCopy(text, done) {
    const ta = el("textarea", { style: "position:fixed;left:-9999px;top:0;" });
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (e) {}
    document.body.removeChild(ta);
  }

  function renderBlocksInto(parent, blocks) {
    blocks.forEach((b) => {
      const node = renderBlock(b);
      if (node) parent.appendChild(node);
    });
  }

  /* ---------- render de subseções (exercício / erro / comum) ---------- */
  function renderSub(sub) {
    const isExercise = /^Exerc[ií]cio/i.test(sub.title);
    const mistake = /^Erro\s+\d/i.exec(sub.title);

    if (isExercise) {
      const titleClean = sub.title.replace(/^Exerc[ií]cio\s*\d*\s*[—-]?\s*/i, "");
      const card = el("section", { class: "exercise", id: sub.id }, [
        el("div", { class: "exercise__head" }, [
          el("span", { class: "exercise__badge", text: "Exercício" }),
          el("h4", { class: "exercise__title", html: titleClean || sub.title }),
        ]),
      ]);
      renderBlocksInto(card, sub.blocks);
      return card;
    }

    if (mistake) {
      const titleClean = sub.title.replace(/^Erro\s+\d+\s*:\s*/i, "");
      const card = el("section", { class: "mistake", id: sub.id }, [
        el("div", { class: "mistake__head" }, [
          el("span", { class: "mistake__badge", text: "Erro " + mistake[0].replace(/\D/g, "") }),
          el("h4", { class: "mistake__title", html: titleClean }),
        ]),
      ]);
      renderBlocksInto(card, sub.blocks);
      return card;
    }

    const wrap = el("div", { class: "subsection", id: sub.id }, [
      el("h4", { class: "subsection__title", html: sub.title }),
    ]);
    renderBlocksInto(wrap, sub.blocks);
    return wrap;
  }

  /* ---------- faixa de abertura de módulo (mundo escuro) ---------- */
  function renderModuleOpener(m) {
    const kicker = m.num ? "Módulo " + m.num + " · " + m.label : m.label;
    return el("section", { class: "module-opener", id: m.id }, [
      m.label || m.num
        ? el("div", { class: "module-opener__eyebrow", text: kicker })
        : null,
      el("h2", { class: "module-opener__title", html: m.title }),
      m.desc ? el("p", { class: "module-opener__desc", html: m.desc }) : null,
    ]);
  }

  function renderSection(s) {
    const secEl = el("section", { class: "section", id: s.id }, [
      el("p", { class: "section__num", text: "Seção " + s.num }),
      el("h3", { class: "section__title", html: s.title }),
    ]);
    s.parts.forEach((part) => {
      if (part.kind === "rule") secEl.appendChild(el("hr", { class: "rule" }));
      else if (part.kind === "sub") secEl.appendChild(renderSub(part.sub));
      else {
        const node = renderBlock(part.block);
        if (node) secEl.appendChild(node);
      }
    });
    return secEl;
  }

  /* ---------- montagem da página ---------- */
  function render(data) {
    const meta = data.meta;
    const modules = buildModel(data.blocks);

    document.title = meta.title + " · POO";

    /* breadcrumb */
    const here = document.querySelector(".crumbs__here");
    if (here) here.textContent = meta.title;

    /* cabeçalho da apostila */
    const head = document.getElementById("lesson-head");
    head.appendChild(
      el("div", { class: "chips" }, (meta.chips || []).map((c, i) =>
        el("span", { class: "chip" + (i === 0 ? " chip--stage" : ""), text: c })
      ))
    );
    head.appendChild(el("div", { class: "lesson-head__eyebrow", text: meta.eyebrow || "Apostila" }));
    head.appendChild(el("h1", { class: "lesson-head__title", html: meta.title }));
    if (meta.lead) head.appendChild(el("p", { class: "lesson-head__lead", html: meta.lead }));
    if (meta.objectives && meta.objectives.length) {
      const obj = el("div", { class: "objectives" }, [
        el("p", { class: "objectives__title", text: "Ao final desta apostila, você será capaz de" }),
      ]);
      const ul = el("ul");
      meta.objectives.forEach((o) => ul.appendChild(el("li", { html: o })));
      obj.appendChild(ul);
      head.appendChild(obj);
    }

    /* corpo */
    const body = document.getElementById("lesson-body");
    modules.forEach((m) => {
      if (m.hasHeader) body.appendChild(renderModuleOpener(m));
      m.sections.forEach((s) => body.appendChild(renderSection(s)));
    });

    body.appendChild(
      el("footer", { class: "foot" }, [
        el("p", {
          html:
            "Material da disciplina de Programação Orientada a Objetos · IFRS Porto Alegre. " +
            "Erro também é informação: teste, compare e justifique suas escolhas.",
        }),
      ])
    );

    /* sumário lateral */
    buildTOC(modules);

    /* comportamentos */
    setupScrollSpy(modules);
    setupDrawer();
    setupProgressAndTop();
  }

  /* ---------- sumário (TOC) ---------- */
  function buildSectionGroup(s) {
    const subs = s.parts.filter((p) => p.kind === "sub").map((p) => p.sub);
    const group = el("li", { class: "toc__group", "data-target": s.id });

    const link = el("a", {
      class: "toc__link",
      href: "#" + s.id,
      "data-target": s.id,
    }, [
      el("span", { class: "toc__num", text: s.num.padStart(2, "0") }),
      el("span", { class: "toc__label", html: s.title }),
      el("span", { class: "toc__dot", "aria-hidden": "true" }),
    ]);
    group.appendChild(link);

    if (subs.length) {
      const subUl = el("ul", { class: "toc__sub" });
      subs.forEach((sub) => {
        subUl.appendChild(
          el("li", {}, [
            el("a", {
              class: "toc__sublink",
              href: "#" + sub.id,
              "data-target": sub.id,
              html: tocSubLabel(sub.title),
            }),
          ])
        );
      });
      group.appendChild(subUl);
    }
    return group;
  }

  function buildTOC(modules) {
    const toc = document.getElementById("toc");
    modules.forEach((m) => {
      const modLi = el("li", { class: "toc__module" });
      if (m.hasHeader) {
        const kicker = m.num ? "Módulo " + m.num : m.label;
        modLi.appendChild(
          el("a", { class: "toc__modhead", href: "#" + m.id, "data-target": m.id }, [
            el("span", { class: "toc__modkicker", text: kicker }),
            el("span", { class: "toc__modtitle", html: m.title }),
          ])
        );
      }
      const secUl = el("ul", { class: "toc__module-secs" });
      m.sections.forEach((s) => secUl.appendChild(buildSectionGroup(s)));
      modLi.appendChild(secUl);
      toc.appendChild(modLi);
    });

    toc.addEventListener("click", (e) => {
      const a = e.target.closest("a[data-target]");
      if (!a) return;
      if (window.matchMedia("(max-width: 860px)").matches) closeDrawer();
    });
  }

  function tocSubLabel(title) {
    return title
      .replace(/^Exerc[ií]cio\s*(\d+)\s*[—-]?\s*/i, "Ex. $1 · ")
      .replace(/^Erro\s+(\d+)\s*:\s*/i, "Erro $1 · ");
  }

  /* ---------- scrollspy ---------- */
  function setupScrollSpy(modules) {
    const anchors = [];
    modules.forEach((m) => {
      if (m.hasHeader) anchors.push({ id: m.id, type: "mod", mod: m.id });
      m.sections.forEach((s) => {
        anchors.push({ id: s.id, type: "sec", mod: m.id, sec: s.id });
        s.parts.forEach((p) => {
          if (p.kind === "sub") anchors.push({ id: p.sub.id, type: "sub", mod: m.id, sec: s.id });
        });
      });
    });

    const all = {};
    document.querySelectorAll("#toc a[data-target]").forEach((a) => {
      all[a.getAttribute("data-target")] = a;
    });
    const groups = {};
    document.querySelectorAll("#toc .toc__group").forEach((g) => {
      groups[g.getAttribute("data-target")] = g;
    });

    let currentActive = null;
    const offset = 110;

    function onScroll() {
      const y = window.scrollY + offset;
      let active = anchors.length ? anchors[0] : null;
      for (const a of anchors) {
        const node = document.getElementById(a.id);
        if (node && node.offsetTop <= y) active = a;
        else break;
      }
      if (!active || active.id === currentActive) return;
      currentActive = active.id;

      Object.values(all).forEach((l) => l.removeAttribute("aria-current"));
      Object.values(groups).forEach((g) => g.classList.remove("is-open"));

      // módulo ativo
      if (active.mod && all[active.mod]) all[active.mod].setAttribute("aria-current", "true");
      // seção ativa (abre subtópicos)
      if (active.sec) {
        if (groups[active.sec]) groups[active.sec].classList.add("is-open");
        if (all[active.sec]) all[active.sec].setAttribute("aria-current", "true");
      }
      // subtópico ativo
      if (active.type === "sub" && all[active.id]) all[active.id].setAttribute("aria-current", "true");

      const focusLink = all[active.sec] || all[active.id];
      if (focusLink) {
        const sb = document.getElementById("sidebar");
        const r = focusLink.getBoundingClientRect();
        const sr = sb.getBoundingClientRect();
        if (r.top < sr.top + 60 || r.bottom > sr.bottom - 20) {
          focusLink.scrollIntoView({ block: "nearest" });
        }
      }
    }

    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { onScroll(); ticking = false; });
    }, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }

  /* ---------- drawer (mobile) ---------- */
  let overlayEl;
  function openDrawer() {
    document.getElementById("sidebar").classList.add("is-open");
    overlayEl.classList.add("is-visible");
    document.getElementById("menu-toggle").setAttribute("aria-expanded", "true");
  }
  function closeDrawer() {
    document.getElementById("sidebar").classList.remove("is-open");
    overlayEl.classList.remove("is-visible");
    document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
  }
  function setupDrawer() {
    overlayEl = el("div", { class: "overlay", id: "overlay", onclick: closeDrawer });
    document.body.appendChild(overlayEl);
    const toggle = document.getElementById("menu-toggle");
    toggle.addEventListener("click", () => {
      if (document.getElementById("sidebar").classList.contains("is-open")) closeDrawer();
      else openDrawer();
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });
  }

  /* ---------- progresso + voltar ao topo ---------- */
  function setupProgressAndTop() {
    const fill = document.getElementById("progress-fill");
    const label = document.getElementById("progress-label");
    const toTop = el("button", {
      class: "to-top", id: "to-top", "aria-label": "Voltar ao topo",
      html: ICONS.up,
      onclick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
    });
    document.body.appendChild(toTop);

    function update() {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.round((window.scrollY / docH) * 100)) : 0;
      if (fill) fill.style.width = pct + "%";
      if (label) label.textContent = "LEITURA " + pct + "%";
      toTop.classList.toggle("is-visible", window.scrollY > 600);
    }
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { update(); ticking = false; });
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- boot ---------- */
  function getParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }
  POO.initViewer = function () {
    const id = getParam("a") || "encapsulamento";
    const data = (POO.apostilas || {})[id];
    const body = document.getElementById("lesson-body");
    if (!data) {
      body.appendChild(
        el("div", { class: "objectives" }, [
          el("p", { class: "objectives__title", text: "Apostila não encontrada" }),
          el("p", { class: "prose prose-p", html: 'Não foi possível carregar a apostila <code>' + id + "</code>. <a href=\"index.html\">Voltar ao catálogo</a>." }),
        ])
      );
      return;
    }
    render(data);
  };
})();
