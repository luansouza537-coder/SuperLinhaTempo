// Acontecimentos da aba MUNDO.
// Formato de cada item: veja o README.md.
window.DADOS = window.DADOS || {};

(function () {
  const M = window.material;

  window.DADOS.mundo = [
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
