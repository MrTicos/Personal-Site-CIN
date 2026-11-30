const projetos = [
  {
    nome: "PacIP",
    disciplina: "Introdução à Programação",
    imagem: "imgComum.png",
    alt: "Captura de tela do jogo PacIP",
    descricao: "Releitura do clássico Pac-Man desenvolvida em Python com Pygame.",
    tecnologias: ["Python", "Pygame"],
    repositorio: "https://github.com/ericsalmeida/projetoIP",
  },
  {
    nome: "SPOT",
    disciplina: "Concepção de Artefatos Digitais",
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
            <img className="project-image" src={import.meta.env.BASE_URL + projeto.imagem} alt={projeto.alt} loading="lazy" />
            <div className="project-body">
              <p className="eyebrow">{projeto.disciplina} · 2026.1</p>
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
