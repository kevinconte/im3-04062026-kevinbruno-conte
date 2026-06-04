import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { createDog, deleteDog, getDogs, updateDog, uploadDogImage } from '../services/api';
import { DogCard } from '../components/DogCard';
import type { DogDTO, DogSize, DogStatus } from '../types';

const SIZES: DogSize[] = ['XS', 'S', 'M', 'L', 'XL'];
const STATUSES: { value: DogStatus; label: string }[] = [
  { value: 'AVAILABLE', label: 'Disponibile' },
  { value: 'TEMPORARILY_UNAVAILABLE', label: 'Al momento non disponibile' },
  { value: 'ADOPTED', label: 'Adottato' },
];

interface DogForm {
  canile: string;
  nome: string;
  razza: string;
  eta: number;
  taglia: DogSize;
  carattere: string;
  bambiniOk: boolean;
  animaliOk: boolean;
  esperienzaRequired: boolean;
  hoursNeeded: number;
  stato: DogStatus;
}

const INITIAL_FORM: DogForm = {
  canile: '',
  nome: '',
  razza: '',
  eta: 1,
  taglia: 'M',
  carattere: '',
  bambiniOk: false,
  animaliOk: false,
  esperienzaRequired: false,
  hoursNeeded: 2,
  stato: 'AVAILABLE',
};

