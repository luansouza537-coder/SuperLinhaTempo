(function () {
  const ABAS = {
    rs: { nome: "Rio Grande do Sul", curto: "RS", conta: "acontecimentos" },
    brasil: { nome: "Brasil", curto: "Brasil", conta: "acontecimentos" },
    mundo: { nome: "Mundo", curto: "Mundo", conta: "acontecimentos" },
    pensadores: { nome: "Pensadores", curto: "Pensadores", conta: "pensadores",
      rotulo: "Pensadores", sub: "Pelo ano de nascimento, do mais recente ao mais antigo." }
  };
  let abaAtual = "brasil";

  const $ = (id) => document.getElementById(id);
  const listaAnos = $("anos");
  const vazio = $("vazio");
  const busca = $("busca");
  const filtroTag = $("filtro-tag");
  const detalhe = $("detalhe");

  // Liga cada imagem de dados/imagens.js ao acontecimento da mesma aba e ano
  // (e, se a imagem tiver "titulo", ao acontecimento cujo título o contém).
  Object.values(window.IMAGENS || {}).forEach((im) => {
    const alvo = ((window.DADOS || {})[im.aba] || []).find((i) =>
      i.ano === im.ano && !i.imagem && (!im.titulo || i.titulo.includes(im.titulo)));
    if (alvo) alvo.imagem = im;
  });

  const formatarAno = (ano) => (ano < 0 ? `${Math.abs(ano)} a.C.` : String(ano));
  const itens = (aba) => (window.DADOS && window.DADOS[aba]) || [];

  function el(tag, cls, texto) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texto != null) e.textContent = texto;
    return e;
  }

  function textoBusca(i) {
    return [i.ano, formatarAno(i.ano), i.periodo, i.local, i.titulo, i.autor, i.obra,
      i.descricao, i.importancia, i.nota, i.imagem && i.imagem.legenda, ...(i.tags || [])].join(" ").toLowerCase();
  }

  function atualizarContagem() {
    const c = $("contagem");
    c.innerHTML = "";
    Object.keys(ABAS).forEach((aba) => {
      c.appendChild(el("span", "label", `${ABAS[aba].curto}: ${itens(aba).length} ${ABAS[aba].conta}`));
    });
  }

  function atualizarFiltroTags() {
    const tags = [...new Set(itens(abaAtual).flatMap((i) => i.tags || []))].sort((a, b) => a.localeCompare(b, "pt"));
    filtroTag.innerHTML = "";
    filtroTag.appendChild(new Option("Todos os temas", ""));
    tags.forEach((t) => filtroTag.appendChild(new Option(t, t)));
  }

  function render() {
    const termo = busca.value.trim().toLowerCase();
    const tag = filtroTag.value;
    const todos = itens(abaAtual);
    const lista = todos
      .filter((i) => !termo || textoBusca(i).includes(termo))
      .filter((i) => !tag || (i.tags || []).includes(tag))
      .sort((a, b) => b.ano - a.ano); // ordem decrescente

    listaAnos.innerHTML = "";
    lista.forEach((item) => {
      const li = el("li", "ano-item");
      const btn = el("button", "ano-botao");
      btn.appendChild(el("span", "ano", formatarAno(item.ano)));
      if (item.imagem) btn.classList.add("tem-imagem");
      const txt = el("span", "ano-textos");
      txt.appendChild(el("span", "ano-titulo", item.titulo));
      const sub = [item.periodo, item.local].filter(Boolean).join(" · ");
      if (sub) txt.appendChild(el("span", "ano-sub", sub));
      btn.appendChild(txt);
      if (item.imagem) {
        const mini = el("img", "ano-mini");
        mini.src = item.imagem.arquivo; mini.alt = ""; mini.loading = "lazy";
        btn.appendChild(mini);
      }
      btn.addEventListener("click", () => abrirDetalhe(item, btn));
      li.appendChild(btn);
      listaAnos.appendChild(li);
    });

    vazio.hidden = lista.length > 0;
    vazio.textContent = todos.length === 0
      ? `Nenhum acontecimento cadastrado em ${ABAS[abaAtual].nome} ainda.`
      : "Nenhum resultado para essa busca.";
  }

  function abrirDetalhe(item, btn) {
    document.querySelectorAll(".ano-botao[aria-pressed='true']").forEach((b) => b.setAttribute("aria-pressed", "false"));
    btn.setAttribute("aria-pressed", "true");

    // Quando o período já começa pelo ano (ex.: "1937–1942") ou é o de vida
    // do pensador, mostra só o período.
    const ano = formatarAno(item.ano);
    $("det-ano").textContent = item.periodo && (abaAtual === "pensadores" || item.periodo.startsWith(String(Math.abs(item.ano))))
      ? item.periodo
      : [ano, item.periodo].filter(Boolean).join(" · ");
    $("det-titulo").textContent = item.titulo;

    const im = item.imagem;
    $("det-figura").hidden = !im;
    if (im) {
      const img = $("det-img");
      img.src = im.arquivo;
      img.alt = im.alt || im.legenda;
      $("det-legenda").textContent = im.legenda;
      const cred = $("det-credito");
      cred.innerHTML = "";
      cred.appendChild(document.createTextNode([im.autor, im.licenca].filter(Boolean).join(" · ") + " · "));
      const a = el("a", null, im.fonteNome || "Wikimedia Commons");
      a.href = im.fonte; a.target = "_blank"; a.rel = "noopener";
      cred.appendChild(a);
    }

    const meta = $("det-meta");
    meta.innerHTML = "";
    [["Local", item.local], ["Quem", item.autor], ["Documento ou obra", item.obra]].forEach(([k, v]) => {
      if (!v) return;
      meta.appendChild(el("dt", "label", k));
      meta.appendChild(el("dd", null, v));
    });
    meta.hidden = !meta.children.length;

    $("det-descricao").textContent = item.descricao || "—";
    $("det-importancia").textContent = item.importancia || "—";
    $("det-nota").hidden = !item.nota;
    $("det-nota-texto").textContent = item.nota || "";

    const tags = $("det-tags");
    tags.innerHTML = "";
    (item.tags || []).forEach((t) => {
      const b = el("button", "tag", t);
      b.addEventListener("click", () => { filtroTag.value = t; render(); });
      tags.appendChild(b);
    });

    const refs = $("det-referencias");
    refs.innerHTML = "";
    (item.referencias || []).forEach((r) => {
      const li = el("li");
      li.appendChild(el("span", "ref-tipo label", r.tipo || "ref"));
      const corpo = el("span", "ref-corpo");
      if (r.link) {
        const a = el("a", null, r.titulo);
        a.href = r.link; a.target = "_blank"; a.rel = "noopener";
        corpo.appendChild(a);
      } else {
        corpo.appendChild(el("span", "ref-titulo", r.titulo));
      }
      const extra = [r.autor, r.obra, r.arquivo, r.paginas ? `p. ${r.paginas}` : ""].filter(Boolean).join(" · ");
      if (extra) corpo.appendChild(el("span", "ref-extra", extra));
      li.appendChild(corpo);
      refs.appendChild(li);
    });
    if (!refs.children.length) refs.appendChild(el("li", "ref-extra", "Nenhuma fonte adicionada."));

    detalhe.hidden = false;
    $("linha-grade").classList.add("com-detalhe");
    if (window.matchMedia("(max-width: 1024px)").matches) detalhe.scrollIntoView({ block: "start" });
  }

  function trocarAba(aba) {
    abaAtual = aba;
    document.querySelectorAll(".aba").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.aba === aba)));
    $("aba-rotulo").textContent = ABAS[aba].rotulo || "Linha do tempo";
    $("aba-subtitulo").textContent = ABAS[aba].sub || "Do ano mais recente ao mais antigo.";
    $("aba-titulo").textContent = ABAS[aba].nome;
    busca.value = "";
    fecharDetalhe();
    atualizarFiltroTags();
    render();
  }

  document.querySelectorAll(".aba").forEach((b) => b.addEventListener("click", () => {
    trocarAba(b.dataset.aba);
    $("linha").scrollIntoView();
  }));
  busca.addEventListener("input", render);
  filtroTag.addEventListener("change", render);
  function fecharDetalhe() {
    detalhe.hidden = true;
    $("linha-grade").classList.remove("com-detalhe");
    document.querySelectorAll(".ano-botao[aria-pressed='true']").forEach((b) => b.setAttribute("aria-pressed", "false"));
  }
  $("fechar").addEventListener("click", fecharDetalhe);

  // Textura ASCII do topo: campo de caracteres com densidade de ruído suave.
  (function ascii() {
    const pre = $("ascii");
    const ramp = " .:-=+*#%@";
    const dens = (x, y) => (Math.sin(x * 0.09) + Math.cos(y * 0.18) + Math.sin((x + y) * 0.05)) / 3 * 0.5 + 0.5;
    const desenhar = () => {
      const cols = Math.ceil(innerWidth / 7.2), rows = Math.ceil(pre.parentElement.offsetHeight / 12);
      let out = "";
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const d = dens(x, y);
          out += d < 0.45 ? " " : ramp[Math.min(ramp.length - 1, Math.floor(d * ramp.length))];
        }
        out += "\n";
      }
      pre.textContent = out;
    };
    desenhar();
    addEventListener("resize", desenhar);
  })();

  atualizarContagem();
  trocarAba(abaAtual);
})();
