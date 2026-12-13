---
name: design-protocolo-noturno
description: >-
  Sistema visual obrigatório para criar ou revisar qualquer site, landing page, página, componente ou tela de interface. Tela escura de "protocolo de dados", com fundo quase preto, um único azul elétrico (#0000ff) como sinal, cantos de 2px, nada de sombras, rótulos em fonte monoespaçada com prefixo "•" e textura ASCII no hero. Use sempre que o pedido envolver HTML/CSS, Tailwind, React, layout, cores, tipografia, botões, cards, navegação ou "deixar o site bonito", mesmo que o pedido não cite esta skill ou o design.md.
---

# Design Protocolo Noturno

Esta skill transforma o `design.md` (cópia integral em `references/DESIGN.md`) em regras de execução.
**O `design.md` é a fonte de verdade.** Esta skill o interpreta, organiza e completa com as regras
implícitas. Quando esta skill e o `design.md` discordarem, vale o `design.md`, exceto nos conflitos
internos resolvidos na seção 11.

## 0. Como usar esta skill

Antes de escrever uma única linha de CSS ou HTML:

1. Leia as seções 1–3 (princípios, tokens, tipografia). Elas valem para tudo.
2. Para cada componente que for criar, use a especificação da seção 6. Não invente um componente
   novo se um existente resolve. Se precisar de um novo, derive dele (seção 8).
3. Cole o bloco de tokens da seção 12 no projeto **antes** de estilizar. Todo valor visual sai
   de um token; valores soltos (`#1a1a1a`, `border-radius: 8px`, `box-shadow`) são proibidos.
4. Ao terminar, rode a checklist da seção 10 item por item. Um item reprovado = entrega não pronta.

**Identidade da marca:** esta skill define a *linguagem visual*, não a marca. Use sempre o nome,
o logo e os textos do projeto atual. Nunca escreva "vana" nem copie conteúdo da marca de referência.

---

## 1. Princípios de design (o "porquê" de cada regra)

Quando uma regra específica não cobrir um caso, decida pelo princípio.

| # | Princípio | O que significa na prática |
|---|-----------|----------------------------|
| P1 | **A cor é sinal, não decoração.** | O azul `#0000ff` marca ação, marca e dado. Se algo é azul, deve significar algo. Elementos neutros ficam neutros. |
| P2 | **Uma voz cromática.** | Um azul de marca, dois tons auxiliares da mesma família, e só. Verde e orquídea são pontuação rara (< 10 ocorrências no site inteiro). |
| P3 | **Profundidade por camada, não por sombra.** | Elevação = subir um degrau na pilha `#0d0d0d → #161616 → #252525 → #3b3b3b`, mais hairline branca de baixa opacidade. Nada "flutua". |
| P4 | **Comando, não marketing.** | Botões e cards são retângulos de 2px de raio: leem como comandos de terminal. Nada de gradiente, brilho, raio grande ou ícone fofo. |
| P5 | **Duas vozes tipográficas que não se misturam.** | Sans geométrica para prosa humana; pixel/mono para metadados de máquina. Nunca no mesmo bloco de texto. |
| P6 | **Tracking apertado é assinatura.** | Letter-spacing negativo em todos os tamanhos (−0.02em na maioria). Tracking 0 ou positivo é genérico. |
| P7 | **Dado como textura.** | Imagem = arte de dados (ASCII, grades, nós, cubos, pontos). Nunca fotografia, nunca lifestyle, nunca ilustração orgânica. |
| P8 | **Ritmo medido.** | Densidade confortável, grid de 4px, ≥ 48px entre seções. O conteúdo respira, mas sem vazio decorativo. |
| P9 | **Contenção acima de tudo.** | Em dúvida, remova. Um elemento a menos é mais fiel ao sistema que um elemento a mais. |

---

## 2. Tokens — Cores

### 2.1 Paleta e papel de cada cor

| Token | Valor | Papel | Pode preencher área? |
|-------|-------|-------|----------------------|
| `--color-electric-indigo` | `#0000ff` | Cor de marca. CTA preenchido, texto de marca, padrão ASCII, faixa divisória | **Sim** (única cor que preenche áreas grandes; nunca fundo de página) |
| `--color-cobalt-pulse` | `#4141fc` | Bordas de botão, acento secundário, hover de controles contornados, faixa divisória alternativa | Só faixa divisória e render 3D |
| `--color-periwinkle-veil` | `#8b8bfe` | Borda de botão fantasma, traço decorativo suave | Não |
| `--color-lime-beacon` | `#7fd579` | Pontuação: marcador de cursor/localização, variante de botão contornado | **Nunca** (só 1px de borda, ícone pequeno, marcador) |
| `--color-orchid-whisper` | `#d896ff` | Pontuação: variante de botão contornado, acento de ícone | **Nunca** |
| `--color-midnight-void` | `#0d0d0d` | Fundo da página | Fundo |
| `--color-carbon-panel` | `#161616` | Cards e painéis | Superfície |
| `--color-graphite-lift` | `#252525` | Superfície elevada, hover de card, cabeçalhos de painel | Superfície (nunca CTA principal) |
| `--color-steel-hover` | `#3b3b3b` | Superfície mais alta, botão neutro preenchido, estado ativo | Superfície |
| `--color-pure-signal` | `#ffffff` | Títulos, texto de botão, texto de alto contraste | Não (texto) |
| `--color-soft-mist` | `#eaeaea` | Texto de corpo, descrições | Não (texto) |
| `--color-charcoal` | `#333333` | Bordas e sublinhados **apenas na faixa clara** | Não |
| `--color-warm-filament` | `#b8ad97` | Traço/preenchimento de SVG decorativo e ilustrações abstratas | Só dentro de ilustrações |

### 2.2 Regras de cor

- **C1.** `#0000ff` é a **única** cor de preenchimento de botão de ação principal.
- **C2.** Nenhum azul fora de `#0000ff / #4141fc / #8b8bfe`. Nada de `#3b82f6`, `#2563eb`, azul do Tailwind, azul do Bootstrap.
- **C3.** Verde e orquídea: somente borda de 1px, ícone pequeno, marcador. Somados, menos de 10 ocorrências no site.
- **C4.** Texto de corpo é `#eaeaea`. `#ffffff` só para títulos e texto de botão.
- **C5.** Hairlines: `#ffffff` com 10–20% de opacidade (`rgba(255,255,255,.10)` a `.20`). Padrão: 12%.
- **C6.** `#333333` só aparece em faixas claras. Em fundo escuro, use hairline branca translúcida.
- **C7.** Nenhum gradiente em nenhuma superfície, botão ou texto.
- **C8.** Precisa de uma segunda cor? Ela entra como borda de 1px ou traço de ícone, nunca como fundo.
- **C9.** Seleção de texto, foco e links seguem a família azul (ex.: `::selection { background:#0000ff; color:#fff }`).

### 2.3 Pilha de superfícies (sistema de elevação)

| Nível | Token | Valor | Uso |
|-------|-------|-------|-----|
| 1 | Midnight Void | `#0d0d0d` | Página |
| 2 | Carbon Panel | `#161616` | Cards, painéis, contêineres |
| 3 | Graphite Lift | `#252525` | Card elevado, hover, painel interativo |
| 4 | Steel Hover | `#3b3b3b` | Botão neutro preenchido, estado ativo |

- **E1.** Um elemento fica sempre **um** degrau acima do pai. Nunca pule degraus (card `#3b3b3b` direto sobre `#0d0d0d` é erro).
- **E2.** Hover/ativo de superfície = subir um degrau (`#161616 → #252525`).
- **E3.** `box-shadow`, `drop-shadow`, `filter: drop-shadow`, glow e `backdrop-filter: blur` decorativo são proibidos. Única exceção aceitável: o anel de foco (seção 7).

---

## 3. Tokens — Tipografia

### 3.1 Famílias

| Token | Fonte | Substituta | Uso |
|-------|-------|------------|-----|
| `--font-sans` | Cofo Sans | **Inter** | Toda a interface: títulos, corpo, botões, links |
| `--font-pixel` | Cofo Sans Pixel | **JetBrains Mono** | Só metadados: links de navegação, tags, rótulos técnicos, legendas de dado |

Cofo Sans é paga e raramente está disponível. Padrão de implementação: Inter (400, 700) e
JetBrains Mono (400) via Google Fonts ou self-host. A pilha de fallback do pixel deve terminar em
`monospace`, não em sans-serif (correção do `design.md`, ver seção 11).

### 3.2 Escala tipográfica

| Papel | Família | Peso | Tamanho | Line-height | Letter-spacing |
|-------|---------|------|---------|-------------|----------------|
| Display (H1 do hero, título de seção principal) | sans | 700 | 64px | 1.1 | −1.28px (−0.02em) |
| Título de seção intermediário | sans | 700 | 40px | 1.1 | −0.8px (−0.02em) |
| Subheading (título de card grande, H3) | sans | 700 | 24px | 1.15 | −0.36px (−0.015em) |
| Corpo grande (subtítulos, parágrafo de hero) | sans | 400 | 16px | 1.5 | −0.32px (−0.02em) |
| Título de card | sans | 700 | 16px | 1.25 | −0.32px |
| Corpo / descrição | sans | 400 | 14px | 1.5 | −0.28px (−0.02em) |
| Botão | sans | 700 | 13–14px, MAIÚSCULAS | 1 | −0.02em |
| Link de navegação / tag | pixel | 400 | 10–13px, MAIÚSCULAS | 1–1.25 | −0.002em a −0.02em |
| Caption / metadado | pixel | 400 | 10px | 1.25 | −0.2px |

Tamanhos permitidos: **10, 13, 14, 16, 24, 40, 64px** (40 é usado só em títulos de seções divididas;
em mobile o display pode cair para 40px). Qualquer outro tamanho é desvio.

### 3.3 Regras de tipografia

- **T1.** Só dois pesos: 400 (corpo, descrições, pixel) e 700 (todo título e todo texto de botão). Nada de 300, 500, 600, 800.
- **T2.** Letter-spacing sempre negativo. Nunca `letter-spacing: 0.1em` em MAIÚSCULAS (o vício genérico mais comum).
- **T3.** Fonte pixel só em rótulos isolados. Nunca dentro de um parágrafo, nunca em título.
- **T4.** Títulos e prosa em caixa normal (sentence case); MAIÚSCULAS só em botões, nav e tags.
- **T5.** Parágrafos centralizados com `max-width: 640px`. Parágrafos livres ≤ ~70 caracteres por linha.
- **T6.** Títulos grandes: line-height entre 1.0 e 1.15. Corpo: 1.5.
- **T7.** Sem itálico decorativo, sem texto em gradiente, sem sublinhado colorido.

---

## 4. Tokens — Espaço, forma e layout

### 4.1 Espaçamento

- Unidade base **4px**. Escala: **8, 16, 20, 24, 32, 48, 64, 88, 96px** (+ 4 e 12 para microajustes internos; 11px só no padding vertical de botão, ver abaixo).
- Gap entre elementos: 16px. Gap entre cards de um grid: 16–20px.
- Padding de card: 24px (até 32px em cards de destaque).
- Gap entre seções: mínimo 48px; seções principais usam 88–96px de padding vertical.
- Densidade: confortável. Nem compacta como dashboard, nem espaçosa como portfólio.

### 4.2 Raios

| Elemento | Raio |
|----------|------|
| Botões, cards, inputs, tags retangulares, imagens, painéis | **2px** |
| Contêiner grande excepcional (render 3D, mídia de destaque) | 16px (uso raro) |
| Pills (tag-ação, controle compacto) | 1440px |

- **R1.** Nada entre 3px e 15px. `rounded-md`, `rounded-lg`, `rounded-xl`, `8px`, `12px` = proibido.
- **R2.** Pill é uma forma de **interação diferente** (tag, filtro, chip). Não use pill para o CTA principal.

### 4.3 Layout

- Conteúdo centralizado com `max-width: 1200px` e padding lateral de 24px; fundos sempre full-bleed.
- Grid de features: **4 colunas iguais** (desktop) → 2 (tablet, ≤ 1024px) → 1 (mobile, ≤ 640px).
- Seções divididas: 2 colunas (texto | visual), empilham no mobile com texto primeiro.
- Ritmo canônico da página: **hero escuro → features escuras → faixa de conteúdo dividido (clara ou escura) → faixa azul divisória → … → rodapé escuro**.
- Cabeçalho de seção: centralizado (título + subtítulo), 48px acima e abaixo.
- Alinhamento do hero: título à esquerda do centro, sobre a textura; não centralize o hero.

---

## 5. Imagem, ícone e textura

- **I1. Textura ASCII do hero (assinatura #1).** Caracteres (`.`, `:`, `+`, `*`, `#`, `0`, `1`…) cuja densidade forma um mapa-múndi ou uma topologia de rede, em `#0000ff` com **10–20% de opacidade**, em fonte mono, full-bleed atrás do título. Gere com `<pre aria-hidden="true">`, canvas ou SVG. Nunca em opacidade alta: é textura, não conteúdo.
- **I2.** Um pequeno marcador `#7fd579` (quadrado de 6–8px ou cursor de bloco piscando) sobre o mapa, como indicador de localização. É uma das poucas ocorrências de verde.
- **I3.** Visual secundário: estruturas geométricas computacionais (nuvem de pontos, bolhas pontilhadas, grades, nós conectados, cubos empilhados) em `#0000ff`/`#4141fc`. Detalhes quentes de ilustração em `#b8ad97`.
- **I4.** Ícones: linha fina (stroke 1–1.5px), `#ffffff` ou cor de acento, 24–32px, sem preenchimento, centralizados acima do título do card. Bibliotecas compatíveis: Lucide, Phosphor (thin/light), Tabler com stroke 1.25.
- **I5.** Proibido: fotografia, pessoas, banco de imagens, ilustração 3D fofa, emoji como ícone, ícones preenchidos/coloridos, blobs orgânicos, mockups de celular com sombra.
- **I6.** Se o projeto não tiver imagem, gere arte de dados em SVG/CSS (grade de pontos, ASCII, linhas de nós) em vez de usar placeholder genérico.

---

## 6. Componentes (especificação de referência)

> Use estes como base literal. Os exemplos HTML são reconstruções da linguagem, não código da marca.

### 6.1 Barra de navegação
- Full-width, fundo `#0d0d0d`, borda inferior 1px `rgba(255,255,255,.12)`.
- Padding `22px 24px`; conteúdo limitado a 1200px.
- Logo (nome do projeto) à esquerda: sans 700, 16px, `#ffffff`, tracking −0.02em.
- Até ~4–5 links à direita: **fonte pixel, 10–13px, MAIÚSCULAS, `#ffffff`, cada um com prefixo "•"** (assinatura #2). Gap 24–32px.
- Pode ter um CTA primário compacto no extremo direito.
- Mobile: links viram menu (botão "• MENU" em pixel) que abre painel `#161616` full-width; sem gaveta com sombra.

```html
<nav class="nav">
  <div class="nav__inner">
    <a class="nav__logo" href="/">nomedoprojeto</a>
    <ul class="nav__links">
      <li><a class="pixel-link" href="#build">Build</a></li>
      <li><a class="pixel-link" href="#about">Sobre</a></li>
    </ul>
  </div>
</nav>
```

### 6.2 Botão primário preenchido
- Fundo `#0000ff`, texto `#ffffff`, sans 700, 13–14px, MAIÚSCULAS, tracking −0.02em.
- Padding `11px 20px`, raio 2px, sem borda visível, sem sombra, sem gradiente.
- Hover: fundo `#4141fc`. Ativo: `#0000ff` com `transform: translateY(1px)` opcional. Foco: ver seção 7.
- **Um** botão primário por bloco visual.

### 6.3 Botão fantasma contornado
- Fundo transparente, borda 1px `#8b8bfe` (ou `#ffffff`), texto `#ffffff`, mesma tipografia e padding do primário.
- Pode ter seta inicial "→".
- Hover: borda `#ffffff` e fundo `rgba(255,255,255,.06)` *ou* fundo `#161616` (subir um degrau). Escolha uma e mantenha no site inteiro.
- Par padrão de CTA: primário + fantasma lado a lado, gap 16px.

### 6.4 Botão cromático contornado (raro)
- Transparente, borda 1px `#7fd579` ou `#d896ff`, texto na mesma cor. Mesmo padding e raio.
- Máximo 1–2 por página. Só para ações de protocolo especiais (ex.: "Conectar carteira", "Ver ao vivo").

### 6.5 Botão neutro preenchido
- Fundo `#3b3b3b`, texto `#ffffff`. Para ações secundárias em contexto denso (toolbar, filtros). Nunca substitui o primário azul.

### 6.6 Botão pill
- Raio 1440px, cores de qualquer variante acima. Para tags clicáveis, filtros, chips compactos. Padding `6px 14px`, 13px.

### 6.7 Card de feature
- Fundo `#161616`, borda 1px `rgba(255,255,255,.12)`, raio 2px, padding 24–32px, sem sombra.
- Ícone de linha fina (24–32px) centralizado no topo → título sans 700 16–24px `#ffffff` → descrição sans 400 14px `#eaeaea`.
- Espaço ícone→título 20–24px; título→descrição 8px.
- Hover (se clicável): fundo `#252525` e/ou borda `rgba(255,255,255,.20)`. Nada de `scale` ou elevação.
- Em grid de 4 colunas, gap 16–20px; títulos curtos de uma palavra funcionam melhor (Conectar, Mover, Controlar, Construir).

### 6.8 Hero
- Full-viewport (`min-height: 100svh` ou ≥ 640px), fundo `#0d0d0d`, textura ASCII full-bleed (I1) + marcador verde (I2).
- Bloco de texto alinhado à esquerda do centro, `max-width` ~640px:
  rótulo opcional em pixel com "•" → H1 64px/700/`#fff`/−1.28px → parágrafo 16px `#eaeaea` → par de CTA (primário + fantasma), 32px abaixo do parágrafo.
- Sem imagem de produto, sem vídeo de fundo, sem gradiente radial.

### 6.9 Cabeçalho de seção
- Centralizado. Título 24–64px sans 700 `#ffffff`; subtítulo 16px `#eaeaea`, `max-width: 640px`, 16px abaixo do título. 48px de espaço acima e abaixo do bloco.
- Pode ter um rótulo em pixel com "•" acima do título.

### 6.10 Link pixel (navegação/metadado)
- Fonte pixel, 10–13px, MAIÚSCULAS, `#ffffff`, prefixo "•" na mesma cor (via `::before`), tracking apertado.
- Hover: texto e ponto `#8b8bfe`, ou ponto passa para `#0000ff`. Ativo/atual: ponto `#0000ff`.

### 6.11 Seção de conteúdo dividido
- Faixa clara (`#ffffff` de fundo, texto `#0d0d0d`, bordas `#333333`) **ou** escura.
- Esquerda: título 24–40px em `#0000ff` (faixa clara) ou `#ffffff` (escura), corpo 14–16px, botão contornado.
- Direita: visual full-bleed (render geométrico, arte de dados).
- Na faixa clara, o botão fantasma usa borda `#333333` e texto `#0d0d0d`; o primário continua `#0000ff`.

### 6.12 Faixa divisória
- Full-bleed, fundo `#0000ff` (ou `#4141fc`), altura 80–120px, texto à esquerda `#ffffff` 14–16px (pode ser pixel em MAIÚSCULAS se for um rótulo/ticker).
- Pausa visual entre seções principais. No máximo uma a cada 2–3 seções.

### 6.13 Rodapé (derivado)
- Fundo `#0d0d0d`, borda superior hairline, colunas de links em pixel com "•", copyright em caption 10px `#eaeaea` a 60% de opacidade. Sem ícones sociais coloridos (ícones de linha brancos).

---

## 7. Estados, interação e acessibilidade (regras implícitas)

- **Foco:** `outline: 1px solid #8b8bfe; outline-offset: 2px;` em todo elemento interativo (`:focus-visible`). Nunca remover outline sem substituto.
- **Hover:** sempre por mudança de cor ou degrau de superfície. Proibido: `scale`, sombra, brilho, deslocamento > 1px.
- **Transição:** 120–200ms, `ease-out`, só em `color`, `background-color`, `border-color`, `opacity`.
- **Movimento:** o único movimento "vivo" permitido é sutil e de dado (cursor piscando, caracteres ASCII mudando lentamente, scroll suave). Respeite `prefers-reduced-motion: reduce` desligando-o.
- **Desabilitado:** opacidade 40%, `cursor: not-allowed`, sem mudança de cor.
- **Inputs (derivado):** fundo `#161616`, borda 1px `rgba(255,255,255,.12)`, raio 2px, padding `11px 12px`, texto `#ffffff` 14px, placeholder `#eaeaea` a 50%; foco = borda `#4141fc`. Label em pixel 10–13px MAIÚSCULAS com "•".
- **Contraste:** `#0000ff` sobre `#0d0d0d` tem contraste baixo para texto pequeno; use `#0000ff` como fundo (texto branco em cima, contraste ~8.6:1) ou em títulos ≥ 24px. Para link em texto corrido no escuro, use `#8b8bfe`.
- **Semântica:** textura ASCII com `aria-hidden="true"`; ícones decorativos com `aria-hidden`; "•" via CSS, não no texto (leitor de tela não lê o ponto).
- **Toque:** alvos ≥ 40px de altura em mobile (o botão padrão tem ~38px; em mobile aumente o padding vertical para 13px).

---

## 8. Como criar o que não está especificado

O `design.md` não cobre tudo (tabelas, modais, formulários, toasts, abas, preços…). Para qualquer
elemento novo, aplique este algoritmo **antes** de criar:

1. **Qual componente existente é o parente mais próximo?** Herde dele raio, padding, tipografia.
2. **Em que degrau da pilha ele vive?** Fundo = pai + 1 degrau. Separação = hairline 12%.
3. **É prosa ou metadado?** Prosa → sans. Rótulo/código/número técnico → pixel.
4. **Precisa de cor?** Só se for ação ou sinal. Ação → família azul. Status especial → borda 1px verde/orquídea.
5. **Passa nos "Não fazer" (seção 9)?** Se qualquer item falhar, refaça.

Exemplos derivados:
- **Modal:** painel `#161616`, borda hairline, raio 2px, overlay `rgba(13,13,13,.8)` sem blur, título 24px, botões no rodapé à direita.
- **Tabela:** cabeçalho em pixel 10–13px MAIÚSCULAS sobre `#161616`; linhas separadas por hairline; hover de linha `#252525`; números em pixel.
- **Abas:** links pixel com "•"; aba ativa com ponto `#0000ff` e borda inferior 1px `#0000ff`.
- **Badge/tag:** pixel 10px MAIÚSCULAS, borda 1px hairline, raio 2px (ou pill se clicável).
- **Toast:** `#252525`, borda-esquerda 2px `#0000ff` (ou `#7fd579` para sucesso, contando na cota de verde).
- **Cards de preço:** cards de feature; o plano destacado ganha borda 1px `#0000ff`, não fundo azul.
- **Bloco de código:** `#161616`, fonte mono 13px, raio 2px, sem syntax highlighting arco-íris (use branco, `#eaeaea`, `#8b8bfe`, `#b8ad97`).

---

## 9. Faça / Não faça

### Faça
- Use `#0000ff` como única cor de preenchimento de CTA.
- Raio de 2px em todo botão e card retangular; 1440px só para pills.
- Fundo `#0d0d0d`; superfícies em degraus `#161616 → #252525 → #3b3b3b`; nunca sombra.
- Peso 700 em todo título e texto de botão; 400 no corpo.
- Fonte pixel com "•" para nav, tags e metadados.
- Tracking −0.02em em 64px e 13–16px, −0.015em em 24px.
- Segunda cor apenas como borda de 1px ou traço de ícone.
- Textura ASCII no hero a 10–20% de opacidade.

### Não faça (os vícios genéricos que esta skill existe para impedir)
- ❌ Sombras, glow, glassmorphism, `backdrop-blur` decorativo.
- ❌ Gradientes (fundo, botão, texto, borda).
- ❌ Azuis fora da família (`#3b82f6`, `blue-500`, `indigo-600`, `#007bff`) ou roxo/violeta "de startup".
- ❌ Raio 4–12px, `rounded-lg`, `rounded-xl`, cards arredondados.
- ❌ Verde ou orquídea como fundo ou em áreas grandes.
- ❌ `#ffffff` em parágrafos.
- ❌ Fundo `#000000` puro, `#111827`, `#1e1e1e`, cinzas azulados (slate/zinc/gray do Tailwind).
- ❌ Misturar pixel e sans no mesmo bloco de texto.
- ❌ MAIÚSCULAS com tracking positivo.
- ❌ Fotografia, ilustração genérica, emoji como ícone, ícones preenchidos.
- ❌ Hero centralizado com gradiente radial, "badge" pill brilhante acima do título, mockup com sombra.
- ❌ Hover com `scale()` ou sombra que "levanta" o card.
- ❌ Pesos 500/600, fontes extras (Poppins, Montserrat, serifas).
- ❌ Dois CTAs azuis preenchidos lado a lado.
- ❌ Seções sem respiro (< 48px) ou grids com gaps diferentes entre si.

---

## 10. Checklist de validação (rodar antes de entregar)

Marque cada item. Qualquer "não" exige correção antes da entrega. Ao final, informe ao usuário o
resultado (ex.: "Checklist: 41/41") e liste qualquer exceção consciente com justificativa.

### Cor
- [ ] Fundo da página é exatamente `#0d0d0d`.
- [ ] Todo valor de cor vem de um token; `grep` por `#` no CSS não encontra hex fora da paleta.
- [ ] O único preenchimento de CTA é `#0000ff` (hover `#4141fc`).
- [ ] Não existe azul fora de `#0000ff / #4141fc / #8b8bfe`.
- [ ] Verde + orquídea aparecem menos de 10 vezes no total, e nunca como fundo.
- [ ] Parágrafos usam `#eaeaea`; `#ffffff` só em títulos e botões.
- [ ] Hairlines usam branco a 10–20% de opacidade (ou `#333333` só na faixa clara).
- [ ] Zero gradientes.

### Elevação e forma
- [ ] Zero `box-shadow` / `drop-shadow` (exceto se usado como anel de foco).
- [ ] Cada superfície está exatamente um degrau acima do pai.
- [ ] Todo botão, card, input e imagem retangular tem raio 2px.
- [ ] Raio 1440px apenas em pills; 16px só em mídia de destaque excepcional; nenhum outro raio.

### Tipografia
- [ ] Apenas duas famílias: sans (Inter/Cofo Sans) e pixel (JetBrains Mono/Cofo Sans Pixel).
- [ ] Apenas pesos 400 e 700.
- [ ] Todos os tamanhos pertencem a {10, 13, 14, 16, 24, 40, 64}px.
- [ ] Todo letter-spacing é negativo (−0.02em padrão; −0.015em em 24px).
- [ ] H1/display: 64px, 700, line-height 1.1, −1.28px.
- [ ] Fonte pixel só em rótulos isolados (nav, tags, metadados), sempre MAIÚSCULAS.
- [ ] Todo link de navegação tem prefixo "•" gerado por CSS.
- [ ] Textos de botão em MAIÚSCULAS, 700, 13–14px.

### Espaço e layout
- [ ] Todo espaçamento é múltiplo de 4px e pertence à escala.
- [ ] Conteúdo limitado a 1200px com fundo full-bleed.
- [ ] Gap entre seções ≥ 48px.
- [ ] Padding de card 24–32px; gap de grid 16–20px e consistente.
- [ ] Grid de features 4 → 2 → 1 colunas nos breakpoints.
- [ ] Subtítulos centralizados limitados a 640px.

### Componentes
- [ ] Nav: `#0d0d0d`, hairline inferior, padding 22px 24px, logo 16px/700 à esquerda, links pixel à direita.
- [ ] Botões: padding 11px 20px, sem sombra; um só primário por bloco.
- [ ] Hero: textura ASCII azul a 10–20%, `aria-hidden`, marcador verde, título à esquerda, par de CTA.
- [ ] Cards de feature: `#161616`, hairline, ícone de linha fina centralizado, título branco, descrição `#eaeaea`.
- [ ] Ritmo de seções inclui pelo menos uma faixa divisória azul ou uma seção dividida.

### Imagem
- [ ] Nenhuma foto, emoji-ícone ou ilustração orgânica.
- [ ] Ícones em linha fina (stroke ≤ 1.5px), sem preenchimento.
- [ ] Visuais são arte de dados/geometria computacional.

### Interação e acessibilidade
- [ ] `:focus-visible` com outline `#8b8bfe` em todo interativo.
- [ ] Hovers só mudam cor/degrau; nada de `scale` ou sombra.
- [ ] Transições 120–200ms em propriedades de cor.
- [ ] `prefers-reduced-motion` desliga animações da textura/cursor.
- [ ] Texto azul `#0000ff` sobre escuro só em ≥ 24px; links no corpo em `#8b8bfe`.
- [ ] Layout funciona em 360px, 768px, 1024px e 1440px sem quebra.

### Identidade
- [ ] Nome, logo e textos são do projeto atual, não da marca de referência.

---

## 11. Conflitos no `design.md` e como foram resolvidos

O documento de origem tem contradições internas. Decisões vinculantes:

| Conflito | Resolução | Motivo |
|----------|-----------|--------|
| "Agent Prompt Guide" diz que a ação primária é `#3b3b3b` com raio 9999px. O resto do documento diz `#0000ff` como único CTA preenchido e raio 2px. | **CTA primário = `#0000ff`, raio 2px.** `#3b3b3b` vira botão neutro secundário (6.5). | Regra repetida em "Do's", "Componentes", "Assinaturas" e "Hierarquia de cor"; o guia de prompt é o ponto fora da curva. |
| Borda da nav: `#ffffff` 1px sólido vs. `#ffffff` a 10%. | **Hairline 12%** (faixa 10–20%). | A seção de Elevação define hairlines como branco a 10–20%. |
| Fallback CSS da fonte pixel termina em sans-serif, mas a substituta indicada é JetBrains Mono. | **`'Cofo Sans Pixel', 'JetBrains Mono', ui-monospace, monospace`.** | Preserva o ritmo "metadado de máquina". |
| Line-height da fonte: "1.00–1.25" vs. escala com corpo 1.5. | Títulos 1.0–1.15; títulos de card 1.25; corpo 1.5. | A escala tipográfica é mais específica. |
| Título de seção dividida "24–40px" e 40px fora da lista de tamanhos. | 40px permitido só nesse uso e como display mobile. | Explícito no componente. |
| Pilha de superfícies: o card às vezes usa `#333333` de borda em fundo escuro. | Em fundo escuro, hairline branca translúcida; `#333333` só em faixa clara. | A paleta define `#333333` como "visível só contra a faixa branca". |

---

## 12. Bloco de tokens pronto para colar

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=JetBrains+Mono:wght@400&display=swap');

:root {
  /* Cor — marca */
  --color-electric-indigo: #0000ff;
  --color-cobalt-pulse:    #4141fc;
  --color-periwinkle-veil: #8b8bfe;
  /* Cor — pontuação (uso raro, nunca fundo) */
  --color-lime-beacon:     #7fd579;
  --color-orchid-whisper:  #d896ff;
  /* Superfícies */
  --surface-1: #0d0d0d;
  --surface-2: #161616;
  --surface-3: #252525;
  --surface-4: #3b3b3b;
  /* Texto */
  --text-strong: #ffffff;
  --text-body:   #eaeaea;
  /* Bordas */
  --hairline:        rgba(255, 255, 255, 0.12);
  --hairline-strong: rgba(255, 255, 255, 0.20);
  --border-light-band: #333333;
  /* Ilustração */
  --color-warm-filament: #b8ad97;

  /* Fontes */
  --font-sans:  'Cofo Sans', 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --font-pixel: 'Cofo Sans Pixel', 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;

  /* Escala tipográfica */
  --text-caption: 10px;    --leading-caption: 1.25;   --tracking-caption: -0.2px;
  --text-label: 13px;
  --text-sm: 14px;         --leading-sm: 1.5;         --tracking-sm: -0.28px;
  --text-body-lg: 16px;    --leading-body-lg: 1.5;    --tracking-body-lg: -0.32px;
  --text-subheading: 24px; --leading-subheading: 1.15; --tracking-subheading: -0.36px;
  --text-title: 40px;      --leading-title: 1.1;      --tracking-title: -0.8px;
  --text-display: 64px;    --leading-display: 1.1;    --tracking-display: -1.28px;
  --weight-regular: 400;
  --weight-bold: 700;

  /* Espaço (base 4px) */
  --space-4: 4px;  --space-8: 8px;  --space-12: 12px; --space-16: 16px;
  --space-20: 20px; --space-24: 24px; --space-32: 32px; --space-48: 48px;
  --space-64: 64px; --space-88: 88px; --space-96: 96px;

  /* Layout */
  --page-max-width: 1200px;
  --section-gap: 48px;
  --card-padding: 24px;
  --element-gap: 16px;

  /* Raios */
  --radius: 2px;
  --radius-large: 16px;
  --radius-pill: 1440px;

  /* Movimento */
  --ease: cubic-bezier(0.2, 0, 0, 1);
  --dur: 160ms;
}

*, *::before, *::after { box-sizing: border-box; }

html { background: var(--surface-1); color-scheme: dark; }
body {
  margin: 0;
  background: var(--surface-1);
  color: var(--text-body);
  font: var(--weight-regular) var(--text-body-lg)/var(--leading-body-lg) var(--font-sans);
  letter-spacing: var(--tracking-body-lg);
  -webkit-font-smoothing: antialiased;
}
h1, h2, h3, h4 { color: var(--text-strong); font-weight: var(--weight-bold); margin: 0; }
h1 { font-size: var(--text-display); line-height: var(--leading-display); letter-spacing: var(--tracking-display); }
h2 { font-size: var(--text-title); line-height: var(--leading-title); letter-spacing: var(--tracking-title); }
h3 { font-size: var(--text-subheading); line-height: var(--leading-subheading); letter-spacing: var(--tracking-subheading); }
p  { margin: 0; color: var(--text-body); }
::selection { background: var(--color-electric-indigo); color: var(--text-strong); }
:focus-visible { outline: 1px solid var(--color-periwinkle-veil); outline-offset: 2px; }

.container { max-width: var(--page-max-width); margin-inline: auto; padding-inline: var(--space-24); }
.section   { padding-block: var(--space-96); }

/* Rótulo pixel com ponto */
.pixel-link, .label {
  font: var(--weight-regular) var(--text-label)/1.25 var(--font-pixel);
  text-transform: uppercase; letter-spacing: -0.02em;
  color: var(--text-strong); text-decoration: none;
  transition: color var(--dur) var(--ease);
}
.pixel-link::before, .label::before { content: "•"; margin-right: 6px; }
.pixel-link:hover { color: var(--color-periwinkle-veil); }
.pixel-link[aria-current="page"]::before { color: var(--color-electric-indigo); }

/* Nav */
.nav { background: var(--surface-1); border-bottom: 1px solid var(--hairline); }
.nav__inner { max-width: var(--page-max-width); margin-inline: auto; padding: 22px var(--space-24);
  display: flex; align-items: center; justify-content: space-between; }
.nav__logo { font: var(--weight-bold) 16px/1 var(--font-sans); letter-spacing: -0.02em; color: var(--text-strong); text-decoration: none; }
.nav__links { display: flex; gap: var(--space-32); list-style: none; margin: 0; padding: 0; }

/* Botões */
.btn {
  display: inline-flex; align-items: center; gap: var(--space-8);
  padding: 11px 20px; border-radius: var(--radius); border: 1px solid transparent;
  font: var(--weight-bold) var(--text-label)/1 var(--font-sans);
  text-transform: uppercase; letter-spacing: -0.02em; text-decoration: none; cursor: pointer;
  transition: background-color var(--dur) var(--ease), border-color var(--dur) var(--ease), color var(--dur) var(--ease);
}
.btn--primary { background: var(--color-electric-indigo); color: var(--text-strong); }
.btn--primary:hover { background: var(--color-cobalt-pulse); }
.btn--ghost { background: transparent; color: var(--text-strong); border-color: var(--color-periwinkle-veil); }
.btn--ghost:hover { border-color: var(--text-strong); background: var(--surface-2); }
.btn--neutral { background: var(--surface-4); color: var(--text-strong); }
.btn--lime   { background: transparent; color: var(--color-lime-beacon);   border-color: var(--color-lime-beacon); }
.btn--orchid { background: transparent; color: var(--color-orchid-whisper); border-color: var(--color-orchid-whisper); }
.btn--pill { border-radius: var(--radius-pill); padding: 6px 14px; }
.btn:disabled { opacity: .4; cursor: not-allowed; }

/* Cards */
.grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-16); }
.card {
  background: var(--surface-2); border: 1px solid var(--hairline); border-radius: var(--radius);
  padding: var(--card-padding); text-align: center;
  transition: background-color var(--dur) var(--ease), border-color var(--dur) var(--ease);
}
.card:hover { background: var(--surface-3); border-color: var(--hairline-strong); }
.card__icon { width: 32px; height: 32px; margin: 0 auto var(--space-24); color: var(--text-strong); }
.card__title { font-size: 16px; line-height: 1.25; letter-spacing: -0.32px; margin-bottom: var(--space-8); }
.card__text { font-size: var(--text-sm); line-height: var(--leading-sm); letter-spacing: var(--tracking-sm); }

/* Cabeçalho de seção */
.section-head { text-align: center; margin-block: var(--space-48); }
.section-head p { max-width: 640px; margin: var(--space-16) auto 0; }

/* Hero */
.hero { position: relative; min-height: 100svh; display: flex; align-items: center; overflow: hidden; background: var(--surface-1); }
.hero__ascii { position: absolute; inset: 0; margin: 0; color: var(--color-electric-indigo); opacity: .16;
  font: 12px/1 var(--font-pixel); white-space: pre; pointer-events: none; user-select: none; }
.hero__content { position: relative; max-width: 640px; }
.hero__content p { margin-top: var(--space-24); }
.hero__ctas { display: flex; gap: var(--space-16); margin-top: var(--space-32); flex-wrap: wrap; }
.beacon { position: absolute; width: 8px; height: 8px; background: var(--color-lime-beacon); animation: blink 1.2s steps(2) infinite; }
@keyframes blink { 50% { opacity: 0; } }

/* Faixa divisória */
.band { background: var(--color-electric-indigo); color: var(--text-strong); min-height: 96px; display: flex; align-items: center; }

/* Faixa clara */
.light-band { background: #ffffff; color: var(--surface-1); }
.light-band h2 { color: var(--color-electric-indigo); }
.light-band p { color: var(--surface-1); }
.light-band .btn--ghost { color: var(--surface-1); border-color: var(--border-light-band); }

@media (max-width: 1024px) { .grid-4 { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 640px) {
  .grid-4 { grid-template-columns: 1fr; }
  h1 { font-size: var(--text-title); letter-spacing: var(--tracking-title); }
  .btn { padding-block: 13px; }
  .section { padding-block: var(--space-64); }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
```

### Tailwind v4 (se o projeto usar Tailwind)

```css
@import "tailwindcss";
@theme {
  --color-*: initial;               /* remove a paleta padrão: impede blue-500, slate-900 etc. */
  --color-brand: #0000ff;
  --color-brand-2: #4141fc;
  --color-brand-3: #8b8bfe;
  --color-lime: #7fd579;
  --color-orchid: #d896ff;
  --color-s1: #0d0d0d;
  --color-s2: #161616;
  --color-s3: #252525;
  --color-s4: #3b3b3b;
  --color-white: #ffffff;
  --color-mist: #eaeaea;
  --color-charcoal: #333333;
  --color-filament: #b8ad97;
  --color-transparent: transparent;

  --font-sans: 'Cofo Sans', 'Inter', ui-sans-serif, system-ui, sans-serif;
  --font-pixel: 'Cofo Sans Pixel', 'JetBrains Mono', ui-monospace, monospace;

  --radius-*: initial;              /* remove rounded-md/lg/xl */
  --radius-sm: 2px;
  --radius-2xl: 16px;
  --radius-full: 1440px;

  --shadow-*: initial;              /* remove sombras */
}
```
Com Tailwind: use `rounded-sm` (2px) por padrão, nunca `shadow-*`, e hairline como `border-white/12`.

---

## 13. Gerador mínimo de textura ASCII

Use quando o projeto não tiver um mapa ASCII pronto. Gera um campo de caracteres cuja densidade
segue uma máscara (aqui, ruído suave; troque a função `density` por uma máscara de mapa-múndi
ou de rede quando houver dados).

```html
<pre class="hero__ascii" id="ascii" aria-hidden="true"></pre>
<script>
  (() => {
    const el = document.getElementById('ascii');
    const ramp = ' .:-=+*#%@';
    const density = (x, y) =>
      (Math.sin(x * 0.09) + Math.cos(y * 0.18) + Math.sin((x + y) * 0.05)) / 3 * 0.5 + 0.5;
    const draw = () => {
      const cols = Math.ceil(innerWidth / 7.2), rows = Math.ceil(el.parentElement.offsetHeight / 12);
      let out = '';
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const d = density(x, y);
          out += d < 0.45 ? ' ' : ramp[Math.min(ramp.length - 1, Math.floor(d * ramp.length))];
        }
        out += '\n';
      }
      el.textContent = out;
    };
    draw(); addEventListener('resize', draw);
  })();
</script>
```

---

## 14. Formato de resposta ao entregar um site

1. Código seguindo esta skill.
2. Uma linha: "Sistema aplicado: Design Protocolo Noturno."
3. Resultado da checklist (ex.: "Checklist 41/41") e, se houver, exceções conscientes com o motivo.
4. Nunca justifique uma escolha visual com "fica moderno/bonito": justifique pelo princípio (P1–P9) ou pela regra (C*, T*, R*, E*, I*).
