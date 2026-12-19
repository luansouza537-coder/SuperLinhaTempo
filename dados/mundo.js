// Acontecimentos da aba MUNDO.
// Formato de cada item: veja o README.md.
window.DADOS = window.DADOS || {};

(function () {
  const M = window.material;
  const L = window.LEITURAS;
  const R = window.livroRS;

  window.DADOS.mundo = [
    {
      ano: 1540,
      local: "Roma",
      titulo: "Fundação da Companhia de Jesus",
      autor: "Inácio de Loyola",
      obra: "Ratio Studiorum (o resumo das práticas e conteúdos dos jesuítas, codificados num único documento)",
      descricao: "Ordem religiosa católica fundada por Inácio de Loyola. Os jesuítas organizaram suas práticas de ensino em um só documento, o Ratio Studiorum, que trocou o castigo físico pela vigilância, com organização cuidadosa do espaço e do tempo. A escola que nasce daí disciplina o tempo, os espaços e os movimentos: cada saber tem seu tempo, e cada corpo, sua posição.",
      importancia: "Foram os jesuítas que levaram a escola ao Brasil a partir de 1549. Para autores que seguem Foucault, a escola foi a instituição que melhor uniu saber, poder e disciplina.",
      nota: "O livro dá 1534 como data de fundação. Em 1534 Inácio e seus companheiros fizeram os votos de Montmartre; a ordem foi aprovada pelo papa em 1540, que é a data de fundação mais usada.",
      tags: ["Jesuítas", "Disciplina escolar"],
      referencias: [R(7, "141"), L.ratio]
    },
    {
      ano: 1950,
      periodo: "anos 1950 e 1960",
      local: "Estados Unidos",
      titulo: "Teoria do Capital Humano",
      autor: "Theodore W. Schultz, economista da Escola de Chicago",
      descricao: "A teoria defende o investimento em si mesmo e a qualificação pela educação, em nome da produtividade econômica: a educação vira um valor econômico. O capital humano é o conjunto de \"capacidades, destrezas e talentos\" que, com o avanço do capitalismo, deve virar valor de troca. Nos anos 1970 o neoliberalismo ganha força.",
      importancia: "Está na raiz do discurso do \"empresário de si\", que chega também à escola e à forma de ver o aluno.",
      nota: "Na p. 149 o livro diz que a teoria é \"da década de 1950\" e, logo depois, que a expressão \"surgiu nos anos 1960\" com Schultz. As duas coisas cabem: as ideias circulavam nos anos 1950 e Schultz as popularizou em 1960-1961.",
      tags: ["Trabalho e educação", "Economia da educação"],
      referencias: [R(7, "149–150")]
    },
    {
      ano: 1995,
      titulo: "Dominique Julia e a \"cultura escolar\"",
      autor: "Dominique Julia, historiador",
      obra: "La culture scolaire comme objet historique (Paedagogica Historica, 1995)",
      descricao: "O artigo de Julia, traduzido no Brasil por Gizele de Souza, firma o conceito de cultura escolar: \"um conjunto de normas que definem conhecimentos a ensinar e condutas a inculcar, e um conjunto de práticas que permitem a transmissão desses conhecimentos e a incorporação desses comportamentos\", com finalidades que mudam conforme a época. A expressão entra na história da educação na segunda metade dos anos 1990, sobretudo com historiadores europeus.",
      importancia: "É o conceito que orienta boa parte das pesquisas sobre escolas no RS e no Brasil, inclusive as do livro sobre o RS.",
      tags: ["Historiografia", "Cultura escolar"],
      referencias: [R("pref", "14–15")]
    },
    {
      ano: 476,
      periodo: "séculos V a XV",
      titulo: "Idade Média: o mundo teocêntrico",
      autor: "Igreja Católica",
      descricao: "Na Idade Média, a Igreja Católica tinha forte influência na política (participava das decisões), na economia (recebia parte dos impostos) e na vida social (ditava as regras de conduta moral). A forma de interpretar o mundo era teocêntrica: Deus estava no centro de todas as explicações e de todo conhecimento disponível e permitido.",
      importancia: "Era a Igreja que determinava o que podia ou não ser conhecido. Predominava o conhecimento religioso, dogmático, que não admite questionamento.",
      nota: "O material situa a Idade Média entre os séculos V e XV. O ano 476 (queda do Império Romano do Ocidente) é o marco usual de início.",
      tags: ["Idade Média", "Conhecimento religioso"],
      referencias: [M("pc", "22"), M("pc", "78"), L.giddens]
    },
    {
      ano: 1300,
      periodo: "séculos XIV a XVI",
      titulo: "Renascimento",
      descricao: "Movimento cultural que valorizou a razão, a educação e a busca do conhecimento. É um dos fatores da queda do feudalismo, ao lado do crescimento comercial e urbano, do trabalho assalariado e da ascensão da burguesia.",
      importancia: "Marca o começo da passagem de um mundo explicado pela fé para um mundo explicado pela razão, com a educação valorizada.",
      nota: "O material dá o período (séculos XIV a XVI), não um ano. O ano 1300 aqui é só para posicionar o início do período na linha.",
      tags: ["Idade Moderna", "Razão"],
      referencias: [M("pc", "20")]
    },
    {
      ano: 1517,
      titulo: "Reforma Protestante",
      descricao: "A Reforma contesta os valores da Igreja Católica, que perde poder. É um dos fatores que levaram à queda do feudalismo e à transição para a Idade Moderna.",
      importancia: "Com a Igreja enfraquecida, abre-se espaço para outras formas de conhecer além do conhecimento religioso.",
      nota: "O material não dá o ano. A Reforma costuma ser datada de 1517, quando Martinho Lutero publicou suas 95 teses.",
      tags: ["Idade Moderna", "Conhecimento religioso"],
      referencias: [M("pc", "20")]
    },
    {
      ano: 1700,
      periodo: "século XVIII, o Século das Luzes",
      titulo: "Iluminismo",
      descricao: "O pensamento iluminista valorizou a razão, o questionamento, a investigação e a experiência como formas de obter conhecimento. Houve um deslocamento do teocentrismo para o antropocentrismo: o ser humano passa ao centro das explicações. Os privilégios da nobreza e do clero foram questionados e defendeu-se a liberdade política e econômica e a igualdade de todos perante a lei.",
      importancia: "É a base da racionalização do conhecimento e do pensamento científico moderno. Seus ideais influenciaram de forma decisiva a Revolução Francesa.",
      nota: "No texto, o Iluminismo é o século XVIII (Século das Luzes). Na linha do tempo da p. 78, aparece como séculos XVII e XVIII e depois de 1789, mas ele vem antes da Revolução Francesa e a inspira.",
      tags: ["Idade Moderna", "Razão"],
      referencias: [M("pc", "22–23"), M("pc", "78"), L.gallo]
    },
    {
      ano: 1760,
      periodo: "1760–1840",
      local: "Inglaterra",
      titulo: "Revolução Industrial",
      descricao: "Começa na Inglaterra. A produção, antes agrária e artesanal, passa para a manufatura e a maquinaria; surgem as grandes indústrias e o trabalho em massa, e o relógio passa a ditar o ritmo do trabalho. Antes da máquina a vapor, a energia vinha de pessoas, animais, vento e água.",
      importancia: "Muda o modo de produção da sociedade. Dessas mudanças nasce o cientificismo, para o qual a ciência é o único conhecimento possível, e dele o Positivismo de Comte.",
      tags: ["Trabalho e educação", "Idade Moderna"],
      referencias: [M("pc", "21"), M("pc", "41"), L.giddens]
    },
    {
      ano: 1789,
      periodo: "14 de julho de 1789",
      local: "França",
      titulo: "Revolução Francesa e queda da Bastilha",
      descricao: "A tomada da Bastilha, fortaleza símbolo da monarquia e do autoritarismo, marca o início da Revolução Francesa. A população insatisfeita, impulsionada pela burguesia que tinha poder econômico mas não político, fez a revolução, com forte influência dos ideais iluministas.",
      importancia: "Propôs a universalização dos direitos e das liberdades individuais e o fim da monarquia absolutista, mudando as relações políticas e sociais.",
      tags: ["Idade Moderna", "Direitos"],
      referencias: [M("pc", "22"), L.fuini]
    },
    {
      ano: 1800,
      periodo: "século XIX",
      titulo: "Nascem as ciências humanas",
      descricao: "Com a modernidade, o mundo passa a ser explicado pela razão e pela ciência, sem mitos e superstições: é o desencantamento do mundo. As ciências humanas surgem no século XIX para explicar a nova ordem social. Primeiro usaram os métodos das ciências naturais (Positivismo e Funcionalismo); depois criaram métodos próprios, com observações qualitativas e análises mais subjetivas.",
      importancia: "Áreas como sociologia, psicologia, história e a própria pedagogia passam a produzir conhecimento sistematizado e confiável sobre a experiência humana.",
      nota: "O material dá o século, não um ano. O ano 1800 aqui é só para posicionar o início do período na linha.",
      tags: ["Ciências humanas", "Método científico"],
      referencias: [M("pc", "28–29"), M("pc", "40"), M("pc", "72–73"), L.aranha]
    },
    {
      ano: 1887,
      local: "Bordeaux, França",
      titulo: "A Sociologia entra na universidade",
      autor: "Émile Durkheim",
      descricao: "Comte deu os primeiros passos, mas foi Durkheim quem levou a Sociologia ao patamar de disciplina científica reconhecida, com um posto na Universidade de Bordeaux em 1887.",
      importancia: "As ciências humanas ganham lugar na universidade, ao lado das ciências naturais.",
      nota: "O material fala em \"cadeira\". Em 1887 Durkheim assumiu em Bordeaux um curso de ciência social e pedagogia; a cátedra veio alguns anos depois.",
      tags: ["Ciências humanas", "Sociologia"],
      referencias: [M("pc", "43–44"), L.moises]
    },
    {
      ano: 1900,
      periodo: "início do século XX",
      titulo: "Estruturalismo",
      autor: "Claude Lévi-Strauss (principal representante)",
      descricao: "Abordagem teórica e metodológica que surge nas ciências humanas, sobretudo na linguística e na antropologia. Analisa características culturais e sociais dos povos destacando as estruturas que as moldam, e vê o indivíduo como produtor de cultura, ritos e manifestações.",
      importancia: "Mostra que não existe uma teoria melhor que a outra: cada uma é uma lente, mais adequada a um tipo de pergunta.",
      nota: "O material dá o período, não um ano. O ano 1900 aqui é só para posicionar o início do período na linha.",
      tags: ["Ciências humanas", "Estruturalismo"],
      referencias: [M("pc", "62"), L.marconi]
    },
    {
      ano: 1870,
      periodo: "Segunda Revolução Industrial",
      titulo: "Segunda Revolução Industrial",
      descricao: "Com a Segunda Revolução Industrial cresce a necessidade de escolarizar a força de trabalho: passa a ser importante saber mais do que ler, escrever e contar. A grande indústria cria novas exigências e a expansão do ensino.",
      importancia: "Liga a história da escola às mudanças no mundo do trabalho.",
      nota: "O material não dá o ano; a Segunda Revolução Industrial costuma ser situada a partir de cerca de 1870.",
      tags: ["Trabalho e educação"],
      referencias: [M(1, "22")]
    },
    {
      ano: 2015,
      titulo: "Agenda 2030 da ONU",
      autor: "Organização das Nações Unidas",
      obra: "Agenda 2030; Objetivo de Desenvolvimento Sustentável 4 (ODS 4)",
      descricao: "O quarto objetivo da Agenda 2030 traz metas para melhorar a infraestrutura escolar: escolas com ambientes adequados e acessíveis, e recursos que incluam a diversidade e atendam todos os estudantes.",
      importancia: "A infraestrutura passa a ser vista como condição básica de qualidade e equidade, como também prevê o PNE.",
      nota: "O material não dá o ano; a Agenda 2030 foi adotada pela ONU em 2015.",
      tags: ["Infraestrutura escolar", "Direito à educação"],
      referencias: [M(3, "43")]
    }
  ];
})();
