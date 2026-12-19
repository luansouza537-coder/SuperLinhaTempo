// Pensadores da aba PENSADORES.
// O "ano" é o de nascimento (negativo = antes de Cristo); "periodo" traz nascimento e morte.
// Formato de cada item: veja o README.md.
window.DADOS = window.DADOS || {};

(function () {
  const M = window.material;
  const L = window.LEITURAS;
  const PC = (p) => M("pc", p);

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