export function AdminPage() {
  const { email, password, signOut } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState<DogForm>(INITIAL_FORM);
  const [dogs, setDogs] = useState<DogDTO[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    getDogs(email, password)
      .then(setDogs)
      .catch(() => {/* ignore */});
  }, [email, password]);

  function set<K extends keyof DogForm>(key: K, value: DogForm[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      let saved: DogDTO;
      if (editingId !== null) {
        saved = await updateDog(editingId, form, email, password);
      } else {
        saved = await createDog(form, email, password);
      }
      if (imageFile) {
        saved = await uploadDogImage(saved.id, imageFile, email, password);
      }
      if (editingId !== null) {
        setDogs((prev) => prev.map((d) => (d.id === editingId ? saved : d)));
        setEditingId(null);
        setForm(INITIAL_FORM);
        setSuccess(`"${saved.nome}" modificato con successo!`);
      } else {
        setDogs((prev) => [saved, ...prev]);
        setForm(INITIAL_FORM);
        setSuccess(`"${saved.nome}" aggiunto con successo!`);
      }
      setImageFile(null);
      setImagePreview(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Errore nel salvataggio');
    } finally {
      setLoading(false);
    }
  }

  function handleEdit(dog: DogDTO) {
    setEditingId(dog.id);
    setForm({
      canile: dog.canile ?? '',
      nome: dog.nome,
      razza: dog.razza,
      eta: dog.eta,
      taglia: dog.taglia,
      carattere: dog.carattere,
      bambiniOk: dog.bambiniOk,
      animaliOk: dog.animaliOk,
      esperienzaRequired: dog.esperienzaRequired,
      hoursNeeded: dog.hoursNeeded,
      stato: dog.stato,
    });
    setImageFile(null);
    setImagePreview(null);
    setError('');
    setSuccess('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setImageFile(file);
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    } else {
      setImagePreview(null);
    }
  }

  async function handleDelete(dog: DogDTO) {
    if (!confirm(`Sei sicuro di voler eliminare "${dog.nome}"?`)) return;
    try {
      await deleteDog(dog.id, email, password);
      setDogs((prev) => prev.filter((d) => d.id !== dog.id));
      if (editingId === dog.id) {
        setEditingId(null);
        setForm(INITIAL_FORM);
        setImageFile(null);
        setImagePreview(null);
      }
      setSuccess(`"${dog.nome}" eliminato con successo!`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Errore nell'eliminazione");
    }
  }

  function handleCancelEdit() {
    setEditingId(null);
    setForm(INITIAL_FORM);
    setImageFile(null);
    setImagePreview(null);
    setError('');
    setSuccess('');
  }

  return (
    <div className="page">
      <header className="admin-header">
        <div className="logo">🐾 PawPerfect — Admin</div>
        <div className="results-actions">
          <button className="btn btn--ghost" onClick={signOut}>Esci</button>
        </div>
      </header>

      <section className="admin-form-section">
        <h2>{editingId !== null ? 'Modifica cane' : 'Aggiungi un nuovo cane'}</h2>
        <form onSubmit={handleSubmit} className="admin-form">
          <div className="form__group">
            <label>Canile di provenienza</label>
            <input value={form.canile} onChange={(e) => set('canile', e.target.value)} required placeholder="Nome del canile" />
          </div>

          <div className="form__row">
            <div className="form__group">
              <label>Nome</label>
              <input value={form.nome} onChange={(e) => set('nome', e.target.value)} required />
            </div>
            <div className="form__group">
              <label>Razza</label>
              <input value={form.razza} onChange={(e) => set('razza', e.target.value)} required />
            </div>
          </div>

          <div className="form__row">
            <div className="form__group">
              <label>Eta (anni)</label>
              <input type="number" min={0} max={30} value={form.eta} onChange={(e) => set('eta', Number(e.target.value))} required />
            </div>
            <div className="form__group">
              <label>Taglia</label>
              <select value={form.taglia} onChange={(e) => set('taglia', e.target.value as DogSize)} className="admin-select">
                {SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="form__group">
            <label>Stato</label>
            <select value={form.stato} onChange={(e) => set('stato', e.target.value as DogStatus)} className="admin-select">
              {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>

          <div className="form__group">
            <label>Carattere</label>
            <textarea
              value={form.carattere}
              onChange={(e) => set('carattere', e.target.value)}
              rows={3}
              required
              minLength={10}
              className="admin-textarea"
              placeholder="Descrivi il carattere del cane (min 10 caratteri)"
            />
          </div>

          <div className="form__group">
            <label>Ore giornaliere necessarie: {form.hoursNeeded}</label>
            <input type="range" min={0} max={8} value={form.hoursNeeded} onChange={(e) => set('hoursNeeded', Number(e.target.value))} />
          </div>

          <div className="form__group">
            <label>Foto del cane</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="admin-file-input"
            />
            {imagePreview && (
              <img src={imagePreview} alt="Anteprima" className="admin-image-preview" />
            )}
            {!imagePreview && editingId !== null && (() => {
              const editingDog = dogs.find((d) => d.id === editingId);
              return editingDog?.imageUrl ? (
                <img src={editingDog.imageUrl} alt="Foto attuale" className="admin-image-preview" />
              ) : null;
            })()}
          </div>

          <div className="admin-checks">
            <label className="admin-check">
              <input type="checkbox" checked={form.bambiniOk} onChange={(e) => set('bambiniOk', e.target.checked)} />
              Adatto ai bambini
            </label>
            <label className="admin-check">
              <input type="checkbox" checked={form.animaliOk} onChange={(e) => set('animaliOk', e.target.checked)} />
              Adatto con altri animali
            </label>
            <label className="admin-check">
              <input type="checkbox" checked={form.esperienzaRequired} onChange={(e) => set('esperienzaRequired', e.target.checked)} />
              Richiede esperienza
            </label>
          </div>

          {error && <p className="form__error">{error}</p>}
          {success && <p className="admin-success">{success}</p>}

          <div className="admin-form-actions">
            <button type="submit" className="btn btn--primary btn--large" disabled={loading}>
              {loading ? 'Salvataggio...' : editingId !== null ? 'Salva modifiche' : 'Aggiungi cane'}
            </button>
            {editingId !== null && (
              <button type="button" className="btn btn--ghost btn--large" onClick={handleCancelEdit}>
                Annulla
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="results-section" style={{ marginTop: '2rem' }}>
        <h2>Cani nel sistema ({dogs.length})</h2>
        {dogs.length === 0 && <p className="status-msg">Nessun cane ancora inserito.</p>}
        <div className="dog-grid">
          {dogs.map((dog) => (
            <div key={dog.id} className="dog-card-wrapper">
              <DogCard dog={dog} />
              <div className="dog-card-actions">
                <button
                  className="btn btn--ghost btn--edit"
                  onClick={() => handleEdit(dog)}
                >
                  Modifica
                </button>
                <button
                  className="btn btn--danger btn--edit"
                  onClick={() => handleDelete(dog)}
                >
                  Elimina
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
