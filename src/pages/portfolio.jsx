const projetos = [
  {
    nome: "Sistema de Matrícula CINCoders",
    disciplina: "Seleção CINCoders · 2026",
    descricao: "Sistema de matrícula com uma área para a secretaria administrar disciplinas e turmas e outra para estudantes consultarem ofertas e acompanharem o progresso curricular.",
    tecnologias: ["React", "Express", "TypeScript", "Prisma", "SQLite"],
    repositorio: "https://github.com/MrTicos/sistema-matricula-cincoders",
  },
  {
    nome: "Torre de Hanói",
    disciplina: "Arquitetura de Computadores e Sistemas Operacionais · 2026.2",
    descricao: "Programa em Assembly x86-64 que resolve o desafio recursivamente e exibe a sequência de movimentos para até nove discos.",
    tecnologias: ["Assembly x86-64", "NASM", "Linux"],
    repositorio: "https://github.com/MrTicos/torre-hanoi-assembly",
  },
  {
    nome: "SafeCrack Pro",
    disciplina: "Projeto de lógica digital",
    descricao: "Jogo de cofre eletrônico implementado em uma FPGA DE2-115, com botões físicos, displays de sete segmentos e LEDs para indicar o resultado.",
    tecnologias: ["SystemVerilog", "FPGA"],
    repositorio: "https://github.com/MrTicos/Cofre-Eletronico-em-FPGA",
  },
  {
    nome: "PacIP",
    disciplina: "Introdução à Programação · 2026.1",
    imagem: "imgComum.png",
    alt: "Captura de tela do jogo PacIP",
    descricao: "Releitura do clássico Pac-Man desenvolvida em Python com Pygame. Contribuí com os sprites e a classe que implementa os itens coletáveis.",
    tecnologias: ["Python", "Pygame"],
    repositorio: "https://github.com/ericsalmeida/projetoIP",
  },
  {
    nome: "SPOT",
    disciplina: "Concepção de Artefatos Digitais · 2026.1",
    imagem: "Spot.png",
    alt: "Captura de tela do sistema SPOT",
    descricao: "Sistema para acompanhar empresas ativas e inativas no Recife e identificar oportunidades para novos negócios.",
    tecnologias: ["Python", "Análise de Dados", "Vercel"],
  },
];

export function Portfolio() {
  return (
    <section className="section" id="projetos" aria-labelledby="titulo-projetos">
      <h2 id="titulo-projetos">Projetos acadêmicos</h2>
      <div className="project-grid">
        {projetos.map((projeto) => (
          <article className="project" key={projeto.nome}>
            {projeto.imagem && <img className="project-image" src={import.meta.env.BASE_URL + projeto.imagem} alt={projeto.alt} loading="lazy" />}
            <div className="project-body">
              <p className="eyebrow">{projeto.disciplina}</p>
              <h3>{projeto.nome}</h3>
              <p>{projeto.descricao}</p>
              <ul className="tags" aria-label="Tecnologias">
                {projeto.tecnologias.map((tecnologia) => <li key={tecnologia}>{tecnologia}</li>)}
              </ul>
              {projeto.repositorio && <a href={projeto.repositorio}>Ver código do {projeto.nome} ↗</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
