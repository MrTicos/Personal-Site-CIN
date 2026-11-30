const ferramentas = ["React", "JavaScript", "TypeScript", "Express", "NestJS", "Prisma", "PostgreSQL", "SQLite", "SQL", "Python", "C++", "Git", "Docker"];

export function Sobre() {
  return (
    <section className="section about" id="sobre" aria-labelledby="titulo-sobre">
      <div>
        <h2 id="titulo-sobre">Sobre mim</h2>
        <p>
          Curso Sistemas de Informação no Centro de Informática da UFPE.
          Tenho experiência em projetos acadêmicos em equipe e em atividades
          de extensão, incluindo a Clínica Digital UFPE.
        </p>
        <p>
          Estou aprofundando meus conhecimentos em React, NestJS, Prisma,
          PostgreSQL e SQL. Busco ampliar minha experiência com projetos
          reais e oportunidades de estágio.
        </p>
      </div>
      <div>
        <h3>Tecnologias que uso e estudo</h3>
        <ul className="tags">
          {ferramentas.map((ferramenta) => <li key={ferramenta}>{ferramenta}</li>)}
        </ul>
      </div>
    </section>
  );
}
