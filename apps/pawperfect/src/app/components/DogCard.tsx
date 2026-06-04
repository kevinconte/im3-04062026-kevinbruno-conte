import { Link } from 'react-router-dom';
import type { DogDTO, DogStatus } from '../types';

const SIZE_LABEL: Record<string, string> = {
  XS: 'Extra piccolo',
  S: 'Piccolo',
  M: 'Medio',
  L: 'Grande',
  XL: 'Extra grande',
};

const STATUS_LABEL: Record<DogStatus, string> = {
  AVAILABLE: 'Disponibile',
  TEMPORARILY_UNAVAILABLE: 'Al momento non disponibile',
  ADOPTED: 'Adottato',
};

const STATUS_CLASS: Record<DogStatus, string> = {
  AVAILABLE: 'tag--ok',
  TEMPORARILY_UNAVAILABLE: 'tag--warn',
  ADOPTED: 'tag--adopted',
};

interface Props {
  dog: DogDTO;
  score?: number;
}

export function DogCard({ dog, score }: Props) {
  return (
    <Link to={`/dog/${dog.id}`} className="dog-card dog-card--link">
      {dog.imageUrl && (
        <div className="dog-card__image">
          <img src={dog.imageUrl} alt={dog.nome} />
        </div>
      )}
      {score !== undefined && (
        <div className="dog-card__score">{score}% compatibile</div>
      )}
      <div className="dog-card__header">
        <span className="dog-card__name">{dog.nome}</span>
        <span className="dog-card__breed">{dog.razza}</span>
        <span className={`tag ${STATUS_CLASS[dog.stato]}`}>{STATUS_LABEL[dog.stato]}</span>
      </div>
      {dog.canile && <div className="dog-card__shelter">Canile: {dog.canile}</div>}
      <div className="dog-card__info">
        <span>{dog.eta} {dog.eta === 1 ? 'anno' : 'anni'}</span>
        <span>{SIZE_LABEL[dog.taglia]}</span>
        <span>{dog.hoursNeeded}h/giorno</span>
      </div>
      <p className="dog-card__character">{dog.carattere}</p>
      <div className="dog-card__tags">
        {dog.bambiniOk && <span className="tag tag--ok">✓ Bambini</span>}
        {dog.animaliOk && <span className="tag tag--ok">✓ Altri animali</span>}
        {dog.esperienzaRequired && (
          <span className="tag tag--warn">Esperienza richiesta</span>
        )}
      </div>
    </Link>
  );
}
