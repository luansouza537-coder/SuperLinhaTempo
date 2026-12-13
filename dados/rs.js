// Acontecimentos da aba RS.
// Formato de cada item: veja o README.md.
//
// Fonte: RIPE, Fernando; SOUZA, José Edimar de; OLIVEIRA, Maria Augusta
// Martiarena de (Orgs.). História e Historiografia da Educação no Rio Grande
// do Sul: instituições, culturas e práticas educativas. Porto Alegre: Editora
// Fi, 2019. Licença CC BY 4.0. PDF em pdfs/.
window.DADOS = window.DADOS || {};

(function () {
  const PDF = "pdfs/historia-historiografia-educacao-rs-2019.pdf";
  const LIVRO = "História e Historiografia da Educação no Rio Grande do Sul (Ripe; Souza; Oliveira, orgs., 2019)";

  // Capítulo do livro como referência. "pagina" é onde o link abre.
  const cap = (titulo, autor, inicio, fim, pagina) => ({
    tipo: "capítulo",
    titulo,
    autor,
    paginas: `${inicio}–${fim}`,
    obra: LIVRO,
    link: `${PDF}#page=${pagina || inicio}`
  });

  const C = {
    agricola: (p) => cap("Ensino agrícola para os meninos desvalidos: a atuação da Ordem de São José de Murialdo na cidade do Rio Grande/RS (1914 a 1928)", "Hardalla Santos do Valle; Giana Lange do Amaral", 33, 48, p),
    polivalente: (p) => cap("Educação profissional e ensino secundário: a criação da Escola Polivalente de Osório – RS no contexto das reformas educacionais da década de 1970", "Maria Augusta Martiarena de Oliveira; Valesca Brasil Costa", 49, 64, p),
    edFisica: (p) => cap("Memórias de normalistas e de alunos do primário sobre aulas e práticas de educação física em diferentes contextos do Estado do Rio Grande do Sul (1971-1985)", "Cristian Giacomoni; Tânia Nair Alvares Teixeira", 65, 80, p),
    musica: (p) => cap("O ensino de música no Grupo Escolar Farroupilha (1938-1945): memórias e práticas", "Deise da Silva Santos; José Edimar de Souza", 81, 96, p),
    italianos: (p) => cap("Algumas das instituições escolares que atenderam os imigrantes italianos e seus descendentes no Rio Grande do Sul (1872-1927)", "Cassiane Curtarelli Fernandes; Gisele Belusso; Renata Brião de Castro", 97, 118, p),
    echos: (p) => cap("A revista Echos do Gymnasio Nossa Sra. do Rosário e o Ensino Comercial (Porto Alegre/RS, 1927-1944)", "Eduardo Cristiano Hass da Silva; Maria Helena Camara Bastos", 119, 138, p),
    cadernos: (p) => cap("A escrita numérica escolar como uma prática normatizada: análise de dois cadernos do Curso Primário (1958-1959)", "Fernando Ripe; Antônio Maurício Medeiros Alves", 161, 176, p),
    sinodos: (p) => cap("Os posicionamentos políticos dos sínodos Rio-Grandense e de Missouri refletidos em cartilhas produzidas em língua alemã (1920-1933)", "Elias Kruger Albrecht; Patrícia Weiduschadt", 177, 196, p),
    pelotao: (p) => cap("Higienismo e Educação na Era Vargas: o Pelotão da Saúde do Ginásio São José (Caxias do Sul/RS)", "Milene Moraes de Figueiredo; Bárbara Virgínia Groff da Silva", 197, 214, p),
    normal: (p) => cap("A Escola Normal Evangélica por seus ex-alunos: memórias sobre a formação no curso normal (1950-1965)", "Ariane dos Reis Duarte; Estela Denise Schütz Brito", 215, 234, p),
    revista: (p) => cap("A imprensa de educação e ensino: o caso da revista do ensino do Rio Grande do Sul", "Simôni Costa Monteiro Gervasio; Alessandro Carvalho Bica; Tobias de Medeiros Rodrigues", 235, 252, p),
    moradia: (p) => cap("A moradia estudantil e a produção de novas inteligibilidades: inscrições na História da Educação", "Marcos Luiz Hinterholz; Doris Bittencourt Almeida", 253, 272, p)
  };

  window.DADOS.rs = [
    {
      ano: 1872,
      local: "Pelotas",
      titulo: "Primeira escola italiana de Pelotas",
      autor: "Ettore Gori Mazzoleni (professor)",
      obra: "Escola da Sociedade Italiana Unione e Filantropia",
      descricao: "A Sociedade Italiana Unione e Filantropia funda a primeira escola italiana de Pelotas, dirigida pelo professor Ettore Gori Mazzoleni, que funcionou até a morte dele, em 1880. Em 1885 a Unione e Filantropia e o Circolo Garibaldi se unem na Società Italiana Riunita, que em 1890 abre uma escola primária em língua italiana com 28 alunos.",
      importancia: "Marca o surgimento das escolas étnicas italianas no RS: escolas criadas pelas próprias sociedades de imigrantes, algumas subsidiadas pelo Ministério das Relações Exteriores da Itália. Nos anos 1930 o governo brasileiro passou a ver essas escolas como inapropriadas.",
      tags: ["Imigração italiana", "Escolas étnicas"],
      referencias: [C.italianos(101)]
    },
    {
      ano: 1909,
      local: "Porto Alegre",
      titulo: "Fundação da Escola de Commercio de Porto Alegre",
      obra: "Escola de Commercio de Porto Alegre",
      descricao: "Fundada em 1909, a Escola de Commercio deu origem à atual Faculdade de Ciências Econômicas da UFRGS. Na época ainda não havia universidade, só escolas e faculdades isoladas, que em 1934 se reuniram na Universidade de Porto Alegre (Universidade do Rio Grande do Sul em 1947, federalizada em 1950).",
      importancia: "É um dos marcos do ensino comercial no RS, ao lado do Curso Comercial Mauá (1900) e de escolas do século XIX como o Collégio Emulação (1879) e o Colégio Rio-Grandense (1876).",
      tags: ["Ensino comercial", "Ensino superior"],
      referencias: [C.echos(120)]
    },
    {
      ano: 1909,
      local: "Taquari",
      titulo: "Seminário Evangélico de Formação de Professores",
      obra: "Seminário Evangélico de Formação de Professores (origem da Escola Normal Evangélica)",
      descricao: "O Seminário Evangélico de Formação de Professores surge em Taquari para formar professores dentro da tradição educacional germânica no Brasil. Depois de mudar algumas vezes de cidade, instala-se em São Leopoldo em 1926.",
      importancia: "É a origem da Escola Normal Evangélica, uma das instituições de formação docente ligadas à imigração alemã e ao luteranismo no RS.",
      tags: ["Formação de professores", "Imigração alemã", "Luteranismo"],
      referencias: [C.normal(215)]
    },
    {
      ano: 1915,
      local: "Rio Grande (Vila da Quinta)",
      titulo: "Escola Agrícola Municipal da Quinta",
      autor: "Padres josefinos (Ordem de São José de Murialdo); intendente Alfredo Soares do Nascimento",
      obra: "Escola Agrícola Municipal da Quinta",
      descricao: "Fundada em 21 de abril de 1915 para meninos desvalidos, por parceria entre a intendência do Rio Grande e a Ordem de São José de Murialdo, combinada desde 1914 por meio do bispo de Pelotas. Os padres chegaram da Líbia em janeiro de 1915; o diretor foi o padre Umberto Pagliane. O programa de seis anos tinha curso preparatório e curso de capatazes. Depois de 1921 o número de alunos caiu e o caixa enfraqueceu; os josefinos se retiraram no fim de 1927.",
      importancia: "Mostra o projeto da Primeira República de \"civilizar\" o homem do campo, modernizar a agricultura e fixar o trabalhador na terra, usando o ensino agrícola para a infância pobre. A disciplina misturava valores cívicos e religiosos.",
      tags: ["Ensino agrícola", "Infância desvalida", "Ensino religioso", "Primeira República"],
      referencias: [C.agricola(34)]
    },
    {
      ano: 1917,
      local: "Farroupilha",
      titulo: "Colégio Nossa Senhora de Lourdes",
      autor: "Irmãs de São Carlos Borromeo (Scalabrinianas)",
      obra: "Colégio Nossa Senhora de Lourdes",
      descricao: "As Irmãs Scalabrinianas, que em 1915 abriram sua primeira escola em Bento Gonçalves, fundam em Farroupilha o Colégio Nossa Senhora de Lourdes. Depois vieram o Colégio Santa Cruz (1924), o Nossa Senhora de Caravaggio (1937) e o Pio X (1962).",
      importancia: "A escola confessional foi um meio de conciliar etnicidade, fé e educação para os imigrantes italianos. Com o tempo, essas escolas passaram a colaborar com o governo brasileiro em favor de um ensino nacional.",
      tags: ["Imigração italiana", "Escolas confessionais"],
      referencias: [C.italianos(103)]
    },
    {
      ano: 1920,
      periodo: "1920–1933",
      local: "São Leopoldo e Porto Alegre",
      titulo: "Cartilhas luteranas em língua alemã",
      autor: "Editoras Rotermund (Sínodo Rio-Grandense) e Concórdia (Sínodo de Missouri)",
      obra: "Cartilhas escolares em alemão",
      descricao: "As editoras Rotermund (fundada em 1877 em São Leopoldo pelo pastor Wilhelm Rotermund) e Concórdia (fundada em 1923 em Porto Alegre) produzem cartilhas para as escolas comunitárias luteranas das colônias alemãs e pomeranas. As da Rotermund valorizam a cultura germânica; as da Concórdia evitam questões étnicas e políticas.",
      importancia: "O material didático mostra os projetos educacionais e políticos de cada sínodo. A suposta neutralidade do Sínodo de Missouri também era uma posição política, e o ajudou a ser menos perseguido no Estado Novo.",
      tags: ["Imigração alemã", "Luteranismo", "Material didático"],
      referencias: [C.sinodos(177)]
    },
    {
      ano: 1927,
      local: "Farroupilha (então Nova Vicenza)",
      titulo: "Grupo Escolar Rural Nova Vicenza",
      obra: "Grupo Escolar Rural Nova Vicenza, depois Grupo Escolar Farroupilha",
      descricao: "Criado em 5 de julho de 1927 pelo Decreto nº 3.867, com a junção de duas escolas isoladas (a 5ª e a 22ª Aula Pública e Mista). Foi o primeiro grupo escolar do município, quando Farroupilha ainda era distrito de Caxias. Em 1938 ganhou prédio próprio no centro.",
      importancia: "Exemplo da passagem das escolas isoladas, com um só professor para várias turmas, para a escola graduada, modelo que simbolizava progresso. Em zonas de imigração italiana, o grupo escolar público serviu também à nacionalização dos alunos.",
      tags: ["Grupos escolares", "Imigração italiana", "Escola pública"],
      referencias: [C.musica(87), C.italianos(97)]
    },
    {
      ano: 1927,
      local: "Porto Alegre",
      titulo: "Instituto Superior de Commercio e revista Echos do Colégio Rosário",
      autor: "Irmãos Maristas",
      obra: "Echos do Gymnasio Nossa Sra. do Rosário",
      descricao: "O Gymnasio Nossa Senhora do Rosário, fundado em 1905 pelos Maristas, tinha curso de comércio desde 1924. Em 1927 cria o Instituto Superior de Commercio (cursos preparatório, geral e superior) e começa a publicar a revista anual Echos, que teve 17 números até 1944.",
      importancia: "A revista é uma fonte rica para a história do ensino comercial: grades curriculares, matrículas, formaturas e a vida escolar de uma instituição de elite de Porto Alegre.",
      tags: ["Ensino comercial", "Imprensa escolar", "Escolas confessionais"],
      referencias: [C.echos(120)]
    },
    {
      ano: 1934,
      local: "Porto Alegre",
      titulo: "Origem da Casa do Estudante (CEUACA)",
      autor: "Estudantes da Faculdade Livre de Direito; Aparício Cora de Almeida",
      obra: "Casa do Estudante Universitário Aparício Cora de Almeida",
      descricao: "Estudantes da Faculdade Livre de Direito criam o movimento Pró-Casa do Estudante Pobre. Em 1944 a Casa vai para o Edifício Almeida (Rua Riachuelo, 1355), doado ao Estado pelos pais de Aparício Cora de Almeida, militante estudantil morto em 1935. A Casa funciona há mais de 80 anos em autogestão, sem vínculo com universidades; até 1987 só aceitava homens.",
      importancia: "A moradia estudantil pode ser pensada como instituição educativa: produz e transmite culturas e forma seus moradores. É um campo ainda pouco estudado na História da Educação.",
      tags: ["Ensino superior", "Moradia estudantil", "Movimento estudantil"],
      referencias: [C.moradia(261)]
    },
    {
      ano: 1938,
      periodo: "1938–1943",
      local: "Rio Grande do Sul",
      titulo: "Campanha de nacionalização do ensino",
      autor: "Oswaldo Cordeiro de Farias (interventor federal no RS)",
      descricao: "No Estado Novo, a campanha de nacionalização controla o uso de línguas estrangeiras, obriga escolas a mudar de nome e persegue grupos de imigrantes, sobretudo os alemães. O Seminário Evangélico fecha em 1939. A rede estadual se expande: de 1937 a 1942 os grupos escolares passam de 170 para 518, muitos instalados em comunidades de imigrantes. Escolas exaltam a pátria com hinos, festas cívicas e pelotões como o \"Pelotão da Brasilidade Getúlio Vargas\" do Grupo Escolar Farroupilha, visitado por Cordeiro de Farias em 1940.",
      importancia: "Atravessa vários capítulos do livro: mostra como a escola pública foi usada para formar uma identidade nacional e enfraquecer as escolas étnicas italianas e alemãs.",
      tags: ["Nacionalização", "Estado Novo", "Imigração alemã", "Imigração italiana"],
      referencias: [C.italianos(110), C.normal(215), C.musica(81)]
    },
    {
      ano: 1938,
      periodo: "1938–1945",
      local: "Farroupilha",
      titulo: "Canto orfeônico no Grupo Escolar Farroupilha",
      autor: "Heitor Villa-Lobos (projeto nacional de canto orfeônico)",
      obra: "Canto orfeônico; Programa de Música do RS (1939)",
      descricao: "O ensino de música no Grupo Escolar Farroupilha segue o canto orfeônico, obrigatório nas escolas desde os decretos de 1931 e 1934. As memórias de ex-alunos e as atas mostram hinos no hasteamento e no arriamento da bandeira e canções em festas como a Semana da Pátria.",
      importancia: "A música escolar foi usada para difundir o nacionalismo da Era Vargas e formar o \"novo\" cidadão que honrava a pátria.",
      tags: ["Ensino de música", "Estado Novo", "Nacionalização", "Grupos escolares"],
      referencias: [C.musica(81)]
    },
    {
      ano: 1938,
      periodo: "1938–1939",
      local: "Caxias do Sul",
      titulo: "Pelotão da Saúde do Ginásio São José",
      obra: "Pelotão da Saúde (noticiado no jornal O Momento)",
      descricao: "O Ginásio São José, colégio particular de elite para meninas, mantém um Pelotão da Saúde. Esses pelotões, criados pelo médico Carlos de Sá em São Gonçalo (RJ) e difundidos pelo país, organizavam alunos, pais e professores de forma hierárquica para ensinar higiene, disciplina, civilidade e amor à pátria.",
      importancia: "Mostra a união entre higienismo, escolanovismo e nacionalismo na Era Vargas, inclusive em escolas privadas do interior.",
      tags: ["Higienismo", "Estado Novo", "Nacionalização"],
      referencias: [C.pelotao(197), C.pelotao(203)]
    },
    {
      ano: 1939,
      periodo: "1939–1994",
      local: "Rio Grande do Sul",
      titulo: "Revista do Ensino do Rio Grande do Sul",
      obra: "Revista do Ensino (RE/RS)",
      descricao: "A revista começa em 1939 com artigos de professores da Universidade de Porto Alegre, técnicos da Secretaria de Educação e professores primários. Para em 1942 e recomeça em 1951. Em 1971 chega a 55 mil exemplares. As publicações terminam em 1994.",
      importancia: "Exemplo de imprensa pedagógica: orientava o professor primário gaúcho com métodos, material didático e legislação, e ao mesmo tempo servia aos interesses políticos de cada época.",
      tags: ["Imprensa pedagógica", "Formação de professores"],
      referencias: [C.revista(243)]
    },
    {
      ano: 1950,
      periodo: "1950–1965",
      local: "São Leopoldo",
      titulo: "Escola Normal Evangélica",
      obra: "Escola Normal Evangélica (ENE)",
      descricao: "Fechado em 1939 pela campanha de nacionalização, o Seminário Evangélico de Formação de Professores reabre em 1950 como Escola Normal Evangélica. Ex-alunos de 1953 a 1965 contam, em entrevistas de história oral, como eram o currículo, as aulas, a sala e os materiais.",
      importancia: "As memórias revelam uma cultura escolar própria de formação docente, ligada à tradição educacional teuto-brasileira.",
      tags: ["Formação de professores", "Imigração alemã", "Luteranismo", "História oral"],
      referencias: [C.normal(215)]
    },
    {
      ano: 1951,
      local: "Rio Grande do Sul",
      titulo: "Recomeço da Revista do Ensino",
      autor: "Maria de Lourdes Gastal",
      obra: "Revista do Ensino (2ª fase)",
      descricao: "A professora Maria de Lourdes Gastal retoma a Revista do Ensino, então privada, com conteúdo prático para o professor primário. Com dificuldades financeiras, a revista se torna publicação oficial em 1956, sob supervisão do CPOE/RS (Centro de Pesquisas e Orientação Educacionais).",
      importancia: "A revista passa a divulgar as diretrizes técnico-pedagógicas oficiais para o magistério primário gaúcho.",
      tags: ["Imprensa pedagógica", "Formação de professores"],
      referencias: [C.revista(245)]
    },
    {
      ano: 1958,
      periodo: "1958–1959",
      local: "Três de Maio",
      titulo: "Cadernos do Curso Primário do Ginásio Pio XII",
      obra: "Dois cadernos escolares da 1ª e 2ª séries",
      descricao: "Dois cadernos de um aluno das primeiras séries do Curso Primário mostram exercícios de matemática com repetição do traçado dos algarismos e séries numéricas, seguindo as orientações do Ministério da Educação e Saúde (1952) e os livros didáticos da época.",
      importancia: "Os cadernos escolares são fontes sobre as práticas de sala de aula: a escrita numérica era uma prática normatizada, que disciplinava o aluno.",
      tags: ["Cadernos escolares", "Ensino de matemática", "Cultura escrita"],
      referencias: [C.cadernos(161)]
    },
    {
      ano: 1971,
      periodo: "1971–1985",
      local: "Pelotas e Caxias do Sul",
      titulo: "Educação Física na ditadura: normalistas e alunos do primário",
      obra: "Lei nº 5.692/1971",
      descricao: "Memórias de normalistas do Instituto de Educação Assis Brasil (Pelotas) e de alunos da Escola Giuseppe Garibaldi (Caxias do Sul, aberta em 1974) sobre as aulas de Educação Física a partir da reforma de 1971.",
      importancia: "No Instituto, as aulas aparecem como disciplinamento do corpo e esporte como espetáculo; na Escola Garibaldi, a ditadura pesou pouco e ficaram o lúdico e o diálogo. Nos anos 1980, nas duas escolas, a disciplina passa a valorizar o aluno nos aspectos humanos e sociais.",
      tags: ["Educação Física", "Ditadura civil-militar", "Formação de professores", "História oral"],
      referencias: [C.edFisica(65)]
    },
    {
      ano: 1974,
      local: "Osório",
      titulo: "Escola Polivalente de Osório",
      obra: "Escola Maria Teresa Vilanova Castilhos – Polivalente",
      descricao: "Fundada em 14 de novembro de 1974, dentro dos acordos MEC-USAID e da reforma da Lei nº 5.692/71, que tornou o 2º grau profissionalizante. Nos anos 1980 seus professores publicaram a Revista Polivisão.",
      importancia: "A rede Polivalente expressa a pedagogia tecnicista da ditadura e a influência dos Estados Unidos. O MEC usou um texto de Anísio Teixeira para apoiar o tecnicismo, embora ele defendesse uma formação humanista e integral. Em Osório, os professores, ligados às greves do magistério, ressignificaram a proposta.",
      tags: ["Educação profissional", "Tecnicismo", "Ditadura civil-militar"],
      referencias: [C.polivalente(57)]
    }
  ];
})();
