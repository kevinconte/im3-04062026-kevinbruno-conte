import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HeroSection } from '../components/landing/HeroSection';
import { StorySection } from '../components/landing/StorySection';
import { HowSection } from '../components/landing/HowSection';
import { TestimonialsSection } from '../components/landing/TestimonialsSection';
import { CtaSection } from '../components/landing/CtaSection';
import { DogCard } from '../components/DogCard';
import { getDogsPublic } from '../services/api';
import type { DogDTO } from '../types';

export function LandingPage() {
  const [dogs, setDogs] = useState<DogDTO[]>([]);

  useEffect(() => {
    getDogsPublic()
      .then((data) => setDogs(data.filter((d) => d.stato === 'AVAILABLE').slice(0, 8)))
      .catch(() => { });
  }, []);

  return (
    <div className="landing">
      <nav className="landing__nav">
        <div className="landing__nav-inner">
          <div className="logo">🐾 PawPerfect</div>
          <div className="landing__nav-links">
            <a href="#storia" className="landing__link">La nostra storia</a>
            <a href="#come-funziona" className="landing__link">Come funziona</a>
            <a href="#testimonianze" className="landing__link">Testimonianze</a>
            <Link to="/assistenza" className="landing__link">Assistenza</Link>
            <Link to="/login" className="btn btn--primary btn--sm landing__login-btn">Accedi</Link>
          </div>
        </div>
      </nav>

      <HeroSection />
      <StorySection />
      <HowSection />

      {dogs.length > 0 && (
        <section className="landing-preview">
          <div className="landing-preview__inner">
            <div className="landing-preview__left">
              <h2 className="landing-preview__title">Alcuni dei nostri ospiti</h2>
              <p className="landing-preview__subtitle">
                Questi sono solo alcuni dei cani che aspettano una famiglia. Registrati per scoprire qual è il più compatibile con te.
              </p>
              <button
                className="btn btn--primary landing-preview__cta"
                onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Registrati per trovare il tuo cane
              </button>
            </div>
            <div className="landing-preview__right">
              <div className="landing-preview__track">
                {dogs.map((dog) => (
                  <div key={dog.id} className="landing-preview__card">
                    <DogCard dog={dog} />
                  </div>
                ))}
                {dogs.map((dog) => (
                  <div key={`dup-${dog.id}`} className="landing-preview__card" aria-hidden>
                    <DogCard dog={dog} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <TestimonialsSection />
      <CtaSection />

      <footer className="landing-footer">
        <p>&copy; 2026 PawPerfect — Tutti i diritti riservati.</p>
        <p className="landing-footer__dev">
          Sviluppato da <strong>Kevin Bruno Conte</strong>
        </p>
      </footer>
    </div>
  );
}
