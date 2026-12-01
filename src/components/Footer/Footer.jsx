import "./Footer.css";



import "./Footer.css";

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>Mi Tienda</h2>
          <p>
            Tecnología y accesorios para acompañarte
            en tu día a día.
          </p>
        </div>

        <div className="footer-contact">
          <h3>Contacto</h3>
          <p>📍 Tucumán, Argentina</p>
          <p>✉️ guillermozu@gmail.com</p>
          <p>📞 +54 9 381 5410959</p>
        </div>

        <div className="footer-social">
          <h3>Seguinos</h3>

          <a
            href="https://wa.me/5493810000000"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>

          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noreferrer"
          >
            Facebook
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Mi Tienda. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};
