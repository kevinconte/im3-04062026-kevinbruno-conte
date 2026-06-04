import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getDogs } from '../services/api';
import { DogCard } from '../components/DogCard';
import type { DogDTO, SurveyAnswers } from '../types';

const SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL'];

function computeScore(dog: DogDTO, answers: SurveyAnswers): number {
  let score = 100;

  // Bambini: requisito forte
  if (answers.bambini && !dog.bambiniOk) score -= 40;

  // Altri animali: requisito forte
  if (answers.altriAnimali && !dog.animaliOk) score -= 40;

  // Esperienza: requisito forte
  const hasExperience = answers.esperienzaAnimali === 'buona';
  const canLearn = answers.disponibilitaEducazione === 'alta';
  if (dog.esperienzaRequired && !hasExperience && !canLearn) score -= 35;

  // Tempo disponibile vs ore necessarie al cane
  const availableTime = Math.max(0, answers.tempoGiornaliero);
  if (dog.hoursNeeded > availableTime + 1) score -= 25;
  else if (dog.hoursNeeded > availableTime) score -= 10;

  // Spazio abitativo vs taglia
  const sizeIndex = SIZE_ORDER.indexOf(dog.taglia);
  if (answers.spazioAbitativo === 'appartamento' && sizeIndex > 1) score -= 20;
  if (answers.spazioAbitativo === 'casa_senza_giardino' && sizeIndex > 2) score -= 10;

  // Stile di vita: cani con hoursNeeded alto si abbinano a stile attivo
  if (answers.stileDiVita === 'sedentario' && dog.hoursNeeded >= 4) score -= 15;
  if (answers.stileDiVita === 'attivo' && dog.hoursNeeded < 2) score -= 5;

  return Math.max(0, score);
}

export function ResultsPage() {
  const { user, email, password } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  function loadAnswers(): SurveyAnswers | null {
    if (!user) return null;
    try {
      const raw = localStorage.getItem(`pawperfect_answers_${user.id}`);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  const answers = (location.state?.answers as SurveyAnswers | undefined) ?? loadAnswers();

  const [dogs, setDogs] = useState<DogDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!answers) {
      navigate('/survey');
      return;
    }
    getDogs(email, password)
      .then((data) => setDogs(data.filter((d) => d.stato === 'AVAILABLE')))
      .catch(() => setError('Impossibile caricare i cani. Riprova.'))
      .finally(() => setLoading(false));
  }, [email, password, answers, navigate]);

  const scored = dogs
    .map((dog) => ({ dog, score: computeScore(dog, answers!) }))
    .sort((a, b) => b.score - a.score);

  const compatible = scored.filter((x) => x.score >= 50);

  return (
    <div className="page">
      <header className="results-header">
        <div className="logo">🐾 PawPerfect</div>
        <h1>I tuoi abbinamenti</h1>
        <div className="results-actions">
          <button className="btn btn--ghost" onClick={() => navigate('/survey')}>
            ← Rifare il questionario
          </button>
          <button className="btn btn--ghost" onClick={() => navigate('/dashboard')}>
            Torna alla tua pagina personale
          </button>
        </div>
      </header>

      {loading && <p className="status-msg">Ricerca cani in corso…</p>}
      {error && <p className="form__error">{error}</p>}

      {!loading && !error && dogs.length === 0 && (
        <p className="status-msg">Nessun cane disponibile al momento.</p>
      )}

      {!loading && !error && dogs.length > 0 && compatible.length === 0 && (
        <section className="results-section">
          <p className="status-msg">
            Nessun cane compatibile con il tuo profilo. Prova a rifare il sondaggio con risposte diverse.
          </p>
        </section>
      )}

      {!loading && compatible.length > 0 && (
        <section className="results-section">
          <h2>Cani compatibili con te</h2>
          <div className="dog-grid">
            {compatible.map(({ dog, score }) => (
              <DogCard key={dog.id} dog={dog} score={score} />
            ))}
          </div>
        </section>
      )}

      <section className="contact-section">
        <p className="contact-section__icon">&#x2709;</p>
        <h2 className="contact-section__title">Prenota il primo incontro</h2>
        <p className="contact-section__text">
          Hai trovato un cane che ti ha colpito? Contattaci per fissare un appuntamento
          e incontrarlo di persona. Scrivici a <a href="mailto:info@pawperfect.com" className="contact-section__link">info@pawperfect.com</a> e
          organizzeremo tutto noi.
        </p>
      </section>
    </div>
  );
}
