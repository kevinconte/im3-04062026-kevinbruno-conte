import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { submitSurvey } from '../services/api';
import type { SurveyAnswers } from '../types';

const INITIAL: SurveyAnswers = {
  spazioAbitativo: 'appartamento',
  tempoGiornaliero: 2,
  stileDiVita: 'moderato',
  esperienzaAnimali: 'nessuna',
  bambini: false,
  altriAnimali: false,
  tempoFuoriCasa: 8,
  disponibilitaEducazione: 'media',
};

export function SurveyPage() {
  const { user, email, password } = useAuth();
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<SurveyAnswers>(INITIAL);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function set<K extends keyof SurveyAnswers>(key: K, value: SurveyAnswers[K]) {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (user) await submitSurvey(user.id, email, password);
      if (user) localStorage.setItem(`pawperfect_answers_${user.id}`, JSON.stringify(answers));
      navigate('/results', { state: { answers } });
    } catch {
      if (user) localStorage.setItem(`pawperfect_answers_${user.id}`, JSON.stringify(answers));
      navigate('/results', { state: { answers } });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <header className="survey-header">
        <div className="logo">🐾 PawPerfect</div>
        <h1>Troviamo il cane perfetto per te</h1>
        <p>Rispondi a qualche domanda per trovare il compagno ideale</p>
      </header>

      <form onSubmit={handleSubmit} className="survey-form">

        {/* 1 — Spazio abitativo */}
        <fieldset className="survey-section">
          <legend>🏠 Spazio abitativo</legend>
          <div className="option-grid">
            {(
              [
                ['appartamento', 'Appartamento'],
                ['casa_senza_giardino', 'Casa senza giardino'],
                ['casa_con_giardino', 'Casa con giardino'],
              ] as const
            ).map(([val, label]) => (
              <label key={val} className={`option-card ${answers.spazioAbitativo === val ? 'option-card--selected' : ''}`}>
                <input
                  type="radio"
                  name="spazioAbitativo"
                  value={val}
                  checked={answers.spazioAbitativo === val}
                  onChange={() => set('spazioAbitativo', val)}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {/* 2 — Tempo quotidiano */}
        <fieldset className="survey-section">
          <legend>⏰ Tempo quotidiano disponibile per il cane</legend>
          <div className="range-wrapper">
            <input
              type="range"
              min={1}
              max={8}
              value={answers.tempoGiornaliero}
              onChange={(e) => set('tempoGiornaliero', Number(e.target.value))}
            />
            <span className="range-label">
              {answers.tempoGiornaliero} {answers.tempoGiornaliero === 1 ? 'ora' : 'ore'} al giorno
            </span>
          </div>
        </fieldset>

        {/* 3 — Stile di vita */}
        <fieldset className="survey-section">
          <legend>🏃 Stile di vita</legend>
          <div className="option-grid">
            {(
              [
                ['sedentario', 'Sedentario', 'Preferisco stare in casa'],
                ['moderato', 'Moderato', 'Passeggiate regolari'],
                ['attivo', 'Attivo', 'Sport e lunghe uscite'],
              ] as const
            ).map(([val, label, desc]) => (
              <label key={val} className={`option-card ${answers.stileDiVita === val ? 'option-card--selected' : ''}`}>
                <input
                  type="radio"
                  name="stileDiVita"
                  value={val}
                  checked={answers.stileDiVita === val}
                  onChange={() => set('stileDiVita', val)}
                />
                <strong>{label}</strong>
                <small>{desc}</small>
              </label>
            ))}
          </div>
        </fieldset>

        {/* 4 — Esperienza con animali */}
        <fieldset className="survey-section">
          <legend>🐕 Esperienza con animali</legend>
          <div className="option-grid">
            {(
              [
                ['nessuna', 'Nessuna', 'Prima volta con un cane'],
                ['poca', 'Poca', 'Ho avuto animali in passato'],
                ['buona', 'Buona', 'Ho già cani o molta esperienza'],
              ] as const
            ).map(([val, label, desc]) => (
              <label key={val} className={`option-card ${answers.esperienzaAnimali === val ? 'option-card--selected' : ''}`}>
                <input
                  type="radio"
                  name="esperienzaAnimali"
                  value={val}
                  checked={answers.esperienzaAnimali === val}
                  onChange={() => set('esperienzaAnimali', val)}
                />
                <strong>{label}</strong>
                <small>{desc}</small>
              </label>
            ))}
          </div>
        </fieldset>

        {/* 5 — Presenza bambini */}
        <fieldset className="survey-section">
          <legend>👶 Presenza bambini in casa</legend>
          <div className="option-grid option-grid--2">
            {([true, false] as const).map((val) => (
              <label key={String(val)} className={`option-card ${answers.bambini === val ? 'option-card--selected' : ''}`}>
                <input
                  type="radio"
                  name="bambini"
                  checked={answers.bambini === val}
                  onChange={() => set('bambini', val)}
                />
                {val ? 'Sì, ci sono bambini' : 'No, nessun bambino'}
              </label>
            ))}
          </div>
        </fieldset>

        {/* 6 — Presenza altri animali */}
        <fieldset className="survey-section">
          <legend>🐈 Presenza di altri animali domestici</legend>
          <div className="option-grid option-grid--2">
            {([true, false] as const).map((val) => (
              <label key={String(val)} className={`option-card ${answers.altriAnimali === val ? 'option-card--selected' : ''}`}>
                <input
                  type="radio"
                  name="altriAnimali"
                  checked={answers.altriAnimali === val}
                  onChange={() => set('altriAnimali', val)}
                />
                {val ? 'Sì, ho altri animali' : 'No, nessun altro animale'}
              </label>
            ))}
          </div>
        </fieldset>

        {/* 7 — Tempo fuori casa */}
        <fieldset className="survey-section">
          <legend>💼 Tempo fuori casa (lavoro / studio)</legend>
          <div className="range-wrapper">
            <input
              type="range"
              min={0}
              max={12}
              value={answers.tempoFuoriCasa}
              onChange={(e) => set('tempoFuoriCasa', Number(e.target.value))}
            />
            <span className="range-label">
              {answers.tempoFuoriCasa} {answers.tempoFuoriCasa === 1 ? 'ora' : 'ore'} al giorno fuori casa
            </span>
          </div>
        </fieldset>

        {/* 8 — Disponibilità a educare */}
        <fieldset className="survey-section">
          <legend>🎓 Disponibilità ad educare il cane</legend>
          <div className="option-grid">
            {(
              [
                ['bassa', 'Bassa', 'Preferisco un cane già educato'],
                ['media', 'Media', 'Disposto a qualche corso base'],
                ['alta', 'Alta', 'Pronto a dedicarmi all\'addestramento'],
              ] as const
            ).map(([val, label, desc]) => (
              <label key={val} className={`option-card ${answers.disponibilitaEducazione === val ? 'option-card--selected' : ''}`}>
                <input
                  type="radio"
                  name="disponibilitaEducazione"
                  value={val}
                  checked={answers.disponibilitaEducazione === val}
                  onChange={() => set('disponibilitaEducazione', val)}
                />
                <strong>{label}</strong>
                <small>{desc}</small>
              </label>
            ))}
          </div>
        </fieldset>

        {error && <p className="form__error">{error}</p>}

        <button type="submit" className="btn btn--primary btn--large" disabled={loading}>
          {loading ? 'Elaborazione…' : 'Trova il mio cane ideale →'}
        </button>
      </form>
    </div>
  );
}
