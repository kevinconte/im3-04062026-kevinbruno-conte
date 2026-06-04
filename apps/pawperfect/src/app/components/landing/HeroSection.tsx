export function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__inner">
        <div className="hero__content">
          <h1 className="hero__title">
            Trova il compagno<br />perfetto per te
          </h1>
          <p className="hero__subtitle">
            PawPerfect ti aiuta a trovare il cane ideale in base al tuo stile di
            vita, le tue abitudini e il tuo ambiente. Rispondi a un breve
            sondaggio e scopri il match perfetto.
          </p>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__orb hero__orb--main">🐶</div>
          <div className="hero__orb hero__orb--secondary">🐾</div>
        </div>
      </div>
    </section>
  );
}
