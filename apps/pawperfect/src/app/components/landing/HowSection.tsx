import { useReveal } from '../../hooks/useReveal';

export function HowSection() {
  const ref = useReveal<HTMLDivElement>('.htimeline__item');

  return (
    <section className="section section--how" id="come-funziona">
      <div className="section__inner">
        <h2 className="section__title">Come funziona</h2>
        <p className="section__subtitle">Tre semplici passaggi</p>

        <div className="htimeline" ref={ref}>
          <div className="htimeline__line" />

          <div className="htimeline__items">
            <div className="htimeline__item reveal-up">
              <div className="htimeline__dot">🔐</div>
              <div className="htimeline__card">
                <span className="timeline__label">Passo 1</span>
                <h3 className="timeline__heading">Registrati</h3>
                <p className="timeline__text">
                  Crea il tuo account gratuito in pochi secondi.
                </p>
              </div>
            </div>

            <div className="htimeline__item reveal-up">
              <div className="htimeline__dot">📝</div>
              <div className="htimeline__card">
                <span className="timeline__label">Passo 2</span>
                <h3 className="timeline__heading">Compila il sondaggio</h3>
                <p className="timeline__text">
                  Rispondi a 8 domande sul tuo stile di vita, spazio e tempo
                  disponibile.
                </p>
              </div>
            </div>

            <div className="htimeline__item reveal-up">
              <div className="htimeline__dot">❤️</div>
              <div className="htimeline__card">
                <span className="timeline__label">Passo 3</span>
                <h3 className="timeline__heading">Scopri il tuo match</h3>
                <p className="timeline__text">
                  L'algoritmo ti mostrerà i cani più compatibili con te,
                  ordinati per affinità.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
