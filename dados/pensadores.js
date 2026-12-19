// Pensadores da aba PENSADORES.
// O "ano" é o de nascimento (negativo = antes de Cristo); "periodo" traz nascimento e morte.
// Formato de cada item: veja o README.md.
window.DADOS = window.DADOS || {};

(function () {
  const M = window.material;
  const L = window.LEITURAS;
  const PC = (p) => M("pc", p);
  const R = window.livroRS;

  window.DADOS.pensadores = [
    {
      ano: -470,
      periodo: "470–399 a.C.",
      local: "Grécia",
      titulo: "Sócrates",
      autor: "Sócrates, filósofo grego",
      obra: "“Só sei que nada sei!”",
      descricao: "É a frase mais conhecida atribuída a Sócrates, embora se discuta se ele disse exatamente isso. Ela resume um dos pilares da Filosofia: o pensamento crítico e reflexivo, que busca respostas que não estão prontas e não aceita verdades absolutas.",
      importancia: "O conhecimento filosófico nasce do questionamento. Pensar de forma crítica permite buscar relações de causa e efeito e repensar a realidade em que vivemos, base de toda postura investigativa, inclusive na escola.",
      tags: ["Conhecimento filosófico", "Pensamento crítico"],
      referencias: [PC("11–12"), L.aranha, L.gallo, L.baker]
    },
    {
      ano: 354,
      periodo: "354–430",
      local: "Norte da África (Império Romano)",
      titulo: "Santo Agostinho",
      autor: "Agostinho de Hipona",
      descricao: "Citado como um dos pensadores da Idade Média que defenderam a iluminação religiosa como método para conhecer a verdade ou Deus. No conhecimento religioso, as evidências não são verificadas e não há necessidade de comprovação para que algo seja aceito como verdade.",
      importancia: "Ajuda a entender o conhecimento religioso, que é dogmático, e o mundo teocêntrico da Idade Média, em que a Igreja decidia o que podia ou não ser conhecido.",
      nota: "O material não dá as datas de Santo Agostinho; ele viveu de 354 a 430.",
      tags: ["Conhecimento religioso", "Idade Média"],
      referencias: [PC("10"), L.gallo]
    },
    {
      ano: 1596,
      periodo: "1596–1650",
      local: "França",
      titulo: "René Descartes",
      autor: "René Descartes, considerado o pai da filosofia moderna",
      obra: "Método cartesiano; “Penso, logo existo!”",
      descricao: "Racionalista: a origem do conhecimento está na razão e em ideias inatas. Para chegar a verdades que não pudessem ser postas em dúvida, criou o método cartesiano, com quatro regras: 1) só considerar verdadeiro o que for claro, evidente e distinto; 2) analisar minuciosamente o que causa dúvida; 3) síntese; 4) revisão. Usou o ceticismo metodológico, uma dúvida razoável, nunca absoluta, diante da falta de boas evidências.",
      importancia: "O ceticismo metodológico ainda orienta toda a atividade científica. Descartes se opõe aos empiristas: se os sentidos nos enganam uma única vez, isso basta para não fundar a verdade sobre eles.",
      nota: "Na p. 11 o material diz que o embate entre racionalistas e empiristas \"persistiu até a Idade Média\". Esse debate é sobretudo da Idade Moderna (século XVII), com Descartes e Locke, e segue até hoje.",
      tags: ["Racionalismo", "Método científico"],
      referencias: [PC("25–26"), L.lourencoDescartes, L.aranha, L.gallo]
    },
    {
      ano: 1632,
      periodo: "1632–1704",
      local: "Inglaterra",
      titulo: "John Locke",
      autor: "John Locke, fundador do empirismo moderno",
      obra: "Ensaio sobre o entendimento humano; a mente como “tábula rasa”",
      descricao: "Empirista: o conhecimento vem dos sentidos e da experiência. Criticou as ideias inatas, pois, se existissem, as crianças já as teriam. Temos apenas capacidades inatas, como o raciocínio e a percepção. Ao nascer, a mente é uma tábula rasa (folha em branco), preenchida pela observação e pelas experiências sensoriais. Só podemos conhecer o que os sentidos nos permitem.",
      importancia: "A ideia de que a criança aprende pela experiência pesa até hoje nas discussões sobre como se ensina e se aprende. A pluralidade de culturas e costumes é, para os empiristas, prova de que não há ideias nem princípios morais inatos.",
      tags: ["Empirismo", "Infância e aprendizagem"],
      referencias: [PC("26–27"), L.lourencoLocke, L.aranha, L.gallo]
    },
    {
      ano: 1770,
      periodo: "1770–1831",
      local: "Alemanha",
      titulo: "Georg Wilhelm Friedrich Hegel",
      autor: "Hegel, filósofo alemão",
      obra: "Dialética hegeliana",
      descricao: "Para a dialética hegeliana, as ideias contêm em si um movimento: a tese gera sua negação (antítese), e daí nasce uma nova ideia (síntese). Marx parte dessa dialética, mas a critica: a história não se faz a partir da ideia, e sim do que é material.",
      importancia: "É a base do método dialético que Marx usaria e que muitas pesquisas em educação adotam até hoje.",
      tags: ["Dialética"],
      referencias: [PC("60")]
    },
    {
      ano: 1798,
      periodo: "1798–1857",
      local: "França",
      titulo: "Auguste Comte",
      autor: "Auguste Comte, o “Pai da Sociologia”",
      obra: "Positivismo; lei dos três estados",
      descricao: "Explicou os fenômenos sociais com os métodos das ciências naturais. O Positivismo deriva do cientificismo, para o qual a ciência é o único conhecimento possível. Comte define a sociologia como uma física social, mas usa modelos da biologia: a sociedade é um organismo coletivo regulado por leis naturais. Pela lei dos três estados, o espírito humano passa do estado teológico (forças divinas e mitologia) ao metafísico (forças abstratas e Filosofia) e ao positivo (explicação racional, pela causalidade, e Ciência).",
      importancia: "O lema “Ordem e Progresso”, da bandeira do Brasil, vem de uma frase de Comte. O Positivismo influenciou a formação da educação nacional brasileira e ainda serve de base a muitas pesquisas quantitativas.",
      nota: "O material diz que os três estados são vividos por cada pessoa, da infância à vida adulta. Comte formulou a lei sobretudo para a história da humanidade; a comparação com a vida de uma pessoa é uma analogia que ele próprio fazia.",
      tags: ["Positivismo", "Sociologia"],
      referencias: [PC("41–43"), PC("48–49"), L.oliveiraPositivismo, L.aranha]
    },
    {
      ano: 1818,
      periodo: "1818–1883",
      local: "Alemanha",
      titulo: "Karl Marx",
      autor: "Karl Marx, historiador, filósofo, sociólogo e economista; Friedrich Engels (coautor do Manifesto)",
      obra: "Materialismo histórico-dialético; Manifesto Comunista; Manuscritos econômico-filosóficos; Grundrisse",
      descricao: "Para Marx, a divisão do trabalho é a origem das classes e das desigualdades. A burguesia detém os meios de produção; o proletariado vende sua força de trabalho. A luta entre essas classes é o motor da história. A sociedade é estudada a partir das condições materiais de existência: o modo de produção da vida material condiciona a vida social, política e intelectual. Sua originalidade foi ligar economia e ideologia. Para ele, os filósofos tinham se limitado a interpretar o mundo, mas era preciso transformá-lo.",
      importancia: "Toda pesquisa que usa o método marxista faz uma crítica ao capitalismo e a seus desdobramentos. É uma das lentes teóricas mais usadas para pensar a escola, o trabalho e as desigualdades.",
      tags: ["Materialismo histórico-dialético", "Trabalho e educação"],
      referencias: [PC("57–61"), L.manifesto, L.marxManuscritos]
    },
    {
      ano: 1858,
      periodo: "1858–1917",
      local: "França",
      titulo: "Émile Durkheim",
      autor: "Émile Durkheim, sociólogo, psicólogo social e filósofo",
      obra: "As regras do método sociológico; Funcionalismo; fato social",
      descricao: "Consolidou a Sociologia como disciplina científica e fundou o Funcionalismo. Influenciado pelo Positivismo, vê a sociedade como um organismo vivo: se as instituições e as normas não funcionam, ela entra em anomia, fica “doente”. Seu objeto são os fatos sociais, maneiras de agir, pensar e sentir que são gerais, exteriores e coercitivos. O pesquisador deve ser neutro, imparcial e objetivo.",
      importancia: "Mostrou que as pessoas não agem, pensam e sentem de forma totalmente autônoma: a sociedade exerce pressão sobre elas. A escola, como instituição, é um dos lugares onde isso aparece.",
      nota: "Complemento, fora do material: o curso que Durkheim assumiu em Bordeaux, em 1887, era de ciência social e pedagogia. Ele escreveu também sobre educação (Educação e sociologia, publicado depois de sua morte).",
      tags: ["Funcionalismo", "Sociologia"],
      referencias: [PC("43–47"), L.durkheimRegras, L.moises, L.aranha]
    },
    {
      ano: 1859,
      periodo: "1859–1952",
      local: "Estados Unidos",
      titulo: "John Dewey",
      autor: "John Dewey, filósofo e educador",
      descricao: "O material o cita como a inspiração de Anísio Teixeira. O contato com a obra de Dewey, no mestrado na Universidade de Columbia, foi o ponto de virada na carreira de Anísio e marcou os projetos que ele levou às escolas brasileiras.",
      importancia: "Por meio de Anísio Teixeira e da Escola Nova, suas ideias de educação ligada à experiência e à democracia chegaram ao Brasil.",
      nota: "O material não dá as datas nem resume as ideias de Dewey; ele viveu de 1859 a 1952. Complemento, fora do material: sua obra mais conhecida é Democracia e educação (1916).",
      tags: ["Escola Nova"],
      referencias: [R(2, "52–53")]
    },
    {
      ano: 1887,
      periodo: "1887–1959",
      local: "Brasil",
      titulo: "Heitor Villa-Lobos",
      autor: "Heitor Villa-Lobos, compositor",
      obra: "Canto Orfeônico",
      descricao: "Impulsionou o Canto Orfeônico, projeto nacional de ensino de música pelo canto coletivo, obrigatório nas escolas a partir de 1931. Atuou no Instituto de Educação do Rio de Janeiro durante a Era Vargas.",
      importancia: "Fez da música escolar parte do projeto nacionalista da Era Vargas, com hinos e disciplina coletiva, inclusive em escolas do RS como o Grupo Escolar Farroupilha.",
      nota: "O material não dá as datas de Villa-Lobos; ele viveu de 1887 a 1959.",
      tags: ["Música", "Era Vargas"],
      referencias: [R(4, "82"), R(4, "86–88")]
    },
    {
      ano: 1896,
      periodo: "1896–1934",
      local: "Rússia",
      titulo: "Lev Vygotsky",
      autor: "Lev Vygotsky, psicólogo",
      descricao: "Para Vygotsky, \"o ser humano cresce num ambiente social e a interação com outras pessoas é essencial ao seu desenvolvimento\". O material usa a ideia para mostrar que a escola é um alicerce no desenvolvimento cognitivo e nas relações interpessoais.",
      importancia: "Justifica o cuidado com a seleção de materiais e a organização das atividades: aprender é também conviver.",
      nota: "O material não dá as datas de Vygotsky; ele viveu de 1896 a 1934.",
      tags: ["Desenvolvimento e aprendizagem", "Infância e aprendizagem"],
      referencias: [M(3, "32")]
    },
    {
      ano: 1900,
      periodo: "1900–1971",
      local: "Bahia e Rio de Janeiro",
      titulo: "Anísio Teixeira",
      autor: "Anísio Spínola Teixeira, educador baiano",
      descricao: "Nasceu em Caetité, foi diretor de Instrução Pública em Salvador, formou-se em Direito no Rio de Janeiro e fez pós-graduação em educação na Universidade de Columbia, onde conheceu a obra de Dewey. Aos 31 anos foi secretário de Educação e Cultura do Distrito Federal. Defendia uma educação pública, gratuita, laica e de qualidade para todos, que unisse teoria e prática sem se limitar ao tecnicismo. Morreu em março de 1971, quando começava o ensino polivalente.",
      importancia: "Escolheu a educação como questão central para reformar a sociedade e construir a nação. Seu legado segue até hoje.",
      nota: "O material dá a morte (março de 1971), mas não o nascimento: ele nasceu em 1900.",
      tags: ["Escola Nova", "Escola pública"],
      referencias: [R(2, "52–54")]
    },
    {
      ano: 1926,
      periodo: "1926–1984",
      local: "França",
      titulo: "Michel Foucault",
      autor: "Michel Foucault, filósofo",
      obra: "Conceitos de poder disciplinar e biopoder",
      descricao: "A partir de Foucault, o livro mostra a escola moderna como instituição de confinamento que une saber e poder. Tempo, espaços e movimentos são esquadrinhados, medidos e classificados. O exame transforma cada aluno num \"caso\", preso a notas, fichas e históricos. A disciplina mais eficiente é a autodisciplina.",
      importancia: "Ajuda a ler a história da escola como história das formas de conduzir as condutas: pedagogias disciplinares, corretivas, psicológicas e, hoje, o aluno como \"empresário de si\".",
      nota: "O material não dá as datas de Foucault; ele viveu de 1926 a 1984.",
      tags: ["Disciplina escolar"],
      referencias: [R(7, "140–144")]
    },
    {
      ano: 1943,
      periodo: "nascido em 1943",
      local: "Brasil",
      titulo: "Dermeval Saviani",
      autor: "Dermeval Saviani, historiador da educação",
      obra: "História das ideias pedagógicas no Brasil",
      descricao: "É o principal autor usado no material para contar a história da educação brasileira: a educação dos povos indígenas, os jesuítas, a organização da escola primária no Império. No livro sobre o RS, é ele quem situa a origem da pedagogia tecnicista na segunda metade dos anos 1960, com os acordos MEC-USAID.",
      importancia: "Grande parte da linha do tempo do Brasil se apoia na sua obra.",
      nota: "O material não dá a data de nascimento; ele nasceu em 1943.",
      tags: ["História da educação", "Pedagogia tecnicista"],
      referencias: [M(1, "15–16"), M(1, "8"), L.saviani2013, R(2, "52")]
    },
    {
      ano: 1954,
      periodo: "nascido em 1954",
      local: "Portugal",
      titulo: "António Nóvoa",
      autor: "António Nóvoa, historiador da educação",
      obra: "As organizações escolares em análise (org., 1995)",
      descricao: "\"A escola tem de ser encarada como uma comunidade educativa, permitindo mobilizar o conjunto dos atores sociais e dos grupos profissionais em torno de um projeto comum.\" Suas reflexões de 1994 sobre a história da educação continuam atuais, segundo o livro sobre o RS.",
      importancia: "Dá base ao projeto pedagógico construído por toda a comunidade escolar e à pesquisa sobre a história das instituições.",
      nota: "O material não dá a data de nascimento; ele nasceu em 1954.",
      tags: ["Gestão escolar", "História da educação"],
      referencias: [M(1, "40"), R(13, "254")]
    },
    {
      ano: 1989,
      periodo: "obras de 1989 a 2004",
      local: "Brasil e Suíça",
      titulo: "Planejamento e avaliação: Fusari, Luckesi, Vasconcellos, Perrenoud e Libâneo",
      autor: "José Carlos Fusari (1989), Celso Vasconcellos (1995), Cipriano Luckesi (1996), Philippe Perrenoud (1999) e José Carlos Libâneo (2004)",
      descricao: "Fusari: \"o planejamento escolar não é um ato burocrático\"; nada substitui a preparação da aula. Libâneo: o planejamento é processo contínuo de análise da realidade escolar e de revisão dos planos. Vasconcellos: a avaliação é \"o reflexo transformado em ação\". Luckesi: a avaliação diagnóstica identifica novos rumos. Perrenoud: a avaliação formativa acompanha todo o processo e está a serviço das decisões.",
      importancia: "São as referências da Unidade 4 para planejar com intenção e avaliar de forma diagnóstica, formativa e somativa, e não só para dar nota.",
      nota: "Este item reúne autores contemporâneos e fica no ano da obra mais antiga citada (1989), porque o material não dá as datas de nascimento.",
      tags: ["Planejamento", "Avaliação"],
      referencias: [M(4, "4–7"), M(4, "24–26")]
    },
    {
      ano: 1908,
      periodo: "1908–2009",
      local: "França (pesquisou também no Brasil)",
      titulo: "Claude Lévi-Strauss",
      autor: "Claude Lévi-Strauss, antropólogo",
      obra: "Estruturalismo",
      descricao: "Principal nome do Estruturalismo. Estudou mitos de várias sociedades em busca de elementos que se repetem, para achar uma estrutura comum. Para ele, uma estrutura é um sistema: mudar um elemento muda todos os outros. O Estruturalismo procura padrões e regularidades, como o tabu do incesto, que impede as famílias de se fecharem nelas mesmas. O conhecimento do todo leva ao das partes.",
      importancia: "Oferece uma lente para observar relações e padrões culturais, como as relações entre crianças numa quadra, situação usada como estudo de caso na aula. Pesquisou no Mato Grosso e na Amazônia.",
      nota: "O material cita, sem dar o nome, o livro que ele escreveu sobre o tempo no Brasil: é Tristes trópicos (1955).",
      tags: ["Estruturalismo", "Antropologia"],
      referencias: [PC("62–65"), PC("67"), L.marconi]
    }
  ];
})();
