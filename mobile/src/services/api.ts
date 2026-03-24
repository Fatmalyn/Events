const API_URL = 'http://10.0.2.2:3002/api'; // Android emulator
// const API_URL = 'http://localhost:3002/api'; // iOS simulator

export interface Event {
  id: number;
  title: string;
  description: string | null;
  date: string;
  location: string;
  createdAt: string;
}

export interface Client {
  id: number;
  name: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  client: Client;
}

let authToken: string | null = null;

export const setToken = (token: string | null) => {
  authToken = token;
};

const headers = (withAuth = false): Record<string, string> => {
  const h: Record<string, string> = { 'Content-Type': 'application/json' };
  if (withAuth && authToken) {
    h['Authorization'] = `Bearer ${authToken}`;
  }
  return h;
};

export async function signup(name: string, email: string, password: string): Promise<AuthResponse> {
  const res = await fetch(`${API_URL}/auth/signup`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ name, email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erreur inscription');
  return data;
}

export async function signin(email: string, password: string): Promise<AuthResponse> {
  const res = await fetch(`${API_URL}/auth/signin`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erreur connexion');
  return data;
}

export async function fetchEvents(): Promise<Event[]> {
  const res = await fetch(`${API_URL}/events`);
  if (!res.ok) throw new Error('Erreur chargement événements');
  return res.json();
}

export async function registerToEvent(eventId: number): Promise<{ message: string }> {
  const res = await fetch(`${API_URL}/events/${eventId}/register`, {
    method: 'POST',
    headers: headers(true),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Erreur d'inscription");
  return data;
}

export async function getEventRegistrations(eventId: number): Promise<Client[]> {
  const res = await fetch(`${API_URL}/events/${eventId}/registrations`);
  if (!res.ok) throw new Error('Erreur chargement inscriptions');
  return res.json();
}
