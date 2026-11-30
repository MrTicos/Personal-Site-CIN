const ferramentas = ["Python", "C++", "JavaScript", "HTML", "CSS", "React", "Pygame", "Git", "GitHub", "Vite"];

export function Sobre() {
  return (
    <section className="section about" id="sobre" aria-labelledby="titulo-sobre">
      <div>
        <h2 id="titulo-sobre">Sobre mim</h2>
        <p>
          Curso Sistemas de Informação no Centro de Informática da UFPE. Gosto
          de aprender com projetos do centro e tenho interesse em monitorias e
          outras atividades acadêmicas.
        </p>
        <p>
          Quero atuar em cibersegurança, com foco em segurança de dados.
          Também me interesso por arquitetura de sistemas e engenharia de
          dados em grande escala.
        </p>
      </div>
      <div>
        <h3>Tecnologias e ferramentas</h3>
        <ul className="tags">
          {ferramentas.map((ferramenta) => <li key={ferramenta}>{ferramenta}</li>)}
        </ul>
      </div>
    </section>
  );
}
