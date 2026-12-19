// Acontecimentos da aba BRASIL.
// Formato de cada item: veja o README.md.
// "nota" guarda correções e avisos sobre o que o material diz.
window.DADOS = window.DADOS || {};

(function () {
  const M = window.material;
  const L = window.LEITURAS;
  const R = window.livroRS;

  window.DADOS.brasil = [
    {
      ano: 1500,
      titulo: "A educação dos povos indígenas",
      autor: "Povos indígenas; Pedro Álvares Cabral",
      descricao: "Ao chegar, Cabral encontrou povos que viviam em comunidade, da pesca, da caça, da coleta e da plantação. Havia ali uma \"educação em ato\" apoiada em três forças: a da tradição, saber que orientava as decisões; a da ação, um aprender fazendo; e a do exemplo, sobretudo dos mais velhos, que expressavam a tradição em seus comportamentos e palavras (Saviani, 2013).",
      importancia: "A educação coincidia com a própria vida: era informal, voltada à sobrevivência e à continuidade da cultura, sem instituição própria e sem mediação pedagógica.",
      tags: ["Educação indígena", "Período Colonial"],
      referencias: [M(1, "15–16"), M(1, "20"), L.saviani2013]
    },
    {
      ano: 1549,
      titulo: "Chegada dos jesuítas",
      autor: "Tomé de Sousa (Governador-Geral); Companhia de Jesus",
      obra: "Casas de bê-á-bá; Ratio Studiorum",
      descricao: "Em março de 1549 Tomé de Sousa chega como Governador-Geral, e com ele a Companhia de Jesus, para catequizar e \"pacificar\" os indígenas. Os jesuítas criam as casas de bê-á-bá, escolas de ler, escrever e contar que também abrigavam padres e órfãos vindos de Portugal, usados para atrair os meninos indígenas. Atendem primeiro os indígenas, depois os filhos dos colonos e, por último, os filhos dos donos de engenho. Surgem escolas elementares, secundárias, seminários e missões. O método segue o Ratio Studiorum, plano de estudos inspirado em Aristóteles e São Tomás de Aquino.",
      importancia: "Início do processo educacional sistemático no Brasil. A educação era instrumento de domínio religioso e de difusão da cultura europeia, com formação intelectual clássica ligada à formação moral católica.",
      tags: ["Jesuítas", "Período Colonial", "Ensino religioso"],
      referencias: [M(1, "4–6"), M(1, "16"), M(1, "46"), L.menardi, L.ratio]
    },
    {
      ano: 1759,
      titulo: "Expulsão dos jesuítas e reformas pombalinas",
      autor: "Marquês de Pombal (Primeiro-Ministro de Portugal, 1750–1777)",
      obra: "Aulas régias; subsídio literário",
      descricao: "Pombal queria uma educação a serviço do Estado, e não da fé. Os jesuítas são expulsos em 1759, deixando uma grande lacuna: não havia estrutura nem professores preparados. A solução foram as aulas régias, avulsas, pagas por um novo imposto colonial, o \"subsídio literário\". Cada professor ensinava uma matéria (ler, escrever e contar, latim, grego, retórica, filosofia) em sua própria casa, contratado pelas famílias. Viravam professores pessoas que só tinham recebido alguma instrução, em sua maioria padres.",
      importancia: "O Estado assume a instrução pública pela primeira vez, mas o sistema não se organiza e fica precário.",
      tags: ["Reformas pombalinas", "Período Colonial", "Escola pública"],
      referencias: [M(1, "7–8"), M(1, "16–17"), M(1, "46")]
    },
    {
      ano: 1773,
      titulo: "Aulas régias começam oficialmente",
      obra: "Aulas régias",
      descricao: "As aulas começam oficialmente 14 anos depois da expulsão. Professores particulares ensinavam os filhos das famílias que podiam pagar. Os professores tinham título de nobreza e isenção de alguns impostos, mas eram mal remunerados.",
      importancia: "A instrução continua sendo privilégio de quem tem recursos.",
      nota: "O material diz apenas \"14 anos depois\" da expulsão (1759). O ano 1773 é essa conta.",
      tags: ["Reformas pombalinas", "Período Colonial", "Formação de professores"],
      referencias: [M(1, "17")]
    },
    {
      ano: 1808,
      titulo: "Chegada da Corte portuguesa",
      autor: "Família real portuguesa",
      descricao: "Com a chegada da Corte há investimentos no ensino técnico e superior. A educação popular, de estudos primários, fica esquecida. Um exemplo é a Faculdade de Medicina da Bahia, fundada em 1808, que alguns estudos apontam como origem das casas de estudante no Brasil.",
      importancia: "Período de poucos avanços para a escola primária.",
      nota: "Na p. 20 o material diz que \"a partir de 1808\" a instrução primária se tornou gratuita. Isso contradiz a p. 18 do próprio material: a gratuidade veio com a Constituição de 1824.",
      tags: ["Império", "Ensino superior", "Ensino técnico"],
      referencias: [M(1, "18"), M(1, "20"), R(13, "256")]
    },
    {
      ano: 1822,
      titulo: "Independência",
      descricao: "Com a Independência aparecem os primeiros sinais do ensino como instituição.",
      importancia: "Abre caminho para a primeira Constituição tratar da instrução.",
      tags: ["Império"],
      referencias: [M(1, "18")]
    },
    {
      ano: 1824,
      titulo: "Primeira Constituição: instrução primária gratuita",
      obra: "Constituição de 1824",
      descricao: "Um artigo da primeira Constituição brasileira determina que a instrução primária será gratuita para todos os cidadãos.",
      importancia: "Primeira garantia legal de gratuidade do ensino primário.",
      tags: ["Império", "Legislação", "Gratuidade"],
      referencias: [M(1, "18"), L.veiga]
    },
    {
      ano: 1854,
      titulo: "Decreto nº 1.331-A",
      obra: "Decreto nº 1.331-A/1854 (regulamento da reforma do ensino primário e secundário da Corte)",
      descricao: "Aprova o regulamento da reforma do ensino primário e secundário do município da Corte e torna o ensino obrigatório para crianças com mais de sete anos. A escola primária tem duas classes: escolas de primeiro grau (instrução elementar) e de segundo grau (instrução primária superior), com ensino simultâneo. O currículo elementar tinha instrução moral e religiosa, leitura e escrita, noções de gramática e princípios de aritmética (Saviani, 2011).",
      importancia: "Primeira obrigatoriedade escolar, embora essa organização não tenha se concretizado totalmente.",
      tags: ["Império", "Legislação", "Obrigatoriedade", "Currículo"],
      referencias: [M(1, "8"), L.saviani2011]
    },
    {
      ano: 1879,
      titulo: "Reforma Leôncio de Carvalho",
      autor: "Leôncio de Carvalho",
      obra: "Decreto nº 7.247/1879",
      descricao: "Reforma o ensino primário e secundário no município da Corte, mantém a obrigatoriedade do primário dos 7 aos 14 anos, prevê a criação de jardins de infância e institui o método intuitivo, que busca desenvolver os sentidos dos estudantes.",
      importancia: "Amplia a obrigatoriedade e traz um novo método de ensino centrado na experiência sensorial.",
      tags: ["Império", "Legislação", "Obrigatoriedade", "Métodos de ensino"],
      referencias: [M(1, "8")]
    },
    {
      ano: 1889,
      periodo: "Proclamação da República",
      titulo: "“Ordem e Progresso”: o Positivismo na República",
      autor: "Inspirado em Auguste Comte",
      obra: "Lema da bandeira do Brasil",
      descricao: "O lema da bandeira, “Ordem e Progresso”, tem origem positivista e vem de uma frase de Auguste Comte. O Positivismo teve influência na formação e na estruturação da educação nacional brasileira, sobretudo no período republicano.",
      importancia: "Mostra como uma teoria das ciências humanas entrou na política e na escola do Brasil. Ainda hoje muitas pesquisas quantitativas se baseiam no Positivismo.",
      nota: "O material não dá o ano. A bandeira com o lema foi adotada em 19 de novembro de 1889, logo após a Proclamação da República.",
      tags: ["Positivismo", "República"],
      referencias: [M("pc", "48–49"), L.oliveiraPositivismo]
    },
    {
      ano: 1892,
      titulo: "Reforma geral da instrução pública e grupos escolares",
      obra: "Lei nº 88/1892",
      descricao: "A Lei nº 88/1892 instaura a reforma geral da instrução pública e cria os grupos escolares, que dão origem à organização das classes correspondente à do ensino fundamental atual. Os grupos escolares foram responsáveis pela educação por décadas.",
      importancia: "É a raiz da organização em séries e classes que ainda estrutura os anos iniciais.",
      nota: "O material apresenta a lei como se fosse nacional. A Lei nº 88/1892 é do estado de São Paulo; o modelo dos grupos escolares depois se espalhou pelo país.",
      tags: ["República", "Grupos escolares", "Legislação"],
      referencias: [M(1, "49"), M(1, "9")]
    },
    {
      ano: 1918,
      periodo: "após a Primeira Guerra Mundial",
      titulo: "Surto industrial e ensino técnico e profissional",
      descricao: "Depois da Primeira Guerra Mundial há um surto industrial no país, que exige da escola formar trabalhadores: com o ensino técnico e profissional, a escola deveria fazer deles \"boas pessoas e disciplinados\", eficientes para gerar riqueza à burguesia.",
      importancia: "A escola passa a ser vista como espaço para servir o Estado e as indústrias, de forma assistencialista. Até aqui, o ensino fundamental fora privilégio das elites.",
      nota: "O material não dá um ano; 1918 é o fim da Primeira Guerra Mundial.",
      tags: ["República", "Ensino técnico"],
      referencias: [M(1, "18–19")]
    },
    {
      ano: 1930,
      periodo: "anos 1930",
      titulo: "Ensino primário como primeira etapa da educação",
      descricao: "Começa um delineamento da educação como instituição de ensino e, pela primeira vez, a educação é dividida em etapas, sendo a primeira o ensino primário.",
      importancia: "Marco da organização da educação em etapas, base da futura educação básica.",
      nota: "O material diz \"a chegada do Estado Novo, em 1930\". Em 1930 houve a Revolução de 1930; o Estado Novo começou em 1937.",
      tags: ["República", "Era Vargas"],
      referencias: [M(1, "2–3")]
    },
    {
      ano: 1930,
      periodo: "novembro de 1930",
      titulo: "Criação do Ministério da Educação e Saúde Pública",
      autor: "Governo provisório de Getúlio Vargas; ministros Francisco Campos (1930–1932) e Gustavo Capanema (1934–1945)",
      descricao: "Logo depois da Revolução de 1930 são criados o Ministério do Trabalho, Indústria e Comércio e o Ministério da Educação e Saúde Pública. A educação passa a ser organizada de forma centralizada, por decretos e reformas do governo central. Francisco Campos reforma o ensino secundário, comercial e superior; Gustavo Capanema faz as reformas conhecidas como Leis Orgânicas.",
      importancia: "Pela primeira vez o país tem um ministério para a educação, peça do projeto de nação da Era Vargas.",
      nota: "Na p. 198 o livro diz que em outubro de 1930 os revoltosos depuseram \"o presidente Júlio Prestes\". O deposto foi o presidente Washington Luís; Júlio Prestes havia sido eleito, mas não chegou a tomar posse.",
      tags: ["Era Vargas", "Legislação"],
      referencias: [R(10, "198–199")]
    },
    {
      ano: 1931,
      titulo: "Canto Orfeônico obrigatório",
      autor: "Heitor Villa-Lobos (idealizador)",
      obra: "Decreto nº 19.890/1931; Decreto nº 24.794/1934; Decreto nº 51.215/1961",
      descricao: "O Canto Orfeônico, ensino de música pela prática do canto coletivo, vira disciplina obrigatória com o Decreto nº 19.890, de 18 de abril de 1931, que organizava o ensino secundário no Distrito Federal. Em 1934 o Decreto nº 24.794 o estende a todo o país e ao ensino primário. Em 1961 o Decreto nº 51.215 o substitui pela \"educação musical\".",
      importancia: "A música na escola servia ao projeto nacionalista da Era Vargas, com ênfase nos hinos e na disciplina coletiva.",
      tags: ["Era Vargas", "Música", "Currículo"],
      referencias: [R(4, "82–83"), R(4, "86–88")]
    },
    {
      ano: 1932,
      titulo: "Manifesto dos Pioneiros da Educação Nova",
      descricao: "O movimento da Escola Nova ganha força no Brasil com os Pioneiros da Educação Nova, de 1932. O aluno deixa de ser visto como receptor passivo do que o professor transmite e passa ao centro do processo educativo. Com apoio da psicologia experimental, surgem testes para classificar alunos e populações.",
      importancia: "Marca a defesa de uma escola pública renovada, centrada na criança. Anísio Teixeira foi um dos seus nomes.",
      nota: "Na p. 87 o livro chama o documento de \"Manifesto dos Pioneiros da República\". O nome certo é Manifesto dos Pioneiros da Educação Nova.",
      tags: ["Escola Nova", "Era Vargas"],
      referencias: [R(7, "145"), R(4, "87")]
    },
    {
      ano: 1946,
      titulo: "Lei Orgânica do Ensino Normal",
      obra: "Decreto-lei nº 8.530, de 2 de janeiro de 1946",
      descricao: "Organiza as escolas normais do país em dois ciclos. O primeiro forma regentes de ensino primário, em quatro séries, com disciplinas como português, matemática, ciências, desenho e caligrafia, canto orfeônico, trabalhos manuais e educação física. A lei pede gratuidade e prevê bolsas para quem se comprometer a lecionar pelo menos cinco anos nas zonas que precisam de professores.",
      importancia: "Padronizou a formação de professores primários no país. Escolas como a Normal Evangélica de São Leopoldo seguiam essa lei.",
      tags: ["Formação de professores", "Legislação"],
      referencias: [R(11, "220–221")]
    },
    {
      ano: 1952,
      titulo: "MEC publica sugestões para o ensino de matemática no primário",
      autor: "Ministério da Educação e Saúde",
      descricao: "O ministério publica orientações para os programas de matemática da escola primária. Os conhecimentos matemáticos devem valer não por si mesmos, mas por serem úteis para resolver questões da vida cotidiana. Nos anos 1950 as cartilhas também orientavam o ensino. O Movimento da Matemática Moderna chegou ao RS de forma desigual, por ações de várias instituições.",
      importancia: "Mostra como o Estado orientava o que se ensinava nas séries iniciais, algo que se vê nos cadernos escolares da época.",
      tags: ["Currículo", "Ensino primário"],
      referencias: [R(8, "171–172")]
    },
    {
      ano: 1961,
      titulo: "Primeira LDB",
      obra: "Lei nº 4.024, de 20 de dezembro de 1961",
      descricao: "Primeira Lei de Diretrizes e Bases da Educação Nacional. Foi alterada pela Lei nº 5.692/1971, na ditadura. Entre o fim do Estado Novo e 1961 houve um grande debate sobre o ensino brasileiro.",
      importancia: "Primeira lei a organizar toda a educação nacional; a LDB atual, de 1996, é sua sucessora.",
      nota: "O material cita a lei só de passagem. Complemento, fora do material: o projeto tramitou por 13 anos no Congresso, de 1948 a 1961.",
      tags: ["Legislação", "LDB"],
      referencias: [R(2, "57"), R(3, "70")]
    },
    {
      ano: 1964,
      titulo: "Ditadura civil-militar",
      descricao: "Nos anos 1960 uma série de articulações autoritárias leva à ditadura civil-militar, com cassação de direitos políticos, censura, repressão dos movimentos sociais e tortura. Censura, controle ideológico e nacionalismo pesam também na escola. De 1968 a 1974, os \"Anos de Chumbo\", a violência foi maior; a abertura começa entre 1974 e 1979. Nos anos 1970 a educação física vira esportivização e espetáculo.",
      importancia: "É o contexto da pedagogia tecnicista, dos acordos MEC-USAID e da Lei nº 5.692/1971. Termina em 1985.",
      nota: "O material não dá o ano. O golpe foi em 31 de março e 1º de abril de 1964.",
      tags: ["Ditadura"],
      referencias: [R(3, "65–67"), R(2, "50")]
    },
    {
      ano: 1965,
      titulo: "Acordos MEC-USAID e pedagogia tecnicista",
      autor: "Ministério da Educação e Agência dos Estados Unidos para o Desenvolvimento Internacional (USAID)",
      descricao: "Acordos de cooperação com os Estados Unidos, ligados à Aliança para o Progresso do governo Kennedy. O acordo das escolas polivalentes duraria dois anos (31/03/1965 a 30/07/1967), mas foi renovado e vigorou até 1976, sobretudo no RS, em Minas Gerais, no Espírito Santo, na Bahia e em Pernambuco. Firma-se a ideia de que a educação técnica profissionalizante era o ideal para o Brasil. Em 1969 o MEC publica os \"Subsídios para o estudo do Ginásio Polivalente\".",
      importancia: "Para Saviani, os elementos da pedagogia tecnicista começam a se formar na segunda metade dos anos 1960, com os acordos MEC-USAID.",
      nota: "O livro dá o início em \"31/03/65\" (p. 57) e depois \"a partir de 1966\" (p. 60). Houve vários acordos MEC-USAID entre 1964 e 1968, o que explica as duas datas.",
      tags: ["Ditadura", "Ensino profissionalizante"],
      referencias: [R(2, "52"), R(2, "55–60"), L.saviani2013]
    },
    {
      ano: 1971,
      titulo: "Lei nº 5.692: ensino profissionalizante",
      obra: "Lei nº 5.692, de 11 de agosto de 1971",
      descricao: "Reformula o ensino de 1º e 2º graus e torna o 2º grau obrigatoriamente profissionalizante. Altera a LDB de 1961. Dela nasce a rede de escolas polivalentes, que juntava formação geral e disciplinas técnicas.",
      importancia: "Marca da pedagogia tecnicista no Brasil, \"subordinada à lógica produtivista do mercado de trabalho\". As disciplinas técnicas só saíram com a LDB de 1996.",
      tags: ["Ditadura", "Ensino profissionalizante", "Legislação"],
      referencias: [R(2, "57–58"), R(12, "246")]
    },
    {
      ano: 1985,
      titulo: "Fim do período militar",
      descricao: "Com o fim do período militar, educadores de diversas áreas passam a discutir o ensino de forma ampla e democrática, depois de inúmeras tentativas de legalizar o ensino brasileiro.",
      importancia: "Abre caminho para a Constituição de 1988 e a LDB de 1996.",
      nota: "O material não dá o ano; a ditadura militar terminou em 1985.",
      tags: ["Redemocratização"],
      referencias: [M(1, "18–19")]
    },
    {
      ano: 1988,
      titulo: "Constituição Federal de 1988",
      obra: "Constituição Federal, arts. 205 e 206",
      descricao: "Garante a educação como direito social. Art. 205: \"A educação, direito de todos e dever do Estado e da família, será promovida e incentivada com a colaboração da sociedade, visando ao pleno desenvolvimento da pessoa, seu preparo para o exercício da cidadania e sua qualificação para o trabalho\". O art. 206 traz princípios como liberdade de aprender e ensinar, pluralismo de ideias, gratuidade do ensino público, gestão democrática e garantia de padrão de qualidade.",
      importancia: "Base legal do ensino fundamental atual e do direito à educação para todos.",
      nota: "Na p. 49 o material fala em \"Constituição Federal de 1982\". O certo é 1988.",
      tags: ["Redemocratização", "Legislação", "Direito à educação", "Gratuidade"],
      referencias: [M(1, "19"), M(1, "27–28"), M(1, "49"), L.cf1988]
    },
    {
      ano: 1996,
      titulo: "Lei de Diretrizes e Bases da Educação Nacional (LDB)",
      obra: "Lei nº 9.394/1996",
      descricao: "Baseada no direito à educação básica para todos, a LDB traz o ensino fundamental obrigatório e gratuito, a gestão democrática e a progressiva autonomia pedagógica, administrativa e financeira das escolas (art. 15). O ensino fundamental atende de 6 a 14 anos e pode adotar progressão continuada (art. 32). Trata também de currículo, PPP, Base Nacional Comum, avaliação, educação integral, ensino do campo, indígena e quilombola, EJA e formação de professores.",
      importancia: "Saviani a chama de \"importante conquista no sentido de se caminhar em direção a um verdadeiro sistema nacional de educação\". Define o papel dos sujeitos da escola e a identidade dos anos iniciais.",
      tags: ["Legislação", "Direito à educação", "Gestão democrática", "Currículo"],
      referencias: [M(1, "19"), M(1, "28–31"), M(1, "38"), L.ldb]
    },
    {
      ano: 1997,
      titulo: "Parâmetros Curriculares Nacionais (PCN)",
      obra: "PCN",
      descricao: "Os PCN aparecem no material como base de comparação com as versões da BNCC: um artigo indicado analisa os PCN e as versões da Base para mostrar como a pedagogia das competências entrou no currículo oficial.",
      importancia: "São o referencial curricular anterior à BNCC.",
      nota: "O material não dá o ano; os PCN do ensino fundamental são de 1997.",
      tags: ["Currículo"],
      referencias: [M(2, "22")]
    },
    {
      ano: 2000,
      periodo: "início do século XXI",
      titulo: "Novas tecnologias nas salas de aula",
      descricao: "Desde o início do século XXI as escolas estão em transformação, com novas tecnologias em sala e alunos que trazem conhecimentos da comunidade, da internet e das redes sociais. O professor é peça-chave nessa adequação.",
      importancia: "Muda o papel do professor e a relação da escola com saberes não formais.",
      tags: ["Tecnologia", "Formação de professores"],
      referencias: [M(2, "38")]
    },
    {
      ano: 2001,
      titulo: "Plano Nacional de Educação (PNE)",
      obra: "Lei nº 10.172/2001",
      descricao: "O PNE fixa como meta para 2001–2010 ampliar para nove anos o ensino fundamental obrigatório, com início aos seis anos, à medida que fosse universalizado o atendimento de 7 a 14 anos.",
      importancia: "Primeiro passo legal para o ensino fundamental de 9 anos, apresentado como possibilidade de melhoria da qualidade.",
      nota: "O material escreve \"Lei nº 10.172/2011\", mas a lei é de 2001, como o próprio texto diz logo antes.",
      tags: ["Legislação", "Ensino fundamental de 9 anos"],
      referencias: [M(1, "37–38"), L.pne2001]
    },
    {
      ano: 2005,
      titulo: "Matrícula obrigatória aos 6 anos",
      obra: "Lei nº 11.114/2005; Pareceres CNE/CEB nº 6/2005 e nº 18/2005",
      descricao: "A Lei nº 11.114, de 16 de maio de 2005, torna obrigatória a matrícula das crianças de seis anos no ensino fundamental, alterando os arts. 6, 30, 32 e 87 da LDB. Os Pareceres CNE/CEB nº 6/2005 e nº 18/2005 orientam a ampliação e a matrícula. As escolas precisam reorganizar estrutura, gestão, espaços, tempos, materiais, conteúdos, metodologias, planejamento e avaliação para acolher essas crianças.",
      importancia: "Exige que a escola se reorganize coletivamente, com um projeto pedagógico próprio de cada comunidade (Nóvoa: a escola como comunidade educativa).",
      tags: ["Legislação", "Ensino fundamental de 9 anos"],
      referencias: [M(1, "38–40"), L.lei11114, L.parecer6_2005, L.parecer18_2005]
    },
    {
      ano: 2006,
      titulo: "Ensino fundamental de 9 anos",
      obra: "Lei nº 11.274/2006",
      descricao: "A Lei nº 11.274, de 6 de fevereiro de 2006, fixa o ensino fundamental em nove anos, com matrícula obrigatória a partir dos seis anos. Os anos iniciais passam de quatro para cinco anos.",
      importancia: "Primeira mudança na estrutura dos anos iniciais desde os grupos escolares.",
      nota: "Na p. 9 o material diz que a lei alterou o art. 208 da Constituição e o ECA. Uma lei ordinária não muda a Constituição; a própria referência da aula diz que a lei altera os arts. 29, 30, 32 e 87 da LDB.",
      tags: ["Legislação", "Ensino fundamental de 9 anos"],
      referencias: [M(1, "9"), M(1, "45"), L.lei11274]
    },
    {
      ano: 2007,
      titulo: "Parecer CNE/CEB nº 5/2007: data de corte",
      obra: "Parecer CNE/CEB nº 5/2007",
      descricao: "Os pareceres fixam a data de corte para entrar no ensino fundamental como o início do ano letivo, entendido como o primeiro dia de aula. O relator do Parecer nº 5/2007 insiste que o texto é claro: seis anos completos ou a completar até o início do ano letivo (Baptista e Lima, 2013).",
      importancia: "Define quem entra no 1º ano e evita dúvidas na matrícula.",
      tags: ["Legislação", "Ensino fundamental de 9 anos"],
      referencias: [M(1, "39"), L.parecer5_2007]
    },
    {
      ano: 2008,
      titulo: "Parecer CNE/CEB nº 4/2008: os três anos iniciais",
      obra: "Parecer CNE/CEB nº 4/2008",
      descricao: "Orienta sobre os três anos iniciais do ensino fundamental de nove anos e também trata da data de corte.",
      importancia: "Completa a regulamentação da transição para os 9 anos.",
      tags: ["Legislação", "Ensino fundamental de 9 anos"],
      referencias: [M(1, "39"), M(1, "45"), L.parecer4_2008]
    },
    {
      ano: 2010,
      titulo: "Diretrizes Curriculares Nacionais do ensino fundamental de 9 anos",
      obra: "Resolução CNE/CEB nº 7/2010; Parecer CNE/CEB nº 11/2010",
      descricao: "A Resolução nº 7, de 14 de dezembro de 2010, fixa as Diretrizes. Seu art. 5º, §4º, diz que a educação escolar, comprometida com a igualdade de acesso ao conhecimento, deve ajudar a \"dirimir as desigualdades historicamente produzidas\", garantindo ingresso, permanência e sucesso, com menos evasão e retenção. O Parecer nº 11/2010 organiza o ensino em áreas do conhecimento.",
      importancia: "Põe a igualdade social como responsabilidade da escola, embora o material lembre que só a educação não basta: é preciso repensar a organização social.",
      tags: ["Legislação", "Ensino fundamental de 9 anos", "Currículo", "Direito à educação"],
      referencias: [M(1, "29–30"), M(2, "14"), L.resolucao7_2010]
    },
    {
      ano: 2014,
      periodo: "2014–2024",
      titulo: "Plano Nacional de Educação 2014–2024",
      obra: "PNE 2014–2024",
      descricao: "O PNE 2014–2024 aparece no material só no título de uma referência da Aula 4: o livro \"A BNCC na contramão do PNE 2014-2024: avaliação e perspectivas\" (Aguiar e Dourado, orgs.), onde está o texto de Elizabeth Macedo \"A base é a base. E o currículo o que é?\".",
      importancia: "É o plano em vigor quando a BNCC é elaborada.",
      nota: "O material não traz detalhes sobre este PNE.",
      tags: ["Legislação"],
      referencias: [M(2, "44–45")]
    },
    {
      ano: 2015,
      titulo: "Primeira versão da BNCC",
      obra: "Base Nacional Comum Curricular",
      descricao: "Sai a primeira versão da BNCC, documento normativo do MEC feito com especialistas, em longo processo de debates. A Base já estava prevista na Constituição de 1988, na LDB, nas Diretrizes Curriculares Nacionais e no PNE.",
      importancia: "Define as aprendizagens essenciais para todas as escolas do país, públicas e privadas.",
      tags: ["BNCC", "Currículo"],
      referencias: [M(2, "4–5"), L.bncc]
    },
    {
      ano: 2017,
      titulo: "BNCC homologada",
      obra: "Resolução CNE/CP nº 2, de 22 de dezembro de 2017",
      descricao: "O MEC homologa a BNCC. A Resolução nº 2/2017 orienta sua implantação e define que \"competências e habilidades\" equivalem aos \"direitos e objetivos de aprendizagem\" do PNE.",
      importancia: "O currículo passa a ser organizado por competências gerais e específicas e por habilidades.",
      tags: ["BNCC", "Currículo", "Legislação"],
      referencias: [M(2, "5"), M(2, "27"), M(2, "46"), L.bncc]
    },
    {
      ano: 2018,
      titulo: "Implementação da BNCC e formação de professores",
      obra: "Guia de Implementação da BNCC; ProBNCC; Base Nacional Comum para Formação de Professores",
      descricao: "Sai o Guia de Implementação da BNCC, com as ações: governança, estudo das referências, (re)elaboração curricular, formação continuada, revisão dos PPPs, materiais didáticos e avaliação. Estados e municípios aderem ao ProBNCC, com apoio financeiro e técnico do MEC. O MEC apresenta também a Base Nacional Comum para Formação de Professores, com três eixos: conhecimento, prática e engajamento.",
      importancia: "Leva a BNCC para os currículos das redes, os PPPs das escolas e a formação docente.",
      nota: "Na p. 6 o material diz que a BNCC deixa 40% dos conteúdos livres para cada escola. Essa divisão 60/40 é muito repetida, mas não está escrita no texto da BNCC.",
      tags: ["BNCC", "Formação de professores", "Currículo"],
      referencias: [M(2, "5–6"), M(2, "39"), L.bncc]
    }
  ];
})();
