
import "./page404.css";
import logo from "../assets/TICKETO-LOGO.png";

function Page404() {
  return (
    <main className="error-page">
      <header className="error-header">
        <a href="/" className="error-logo">
          <img src={logo} alt="TICKETO" className="logo-icon" />
          <span>TICKETO</span>
        </a>
      </header>

      <section className="error-content">
        <div className="error-number">404</div>

        <div className="error-decoration">
          <span className="decoration-line"></span>
          <span className="decoration-dot"></span>
          <span className="decoration-line"></span>
        </div>

        <h1>¡Ups! Te perdiste el evento</h1>

        <p>
          Parece que esta página no existe o fue trasladada.
          No te preocupes, todavía hay muchos eventos esperándote.
        </p>

        <a href="/" className="error-button">
          Volver al inicio <span>→</span>
        </a>

        <span className="error-message">
          TICKETO · TU PRÓXIMA EXPERIENCIA COMIENZA AQUÍ
        </span>
      </section>
    </main>
  );
}

export default Page404;
