"use client";

import { useState, useEffect, useCallback } from "react";
import { Event, fetchEvents, createEvent, deleteEvent } from "@/lib/api";
import EventCard from "@/components/EventCard";
import EventForm from "@/components/EventForm";
import Modal from "@/components/Modal";
import Toast from "@/components/Toast";

export default function Home() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const loadEvents = useCallback(async () => {
    try {
      const data = await fetchEvents();
      setEvents(data);
    } catch {
      setToast({ message: "Impossible de charger les événements", type: "error" });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const handleCreate = async (data: {
    title: string;
    description: string;
    date: string;
    location: string;
  }) => {
    try {
      await createEvent(data);
      setShowForm(false);
      setToast({ message: "Événement créé avec succès", type: "success" });
      loadEvents();
    } catch {
      setToast({ message: "Erreur lors de la création", type: "error" });
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteEvent(id);
      setToast({ message: "Événement supprimé", type: "success" });
      loadEvents();
    } catch {
      setToast({ message: "Erreur lors de la suppression", type: "error" });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header section */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Événements</h2>
          <p className="text-gray-500 mt-1">
            {events.length} événement{events.length !== 1 ? "s" : ""} disponible
            {events.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-primary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary-hover transition-colors flex items-center gap-2 shadow-sm hover:shadow-md"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
              clipRule="evenodd"
            />
          </svg>
          Nouvel événement
        </button>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
        </div>
      )}

      {/* Empty state */}
      {!loading && events.length === 0 && (
        <div className="text-center py-20">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-16 mx-auto text-gray-300 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <h3 className="text-lg font-medium text-gray-400 mb-2">
            Aucun événement
          </h3>
          <p className="text-gray-400 mb-6">
            Commencez par créer votre premier événement
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="bg-primary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary-hover transition-colors"
          >
            Créer un événement
          </button>
        </div>
      )}

      {/* Events grid */}
      {!loading && events.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event.id} event={event} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {/* Create event modal */}
      {showForm && (
        <Modal title="Nouvel événement" onClose={() => setShowForm(false)}>
          <EventForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
        </Modal>
      )}

      {/* Toast notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
