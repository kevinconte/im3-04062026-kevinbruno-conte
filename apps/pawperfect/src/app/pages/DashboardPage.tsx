import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Header } from '../components/Header';
import { getDogs } from '../services/api';
import { DogCard } from '../components/DogCard';
import type { DogDTO, SurveyAnswers } from '../types';

const SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL'];

function computeScore(dog: DogDTO, answers: SurveyAnswers): number {
  let score = 100;
  if (answers.bambini && !dog.bambiniOk) score -= 40;
  if (answers.altriAnimali && !dog.animaliOk) score -= 40;
  const hasExperience = answers.esperienzaAnimali === 'buona';
  const canLearn = answers.disponibilitaEducazione === 'alta';
  if (dog.esperienzaRequired && !hasExperience && !canLearn) score -= 35;
  const availableTime = Math.max(0, answers.tempoGiornaliero);
  if (dog.hoursNeeded > availableTime + 1) score -= 25;
  else if (dog.hoursNeeded > availableTime) score -= 10;
  const sizeIndex = SIZE_ORDER.indexOf(dog.taglia);
  if (answers.spazioAbitativo === 'appartamento' && sizeIndex > 1) score -= 20;
  if (answers.spazioAbitativo === 'casa_senza_giardino' && sizeIndex > 2) score -= 10;
  if (answers.stileDiVita === 'sedentario' && dog.hoursNeeded >= 4) score -= 15;
  if (answers.stileDiVita === 'attivo' && dog.hoursNeeded < 2) score -= 5;
  return Math.max(0, score);
}

export function DashboardPage() {
  const { user, email, password } = useAuth();
  const navigate = useNavigate();

  function loadAnswers(): SurveyAnswers | null {
    if (!user) return null;
    try {
      const raw = localStorage.getItem(`pawperfect_answers_${user.id}`);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  const [answers] = useState<SurveyAnswers | null>(loadAnswers);
  const [dogs, setDogs] = useState<DogDTO[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!answers) return;
    setLoading(true);
    getDogs(email, password)
      .then((data) => setDogs(data.filter((d) => d.stato === 'AVAILABLE')))
      .catch(() => setDogs([]))
      .finally(() => setLoading(false));
  }, [answers, email, password]);

  const scored = answers
    ? dogs
        .map((dog) => ({ dog, score: computeScore(dog, answers) }))
        .sort((a, b) => b.score - a.score)
        .filter((x) => x.score >= 40)
    : [];

  return (
    <div className="dashboard">
      <Header />

      <main className="welcome">
        <div className="welcome__inner">
          <p className="welcome__eyebrow">Ciao</p>
          <h1 className="welcome__title">
            {user?.name} {user?.surname}
          </h1>
          <p className="welcome__text">
            Benvenuto su PawPerfect. Compila il sondaggio per trovare il cane
            perfetto per il tuo stile di vita, oppure dai un'occhiata ai
            risultati se l'hai già completato.
          </p>
          <div className="welcome__actions">
            <button
              className="btn btn--primary btn--large"
              onClick={() => navigate('/survey')}
            >
              {answers ? 'Rifai il sondaggio' : 'Compila il sondaggio'}
            </button>
          </div>
        </div>
      </main>

      {answers && (
        <section className="dash-dogs">
          <div className="dash-dogs__inner">
            <h2 className="dash-dogs__title">I tuoi cani compatibili</h2>
            <p className="dash-dogs__subtitle">
              In base alle risposte del tuo ultimo sondaggio
            </p>

            {loading && <p className="status-msg">Ricerca cani in corso...</p>}

            {!loading && scored.length === 0 && (
              <p className="status-msg">
                Nessun cane compatibile trovato. Prova a rifare il sondaggio.
              </p>
            )}

            {!loading && scored.length > 0 && (
              <div className="dog-grid">
                {scored.map(({ dog, score }) => (
                  <DogCard key={dog.id} dog={dog} score={score} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <section className="contact-section">
        <div className="contact-section__inner">
          <p className="contact-section__icon">&#x2709;</p>
          <h2 className="contact-section__title">Prenota il primo incontro</h2>
          <p className="contact-section__text">
            Hai trovato un cane che ti ha colpito? Contattaci per fissare un appuntamento
            e incontrarlo di persona. Scrivici a <a href="mailto:info@pawperfect.com" className="contact-section__link">info@pawperfect.com</a> e
            organizzeremo tutto noi.
          </p>
        </div>
      </section>

      <footer className="landing-footer">
        <p>&copy; 2026 PawPerfect — Adozioni consapevoli per tutti.</p>
      </footer>
    </div>
  );
}
