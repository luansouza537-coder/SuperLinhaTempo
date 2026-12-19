# Grande Linha do Tempo da Pedagogia

Três linhas do tempo, em abas: **RS**, **Brasil** e **Mundo**. Os anos aparecem do mais recente ao mais antigo; clicar num ano abre o acontecimento, quem participou, o documento ou obra, a importância para a educação e as fontes.

## Estrutura

```
index.html        página
css/style.css     visual (sistema Design Protocolo Noturno)
js/app.js         funcionamento (abas, busca, filtro, detalhe)
dados/fontes.js   materiais de estudo e leituras citadas
dados/rs.js       acontecimentos do RS (vazia por enquanto)
dados/brasil.js   acontecimentos do Brasil
dados/mundo.js    acontecimentos do Mundo
dados/pensadores.js  pensadores (ano = nascimento; negativo = a.C.)
dados/imagens.js  imagens históricas (crédito e licença)
imagens/          arquivos das imagens
```

## Como adicionar um acontecimento

Em `dados/<aba>.js`, coloque itens dentro da lista:

```js
{
  ano: 1932,                 // número; use negativo para a.C. (ex.: -400)
  periodo: "1932–1937",      // opcional
  local: "Cidade",           // opcional
  titulo: "Título do acontecimento",
  autor: "Pessoas ou grupos envolvidos",
  obra: "Lei, documento ou obra",
  descricao: "O que aconteceu.",
  importancia: "Por que foi importante para a educação.",
  nota: "Opcional: correção ou aviso sobre a fonte.",
  tags: ["Tema 1", "Tema 2"],
  referencias: [
    material(1, "4–6"),      // unidade do material e páginas do PDF
    LEITURAS.ldb,            // leitura já cadastrada em dados/fontes.js
    { tipo: "artigo", titulo: "Título", autor: "Autor", link: "https://..." }
  ]
}
```

A ordem no arquivo não importa: a página ordena do ano mais recente ao mais antigo.

## Fontes

- **Brasil e Mundo:** material da disciplina "Organização do Trabalho Pedagógico nos Anos Iniciais do Ensino Fundamental", Unidades 1 a 4 (arquivos `Aula_1.pdf` a `Aula_4.pdf`). Os PDFs não estão no repositório; cada acontecimento indica o arquivo e a página.
- **Partes de Brasil, Mundo e Pensadores:** livro *História e Historiografia da Educação no Rio Grande do Sul* (Ripe, Souza e Oliveira, orgs., Editora Fi, 2019), de licença CC BY 4.0. Referência: `livroRS(capítulo, "páginas")`.
- **Unidade 4 (Aula_4.pdf):** planejamento e avaliação, usada em Pensadores.
- **Pensadores, Mundo e Brasil (1889):** material da disciplina "Pensamento Científico", Unidade 1, A construção do conhecimento científico (arquivo `A_Construção_do_Conhecimento_Científico.pdf`, referência `material("pc", página)`). Também não está no repositório.

## Imagens

As imagens ficam em `imagens/` e os dados delas em `dados/imagens.js`. Cada uma se liga ao acontecimento da mesma aba e ano. Todas vêm do Wikimedia Commons e são de domínio público ou de licença livre (CC0, CC BY, CC BY 3.0 BR). O site mostra legenda, autor, licença e link para a página de origem de cada uma. Ao trocar ou incluir uma imagem, mantenha esses créditos.

## Rodar

- **Local:** abra `index.html` no navegador.
- **Vercel:** importe o repositório em vercel.com (Framework Preset: *Other*, sem comando de build). Cada push publica de novo.
