import { useReveal } from '../../hooks/useReveal';

const testimonials = [
  {
    name: 'Giulia R.',
    location: 'Milano',
    dog: 'Luna',
    text: 'Grazie a PawPerfect ho trovato Luna, un meticcio tranquillo perfetto per il mio appartamento. Non potrei essere più felice! Ogni sera ci facciamo una passeggiata al parco e lei è la gioia di tutto il vicinato.',
  },
  {
    name: 'Marco T.',
    location: 'Roma',
    dog: 'Rocky',
    text: 'Pensavo di volere un cane grande, ma il sondaggio mi ha fatto capire che un cane di taglia media era più adatto al mio stile di vita. Aveva ragione! Rocky è il compagno perfetto per le mie corse al mattino.',
  },
  {
    name: 'Sara L.',
    location: 'Firenze',
    dog: 'Birillo',
    text: 'Adottare con consapevolezza fa tutta la differenza. PawPerfect mi ha guidata passo dopo passo, e oggi Birillo è parte della famiglia. I miei figli lo adorano e lui adora loro.',
  },
  {
    name: 'Alessandro D.',
    location: 'Torino',
    dog: 'Nala',
    text: 'Dopo anni di indecisione, PawPerfect mi ha aiutato a capire che tipo di cane faceva al caso mio. Nala è arrivata a casa ed è stato amore a prima vista. Non la cambierei per niente al mondo.',
  },
  {
    name: 'Francesca M.',
    location: 'Bologna',
    dog: 'Briciola',
    text: 'Vivendo da sola in un monolocale pensavo di non poter adottare. Il questionario mi ha consigliato Briciola, una cagnolina piccola e indipendente. Siamo inseparabili da sei mesi!',
  },
  {
    name: 'Luca e Chiara',
    location: 'Napoli',
    dog: 'Zeus',
    text: 'Cercavamo un cane adatto a una famiglia con bambini piccoli. PawPerfect ci ha fatto incontrare Zeus, un labrador dolcissimo che ora è il migliore amico dei nostri figli. Grazie di cuore!',
  },
];

export function TestimonialsSection() {
  const ref = useReveal<HTMLDivElement>('.testimonial');

  return (
    <section className="section section--testimonials" id="testimonianze">
      <div className="section__inner">
        <h2 className="section__title">Cosa dicono di noi</h2>
        <p className="section__subtitle">
          Le storie di chi ha trovato il compagno perfetto
        </p>

        <div className="testimonials" ref={ref}>
          {testimonials.map((t) => (
            <blockquote key={t.name} className="testimonial reveal-up">
              <p className="testimonial__text">"{t.text}"</p>
              <div className="testimonial__footer">
                <span className="testimonial__author">— {t.name}</span>
                <span className="testimonial__meta">{t.location} · {t.dog}</span>
              </div>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
