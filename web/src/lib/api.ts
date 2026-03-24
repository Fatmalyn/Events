const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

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
  registeredAt?: string;
}

export async function fetchEvents(): Promise<Event[]> {
  const res = await fetch(`${API_URL}/events`);
  if (!res.ok) throw new Error('Erreur lors du chargement des événements');
  return res.json();
}

export async function createEvent(data: {
  title: string;
  description: string;
  date: string;
  location: string;
}): Promise<Event> {
  const res = await fetch(`${API_URL}/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Erreur lors de la création');
  }
  return res.json();
}

export async function deleteEvent(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/events/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Erreur lors de la suppression');
}

export async function getEventRegistrations(id: number): Promise<Client[]> {
  const res = await fetch(`${API_URL}/events/${id}/registrations`);
  if (!res.ok) throw new Error('Erreur lors du chargement des inscriptions');
  return res.json();
}
