export type Roles = 'USER' | 'ADMIN';
export type DogSize = 'XS' | 'S' | 'M' | 'L' | 'XL';
export type DogStatus = 'AVAILABLE' | 'TEMPORARILY_UNAVAILABLE' | 'ADOPTED';

export interface UserDTO {
  id: number;
  name: string;
  surname: string;
  email: string;
  role: Roles;
}

export interface RegisterRequestDTO {
  name: string;
  surname: string;
  email: string;
  password: string;
  role: Roles;
}

export interface DogDTO {
  id: number;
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
  imageUrl?: string;
}

export interface SurveyDTO {
  id: number;
  userId: number;
  createdAt: string;
}

export interface SurveyAnswers {
  spazioAbitativo: 'appartamento' | 'casa_senza_giardino' | 'casa_con_giardino';
  tempoGiornaliero: number;
  stileDiVita: 'sedentario' | 'moderato' | 'attivo';
  esperienzaAnimali: 'nessuna' | 'poca' | 'buona';
  bambini: boolean;
  altriAnimali: boolean;
  tempoFuoriCasa: number;
  disponibilitaEducazione: 'bassa' | 'media' | 'alta';
}
