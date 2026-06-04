import { Link } from 'react-router-dom';

export function CtaSection() {
  return (
    <section id="cta" className="cta-split">
      {/* Utenti */}
      <div className="cta-split__panel cta-split__panel--user">
        <div className="cta-split__content">
          <span className="cta-split__icon">🐶</span>
          <h2 className="cta-split__title">Pronto a trovare il tuo compagno?</h2>
          <p className="cta-split__text">
            Registrati gratuitamente e scopri quale cane è perfetto per te.
          </p>
          <div className="cta-split__actions">
            <Link to="/register" className="btn btn--primary btn--large hero__btn">
              Registrati ora
            </Link>
            <Link to="/login" className="btn btn--ghost btn--large hero__btn">
              Hai già un account? Accedi
            </Link>
          </div>
        </div>
      </div>

      {/* Canili */}
      <div className="cta-split__panel cta-split__panel--shelter">
        <div className="cta-split__content">
          <span className="cta-split__icon">🏠</span>
          <h2 className="cta-split__title">Sei un canile o un rifugio?</h2>
          <p className="cta-split__text">
            Collabora con PawPerfect per dare più visibilità ai tuoi ospiti e
            trovare famiglie davvero compatibili. Insieme possiamo ridurre i
            ritorni e svuotare le gabbie.
          </p>
          <div className="cta-split__actions">
            <a href="mailto:kevininf2005@gmail.com" className="btn btn--primary btn--large hero__btn">
              Contattaci
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
