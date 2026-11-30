export function Navbar() {
  return (
    <header className="site-header">
      <nav className="container navbar" aria-label="Navegação principal">
        <a className="wordmark" href="#inicio">Thiago<span>.</span></a>
        <div className="links">
          <a href="#projetos">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </div>
      </nav>
    </header>
  );
}
