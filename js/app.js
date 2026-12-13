(function () {
  const NOMES = { rs: "Rio Grande do Sul", brasil: "Brasil", mundo: "Mundo" };
  let abaAtual = "rs";

  const $ = (id) => document.getElementById(id);
  const listaAnos = $("anos");
  const vazio = $("vazio");
  const busca = $("busca");
  const filtroTag = $("filtro-tag");
  const detalhe = $("detalhe");

  // Anos negativos = antes de Cristo
  const formatarAno = (ano) => (ano < 0 ? `${Math.abs(ano)} a.C.` : String(ano));

  function itensDaAba() {
    return (window.DADOS && window.DADOS[abaAtual]) || [];
  }

  function textoBusca(item) {
    return [item.ano, formatarAno(item.ano), item.periodo, item.local, item.titulo, item.autor, item.obra,
      item.descricao, item.importancia, ...(item.tags || [])].join(" ").toLowerCase();
  }

  function atualizarFiltroTags() {
    const tags = [...new Set(itensDaAba().flatMap((i) => i.tags || []))].sort();
    filtroTag.innerHTML = '<option value="">Todos os temas</option>' +
      tags.map((t) => `<option value="${t}">${t}</option>`).join("");
  }

  function render() {
    const termo = busca.value.trim().toLowerCase();
    const tag = filtroTag.value;
    const todos = itensDaAba();
    const itens = todos
      .filter((i) => !termo || textoBusca(i).includes(termo))
      .filter((i) => !tag || (i.tags || []).includes(tag))
      .sort((a, b) => b.ano - a.ano); // ordem decrescente

    listaAnos.innerHTML = "";
    itens.forEach((item) => {
      const li = document.createElement("li");
      li.className = "ano-item";
      const btn = document.createElement("button");
      btn.className = "ano-botao";
      const sub = [item.periodo, item.local].filter(Boolean).join(" · ");
      btn.innerHTML = `<span class="ano">${formatarAno(item.ano)}</span>
        <span class="ano-titulo">${item.titulo || ""}</span>
        <span class="ano-autor">${sub}</span>`;
      btn.addEventListener("click", () => abrirDetalhe(item, btn));
      li.appendChild(btn);
      listaAnos.appendChild(li);
    });

    vazio.hidden = itens.length > 0;
    vazio.textContent = todos.length === 0
      ? `Nenhum acontecimento cadastrado em ${NOMES[abaAtual]} ainda.`
      : "Nenhum resultado para essa busca.";
  }

  function abrirDetalhe(item, btn) {
    document.querySelectorAll(".ano-botao.selecionado").forEach((b) => b.classList.remove("selecionado"));
    btn.classList.add("selecionado");
    $("det-ano").textContent = formatarAno(item.ano);
    $("det-periodo").textContent = item.periodo ? `Período: ${item.periodo}` : "";
    $("det-titulo").textContent = item.titulo || "";
    $("det-local").textContent = item.local || "—";
    $("det-autor").textContent = item.autor || "—";
    $("det-obra").textContent = item.obra || "—";
    $("det-descricao").textContent = item.descricao || "—";
    $("det-importancia").textContent = item.importancia || "—";
    $("det-tags").innerHTML = (item.tags || []).map((t) => `<span class="tag">${t}</span>`).join("");
    const refs = item.referencias || [];
    $("det-referencias").innerHTML = refs.length
      ? refs.map((r) => {
          const titulo = r.link ? `<a href="${r.link}" target="_blank" rel="noopener">${r.titulo}</a>` : r.titulo;
          const extra = [r.obra ? `In: ${r.obra}` : "", r.paginas ? `p. ${r.paginas}` : ""].filter(Boolean).join(", ");
          return `<li><span class="ref-tipo">${r.tipo || "ref"}</span> ${titulo}${r.autor ? ` — ${r.autor}` : ""}${extra ? `<br><small>${extra}</small>` : ""}</li>`;
        }).join("")
      : "<li class='sem-ref'>Nenhuma referência adicionada.</li>";
    detalhe.hidden = false;
  }

  function trocarAba(aba) {
    abaAtual = aba;
    document.querySelectorAll(".aba").forEach((b) => {
      const ativa = b.dataset.aba === aba;
      b.classList.toggle("ativa", ativa);
      b.setAttribute("aria-selected", ativa);
    });
    busca.value = "";
    detalhe.hidden = true;
    atualizarFiltroTags();
    render();
  }

  document.querySelectorAll(".aba").forEach((b) => b.addEventListener("click", () => trocarAba(b.dataset.aba)));
  busca.addEventListener("input", render);
  filtroTag.addEventListener("change", render);
  $("fechar").addEventListener("click", () => { detalhe.hidden = true; });

  trocarAba(abaAtual);
})();
