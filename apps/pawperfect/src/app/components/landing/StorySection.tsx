import { useReveal } from '../../hooks/useReveal';

export function StorySection() {
  const ref = useReveal<HTMLDivElement>('.timeline__item');

  return (
    <section className="section section--alt" id="storia">
      <div className="section__inner">
        <h2 className="section__title">La nostra storia</h2>
        <p className="section__subtitle">Come è nato PawPerfect</p>

        <div className="timeline" ref={ref}>
          <div className="timeline__line" />

          <div className="timeline__item reveal-up">
            <div className="timeline__dot">💔</div>
            <div className="timeline__card">
              <span className="timeline__label">Il problema</span>
              <h3 className="timeline__heading">
                Cani abbandonati che nessuno sceglie
              </h3>
              <p className="timeline__text">
                Ogni anno migliaia di cani vengono abbandonati e finiscono nei
                canili, dove restano mesi o addirittura anni, senza trovare una famiglia.
                Chi adotta spesso lo fa d'impulso, senza valutare il
                proprio stile di vita, e questo porta a un circolo vizioso:
                molti cani vengono riportati indietro poco dopo o addirittura
                riabbandonati.
              </p>
            </div>
          </div>

          <div className="timeline__item timeline__item--right reveal-up">
            <div className="timeline__dot">💡</div>
            <div className="timeline__card">
              <span className="timeline__label">L'idea</span>
              <h3 className="timeline__heading">
                E se il match giusto esistesse già?
              </h3>
              <p className="timeline__text">
                PawPerfect nasce da una domanda semplice: cosa succederebbe se
                ogni persona trovasse il cane davvero adatto a sé? Un
                algoritmo che incrocia le caratteristiche del cane con lo stile
                di vita dell'adottante può ridurre drasticamente le
                incompatibilità — e con esse, gli abbandoni.
              </p>
            </div>
          </div>

          <div className="timeline__item reveal-up">
            <div className="timeline__dot">🎯</div>
            <div className="timeline__card">
              <span className="timeline__label">La missione</span>
              <h3 className="timeline__heading">
                Ogni cane merita una casa per sempre
              </h3>
              <p className="timeline__text">
                La nostra missione è svuotare i canili, non riempirli. Vogliamo
                che ogni adozione sia consapevole e definitiva, così che nessun
                cane debba tornare indietro. Meno ritorni significa più posti
                per chi è ancora in attesa — e più storie a lieto fine.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
