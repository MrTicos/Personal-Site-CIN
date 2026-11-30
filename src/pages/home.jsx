export function Home() {
  return (
    <section className="hero" id="inicio" aria-labelledby="nome">
      <div>
        <p className="eyebrow">Sistemas de Informação · CIn/UFPE</p>
        <h1 id="nome">Thiago Silva<br />França<span>.</span></h1>
        <p className="intro">
          Estudante de Sistemas de Informação com foco em desenvolvimento
          full-stack, do front-end às regras de negócio e ao banco de dados.
        </p>
        <div className="actions">
          <a className="button" href="#projetos">Ver projetos <span aria-hidden="true">↓</span></a>
          <a className="button secondary" href="https://github.com/MrTicos">GitHub ↗</a>
        </div>
      </div>
      <img className="portrait" src={import.meta.env.BASE_URL + "Eu.svg"} alt="" />
    </section>
  );
}
