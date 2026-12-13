# Grande Linha do Tempo da Pedagogia

Três linhas do tempo, em abas: **RS**, **Brasil** e **Mundo**. Os anos aparecem em ordem decrescente; clicar num ano abre o acontecimento com autor, obra, importância para a educação e referências (PDFs, artigos, livros).

## Estrutura

```
index.html        página
css/style.css     visual
js/app.js         funcionamento (abas, busca, detalhe)
dados/rs.js       acontecimentos do RS
dados/brasil.js   acontecimentos do Brasil
dados/mundo.js    acontecimentos do Mundo
pdfs/             (opcional) PDFs guardados no projeto
```

## Como adicionar um acontecimento

Em `dados/<aba>.js`, coloque itens dentro da lista `[]`:

```js
window.DADOS.brasil = [
  {
    ano: 1932,                 // número; use negativo para a.C. (ex.: -400)
    periodo: "1932–1937",      // opcional: quando o acontecimento dura vários anos
    local: "Cidade",           // opcional
    titulo: "Título do acontecimento",
    autor: "Nome do autor",
    obra: "Nome da obra",
    descricao: "O que aconteceu.",
    importancia: "Por que foi importante para a educação.",
    tags: ["Tema 1", "Tema 2"],
    referencias: [
      { tipo: "pdf",    titulo: "Título", autor: "Autor", link: "pdfs/arquivo.pdf#page=10", paginas: "10–25" },
      { tipo: "artigo", titulo: "Título", autor: "Autor", link: "https://..." },
      { tipo: "livro",  titulo: "Título", autor: "Autor" }
    ]
  }
];
```

A ordem dos itens no arquivo não importa: a página ordena do ano mais recente ao mais antigo.

## Rodar

- **Local:** abra `index.html` no navegador.
- **Vercel:** importe o repositório em vercel.com (Framework Preset: *Other*, sem comando de build). Cada push publica de novo.

## Fontes já incorporadas

**RS** — RIPE, Fernando; SOUZA, José Edimar de; OLIVEIRA, Maria Augusta Martiarena de (Orgs.). *História e Historiografia da Educação no Rio Grande do Sul: instituições, culturas e práticas educativas*. Porto Alegre: Editora Fi, 2019. Licença CC BY 4.0. PDF em `pdfs/historia-historiografia-educacao-rs-2019.pdf`. Cada acontecimento da aba RS aponta para o capítulo e a página de onde veio.
