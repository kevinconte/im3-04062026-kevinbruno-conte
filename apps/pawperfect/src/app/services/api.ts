import type { DogDTO, RegisterRequestDTO, SurveyDTO, UserDTO } from '../types';

// In dev, Vite proxies /api, /dogs, /survey to the backend.
// In production, set VITE_API_URL to the backend origin.
const BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

function basicAuth(email: string, password: string): string {
  return 'Basic ' + btoa(`${email}:${password}`);
}

export async function login(email: string, password: string): Promise<UserDTO> {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Credenziali non valide');
  }
  return res.json();
}

export async function register(data: RegisterRequestDTO): Promise<UserDTO> {
  const res = await fetch(`${BASE_URL}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Errore durante la registrazione');
  }
  return res.json();
}

export async function getDogs(email: string, password: string): Promise<DogDTO[]> {
  const res = await fetch(`${BASE_URL}/dogs`, {
    headers: { Authorization: basicAuth(email, password) },
  });
  if (!res.ok) throw new Error('Errore nel recupero dei cani');
  return res.json();
}

export async function getDogsPublic(): Promise<DogDTO[]> {
  const res = await fetch(`${BASE_URL}/dogs`);
  if (!res.ok) throw new Error('Errore nel recupero dei cani');
  return res.json();
}

export async function createDog(
  dog: Omit<DogDTO, 'id'>,
  email: string,
  password: string,
): Promise<DogDTO> {
  const res = await fetch(`${BASE_URL}/dogs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: basicAuth(email, password),
    },
    body: JSON.stringify(dog),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Errore nella creazione del cane');
  }
  return res.json();
}

export async function updateDog(
  id: number,
  dog: Omit<DogDTO, 'id'>,
  email: string,
  password: string,
): Promise<DogDTO> {
  const res = await fetch(`${BASE_URL}/dogs/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: basicAuth(email, password),
    },
    body: JSON.stringify(dog),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Errore nella modifica del cane');
  }
  return res.json();
}

export async function deleteDog(
  id: number,
  email: string,
  password: string,
): Promise<void> {
  const res = await fetch(`${BASE_URL}/dogs/${id}`, {
    method: 'DELETE',
    headers: { Authorization: basicAuth(email, password) },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Errore nell'eliminazione del cane");
  }
}

export async function uploadDogImage(
  dogId: number,
  file: File,
  email: string,
  password: string,
): Promise<DogDTO> {
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch(`${BASE_URL}/dogs/${dogId}/image`, {
    method: 'POST',
    headers: { Authorization: basicAuth(email, password) },
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Errore nell'upload dell'immagine");
  }
  return res.json();
}

export async function submitSurvey(
  userId: number,
  email: string,
  password: string,
): Promise<void> {
  const res = await fetch(`${BASE_URL}/survey`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: basicAuth(email, password),
    },
    body: JSON.stringify({ userId, createdAt: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error('Errore invio survey');
}

export async function getUserSurveys(
  userId: number,
  email: string,
  password: string,
): Promise<SurveyDTO[]> {
  const res = await fetch(`${BASE_URL}/survey/user/${userId}`, {
    headers: { Authorization: basicAuth(email, password) },
  });
  if (!res.ok) throw new Error('Errore nel recupero delle survey');
  return res.json();
}
