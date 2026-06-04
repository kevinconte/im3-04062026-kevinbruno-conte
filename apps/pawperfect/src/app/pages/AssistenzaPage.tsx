import { useNavigate } from 'react-router-dom';

export function AssistenzaPage() {
  const navigate = useNavigate();

  return (
    <div className="page assistenza-page">
      <main className="assistenza">
        <div className="assistenza__inner">
          <button className="btn btn--ghost" onClick={() => navigate(-1)}>
            ← Torna indietro
          </button>

          <div className="contact-section assistenza__card">
            <p className="contact-section__icon">&#x2709;</p>
            <h1 className="contact-section__title">Assistenza</h1>
            <p className="contact-section__text">
              Stai riscontrando un problema con il tuo account, con il questionario
              o con il processo di adozione? Siamo qui per aiutarti.
            </p>
            <p className="contact-section__text">
              Scrivici a <a href="mailto:assistenza@pawperfect.com" className="contact-section__link">assistenza@pawperfect.com</a> descrivendo
              il tuo problema e ti risponderemo entro 24 ore.
            </p>
          </div>

          <div className="assistenza__faq">
            <h2 className="assistenza__faq-title">Domande frequenti</h2>

            <div className="assistenza__faq-item">
              <h3>Non riesco a completare il questionario</h3>
              <p>Assicurati di aver risposto a tutte le domande. Se il problema persiste, prova a ricaricare la pagina o a svuotare la cache del browser.</p>
            </div>

            <div className="assistenza__faq-item">
              <h3>Non vedo nessun cane compatibile</h3>
              <p>Puo succedere se le tue risposte sono molto restrittive. Prova a rifare il questionario con criteri leggermente diversi.</p>
            </div>

            <div className="assistenza__faq-item">
              <h3>Come funziona il primo incontro?</h3>
              <p>Dopo aver individuato un cane, contattaci via email per fissare un appuntamento presso il canile. L'incontro e gratuito e senza impegno.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
