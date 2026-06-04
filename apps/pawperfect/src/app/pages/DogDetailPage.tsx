import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getDogsPublic } from '../services/api';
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

export function DogDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [dog, setDog] = useState<DogDTO | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDogsPublic()
      .then((dogs) => {
        const found = dogs.find((d) => d.id === Number(id));
        setDog(found ?? null);
      })
      .catch(() => setDog(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="page"><p className="status-msg">Caricamento...</p></div>;
  if (!dog) return <div className="page"><p className="status-msg">Cane non trovato.</p></div>;

  return (
    <div className="page dog-detail">
      <button className="btn btn--ghost" onClick={() => navigate(-1)}>
        ← Torna indietro
      </button>

      <div className="dog-detail__card">
        {dog.imageUrl && (
          <div className="dog-detail__image">
            <img src={dog.imageUrl} alt={dog.nome} />
          </div>
        )}

        <div className="dog-detail__body">
          <div className="dog-detail__header">
            <h1 className="dog-detail__name">{dog.nome}</h1>
            <span className={`tag ${STATUS_CLASS[dog.stato]}`}>{STATUS_LABEL[dog.stato]}</span>
          </div>

          <p className="dog-detail__breed">{dog.razza}</p>
          {dog.canile && <p className="dog-detail__shelter">Canile: {dog.canile}</p>}

          <div className="dog-detail__stats">
            <div className="dog-detail__stat">
              <span className="dog-detail__stat-label">Eta</span>
              <span className="dog-detail__stat-value">{dog.eta} {dog.eta === 1 ? 'anno' : 'anni'}</span>
            </div>
            <div className="dog-detail__stat">
              <span className="dog-detail__stat-label">Taglia</span>
              <span className="dog-detail__stat-value">{SIZE_LABEL[dog.taglia]}</span>
            </div>
            <div className="dog-detail__stat">
              <span className="dog-detail__stat-label">Ore giornaliere</span>
              <span className="dog-detail__stat-value">{dog.hoursNeeded}h/giorno</span>
            </div>
          </div>

          <div className="dog-detail__section">
            <h3>Carattere</h3>
            <p>{dog.carattere}</p>
          </div>

          <div className="dog-detail__tags">
            {dog.bambiniOk && <span className="tag tag--ok">Adatto ai bambini</span>}
            {dog.animaliOk && <span className="tag tag--ok">Adatto con altri animali</span>}
            {dog.esperienzaRequired && <span className="tag tag--warn">Richiede esperienza</span>}
            {!dog.esperienzaRequired && <span className="tag tag--ok">Adatto a principianti</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
