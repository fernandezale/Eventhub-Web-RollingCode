
import "./page404.css";

function Page404() {
  return (
    <main className="error-page">
      <header className="error-header">
        <a href="/" className="error-logo">
          <span className="logo-icon">▦</span>
          <span>EventHub AI</span>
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
          EVENTHUB AI · TU PRÓXIMA EXPERIENCIA COMIENZA AQUÍ
        </span>
      </section>
    </main>
  );
}

export default Page404;
