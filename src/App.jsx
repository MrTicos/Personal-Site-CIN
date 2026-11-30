import { Home } from "./pages/home";
import { Sobre } from "./pages/sobre";
import { Portfolio } from "./pages/portfolio";
import { Navbar } from "./navbar";
import "./index.css";

export function App() {
  return (
    <>
      <a className="skip" href="#inicio">Pular para o conteúdo</a>
      <Navbar />
      <main className="container">
        <Home />
        <Portfolio />
        <Sobre />
      </main>
      <footer className="container footer" id="contato">
        <div>
          <h2>Contato</h2>
          <a href="mailto:tsf3@cin.ufpe.br">tsf3@cin.ufpe.br</a>
        </div>
        <a href="https://github.com/MrTicos">GitHub ↗</a>
      </footer>
    </>
  );
}
