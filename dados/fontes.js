// Fontes usadas nas linhas do tempo.
// Cada acontecimento aponta para o material e a página do PDF de onde veio.
window.DADOS = window.DADOS || {};

(function () {
  // Material da disciplina "Organização do Trabalho Pedagógico nos Anos
  // Iniciais do Ensino Fundamental". Cada arquivo é uma unidade; as aulas
  // começam nas páginas indicadas em "aulas".
  const UNIDADES = {
    1: {
      arquivo: "Aula_1.pdf",
      nome: "Unidade 1 — Histórico e princípios básicos do ensino fundamental no Brasil",
      aulas: [
        { n: 1, titulo: "Trajetória histórica", inicio: 1 },
        { n: 2, titulo: "Concepção do sujeito estudante", inicio: 12 },
        { n: 3, titulo: "Base legal dos anos iniciais do ensino fundamental", inicio: 23 },
        { n: 4, titulo: "Razões implícitas e implicações práticas para o ensino de 9 anos", inicio: 34 },
        { n: 5, titulo: "Encerramento da unidade", inicio: 46 }
      ]
    },
    2: {
      arquivo: "Aula_2.pdf",
      nome: "Unidade 2 — O ensino fundamental na BNCC",
      aulas: [
        { n: 1, titulo: "Contextualizando a BNCC", inicio: 1 },
        { n: 2, titulo: "A organização do ensino fundamental na BNCC", inicio: 9 },
        { n: 3, titulo: "Competências e habilidades propostas pela BNCC", inicio: 23 },
        { n: 4, titulo: "A importância da BNCC para o professor", inicio: 35 },
        { n: 5, titulo: "Encerramento da unidade", inicio: 45 }
      ]
    },
    3: {
      arquivo: "Aula_3.pdf",
      nome: "Unidade 3 — Currículo e Projeto Político Pedagógico nos anos iniciais",
      aulas: [
        { n: 1, titulo: "Conceitualizando currículo", inicio: 1 },
        { n: 3, titulo: "Aspectos a serem considerados na elaboração do PPP", inicio: 17 },
        { n: 5, titulo: "Encerramento da unidade", inicio: 36 }
      ]
    },
    4: {
      arquivo: "Aula_4.pdf",
      nome: "Unidade 4 — Planejamento e avaliação nos anos iniciais do ensino fundamental",
      aulas: [
        { n: 1, titulo: "O planejamento nos anos iniciais do ensino fundamental", inicio: 1 },
        { n: 2, titulo: "A avaliação da aprendizagem nos anos iniciais", inicio: 10 },
        { n: 3, titulo: "Instrumentos avaliativos", inicio: 21 },
        { n: 4, titulo: "Métodos de avaliação nos anos iniciais", inicio: 30 },
        { n: 5, titulo: "Encerramento da unidade", inicio: 41 }
      ]
    },
    // Outra disciplina: "Pensamento Científico", Unidade 1.
    pc: {
      arquivo: "A_Construção_do_Conhecimento_Científico.pdf",
      nome: "Pensamento Científico, Unidade 1 — A construção do conhecimento científico",
      aulas: [
        { n: 1, titulo: "As diferentes formas de conhecimento", inicio: 1 },
        { n: 2, titulo: "A racionalização do conhecimento no mundo moderno", inicio: 17 },
        { n: 3, titulo: "A epistemologia do conhecimento científico", inicio: 34 },
        { n: 4, titulo: "Perspectivas teóricas nas ciências humanas", inicio: 51 },
        { n: 5, titulo: "Encerramento da unidade", inicio: 69 }
      ]
    }
  };

  // material(unidade, "4–6") devolve a referência com a aula certa.
  window.material = function (u, paginas) {
    const un = UNIDADES[u];
    const primeira = parseInt(String(paginas), 10);
    const aula = un.aulas.filter((a) => a.inicio <= primeira).pop();
    return {
      tipo: "material",
      titulo: `Aula ${aula.n}: ${aula.titulo}`,
      obra: un.nome,
      arquivo: un.arquivo,
      paginas: String(paginas)
    };
  };

  // Livro "História e Historiografia da Educação no Rio Grande do Sul"
  // (Ripe, Souza e Oliveira, orgs., Editora Fi, 2019; licença CC BY 4.0).
  // livroRS(capítulo, "páginas") devolve a referência do capítulo.
  const CAPITULOS_RS = {
    pref: ["Instituições escolares e cultura escolar na pauta acadêmica (prefácio)", "Luciane Sgarbi S. Grazziotin"],
    1: ["Ensino agrícola para os meninos desvalidos: a Ordem de São José de Murialdo em Rio Grande (1914-1928)", "Hardalla Santos do Valle; Giana Lange do Amaral"],
    2: ["A criação da Escola Polivalente de Osório no contexto das reformas da década de 1970", "Maria Augusta Martiarena de Oliveira; Valesca Brasil Costa"],
    3: ["Memórias de normalistas e alunos do primário sobre a educação física no RS (1971-1985)", "Cristian Giacomoni; Tânia Nair Alvares Teixeira"],
    4: ["O ensino de música no Grupo Escolar Farroupilha (1938-1945)", "Deise da Silva Santos; José Edimar de Souza"],
    5: ["Instituições escolares que atenderam os imigrantes italianos no RS (1872-1927)", "Cassiane Curtarelli Fernandes; Gisele Belusso; Renata Brião de Castro"],
    6: ["A revista Echos do Gymnasio Nossa Sra. do Rosário e o Ensino Comercial (1927-1944)", "Eduardo Cristiano Hass da Silva; Maria Helena Camara Bastos"],
    7: ["A constituição do aluno no discurso escolar moderno", "Rodrigo Dullius; Betina Schuler"],
    8: ["A escrita numérica escolar como prática normatizada: dois cadernos do Curso Primário (1958-1959)", "Fernando Ripe; Antônio Maurício Medeiros Alves"],
    9: ["Os sínodos Rio-Grandense e de Missouri em cartilhas em língua alemã (1920-1933)", "Elias Kruger Albrecht; Patrícia Weiduschadt"],
    10: ["Higienismo e educação na Era Vargas: o Pelotão da Saúde do Ginásio São José", "Milene Moraes de Figueiredo; Bárbara Virgínia Groff da Silva"],
    11: ["A Escola Normal Evangélica por seus ex-alunos (1950-1965)", "Ariane dos Reis Duarte; Estela Denise Schütz Brito"],
    12: ["A imprensa de educação e ensino: a Revista do Ensino do Rio Grande do Sul", "Simôni Costa Monteiro Gervasio; Alessandro Carvalho Bica; Tobias de Medeiros Rodrigues"],
    13: ["A moradia estudantil e a produção de novas inteligibilidades", "Marcos Luiz Hinterholz; Doris Bittencourt Almeida"]
  };
  window.livroRS = function (cap, paginas) {
    const [titulo, autor] = CAPITULOS_RS[cap];
    return {
      tipo: "livro",
      titulo,
      autor,
      obra: "História e Historiografia da Educação no Rio Grande do Sul (Editora Fi, 2019)",
      paginas: String(paginas),
      link: "http://www.editorafi.org"
    };
  };

  // Leituras citadas pelo próprio material (referências das aulas).
  window.LEITURAS = {
    saviani2011: { tipo: "livro", titulo: "História das ideias pedagógicas no Brasil", autor: "Dermeval Saviani (Autores Associados, 2011)" },
    saviani2013: { tipo: "livro", titulo: "História das ideias pedagógicas no Brasil, 4. ed.", autor: "Dermeval Saviani (Autores Associados, 2013)" },
    menardi: { tipo: "tese", titulo: "A educação na literatura de viagem e na literatura jesuítica – séculos XVI e XVII", autor: "A. P. S. Menardi (Unicamp, 2010)" },
    ratio: { tipo: "artigo", titulo: "O Ratio Studiorum e seus processos pedagógicos", autor: "A. M. da S. Toyshima; C. J. Costa (UEM, 2012)", link: "http://www.ppe.uem.br/publicacoes/seminario_ppe_2012/trabalhos/co_05/104.pdf" },
    veiga: { tipo: "artigo", titulo: "Escola pública para os negros e os pobres no Brasil: uma invenção imperial", autor: "Cynthia Greive Veiga (Revista Brasileira de Educação, v. 13, n. 39, 2008)" },
    cf1988: { tipo: "lei", titulo: "Constituição da República Federativa do Brasil de 1988", link: "http://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm" },
    ldb: { tipo: "lei", titulo: "Lei nº 9.394, de 20 de dezembro de 1996 (LDB)", link: "https://www.planalto.gov.br/ccivil_03/leis/l9394.htm" },
    pne2001: { tipo: "lei", titulo: "Lei nº 10.172, de 9 de janeiro de 2001 (PNE)", link: "https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10172.htm" },
    lei11114: { tipo: "lei", titulo: "Lei nº 11.114, de 16 de maio de 2005", link: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2005/lei/l11114.htm" },
    lei11274: { tipo: "lei", titulo: "Lei nº 11.274, de 6 de fevereiro de 2006", link: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11274.htm" },
    parecer6_2005: { tipo: "parecer", titulo: "Parecer CNE/CEB nº 6, de 8 de junho de 2005", link: "https://portal.mec.gov.br/cne/arquivos/pdf/pceb006_05.pdf" },
    parecer18_2005: { tipo: "parecer", titulo: "Parecer CNE/CEB nº 18, de 15 de setembro de 2005", link: "https://portal.mec.gov.br/cne/arquivos/pdf/pceb018_05.pdf" },
    parecer5_2007: { tipo: "parecer", titulo: "Parecer CNE/CEB nº 5, de 1º de fevereiro de 2007", link: "https://portal.mec.gov.br/cne/arquivos/pdf/pceb005_07.pdf" },
    parecer4_2008: { tipo: "parecer", titulo: "Parecer CNE/CEB nº 4, de 20 de fevereiro de 2008", link: "https://portal.mec.gov.br/cne/arquivos/pdf/2008/pceb004_08.pdf" },
    resolucao7_2010: { tipo: "resolução", titulo: "Resolução CNE/CEB nº 7, de 14 de dezembro de 2010 (DCN do ensino fundamental de 9 anos)", link: "https://portal.mec.gov.br/dmdocuments/rceb007_10.pdf" },
    bncc: { tipo: "documento", titulo: "Base Nacional Comum Curricular", autor: "MEC, 2018" },
    // Citadas no material de Pensamento Científico.
    aranha: { tipo: "livro", titulo: "Filosofando: introdução à filosofia, 3. ed.", autor: "Maria Lúcia de Arruda Aranha; Maria Helena Pires Martins (Moderna, 2003)" },
    gallo: { tipo: "livro", titulo: "Filosofia: experiência do pensamento, 2. ed.", autor: "Silvio Gallo (Scipione, 2016)" },
    giddens: { tipo: "livro", titulo: "Sociologia, 4. ed.", autor: "Anthony Giddens (Artmed, 2005)" },
    fuini: { tipo: "artigo", titulo: "Queda da Bastilha", autor: "Pedro Fuini (FFLCH-USP, 2022)", link: "https://www.fflch.usp.br/34302" },
    lourencoDescartes: { tipo: "livro", titulo: "René Descartes e o cogito", autor: "Vitor Hugo Lourenço", obra: "Construção do pensamento filosófico na modernidade (Intersaberes, 2019), cap. 3, p. 108-114" },
    lourencoLocke: { tipo: "livro", titulo: "John Locke e Ensaio sobre o entendimento humano", autor: "Vitor Hugo Lourenço", obra: "Construção do pensamento filosófico na modernidade (Intersaberes, 2019), cap. 4, p. 145-150" },
    oliveiraPositivismo: { tipo: "artigo", titulo: "A matriz positivista na educação brasileira: uma análise das portas de entrada no período republicano", autor: "Claudemir Gonçalves de Oliveira (Diálogos Acadêmicos, v. 1, n. 1, 2010)" },
    durkheimRegras: { tipo: "livro", titulo: "As regras do método sociológico", autor: "Émile Durkheim (Martins Fontes, 2007)" },
    moises: { tipo: "artigo", titulo: "Émile Durkheim", autor: "Pedro Callari Trivino Moisés (Enciclopédia de Antropologia, USP, 2022)", link: "https://ea.fflch.usp.br/autor/emile-durkheim" },
    manifesto: { tipo: "livro", titulo: "Manifesto Comunista", autor: "Karl Marx; Friedrich Engels (Nova Stella, 1980)" },
    marxManuscritos: { tipo: "livro", titulo: "Manuscritos econômico-filosóficos", autor: "Karl Marx (Boitempo, 2004)" },
    marconi: { tipo: "livro", titulo: "Antropologia: uma introdução, 8. ed.", autor: "Marina de Andrade Marconi; Zélia Maria Neves Presotto (Atlas, 2022)" },
    baker: { tipo: "livro", titulo: "O que é filosofia?", autor: "Ann Baker", obra: "Filosofia: textos fundamentais comentados (Artmed, 2010), cap. 1" }
  };
})();
