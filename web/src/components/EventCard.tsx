"use client";

import { useState } from "react";
import { Event, Client, getEventRegistrations } from "@/lib/api";
import Modal from "./Modal";

interface EventCardProps {
  event: Event;
  onDelete: (id: number) => void;
}

export default function EventCard({ event, onDelete }: EventCardProps) {
  const [showRegistrations, setShowRegistrations] = useState(false);
  const [registrations, setRegistrations] = useState<Client[]>([]);
  const [loadingReg, setLoadingReg] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const formattedDate = new Date(event.date).toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const handleShowRegistrations = async () => {
    setLoadingReg(true);
    try {
      const data = await getEventRegistrations(event.id);
      setRegistrations(data);
      setShowRegistrations(true);
    } catch {
      // silently fail
    } finally {
      setLoadingReg(false);
    }
  };

  return (
    <>
      <div className="bg-card-bg border border-card-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300 group">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {event.title}
          </h3>
          <button
            onClick={() => setConfirmDelete(true)}
            className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-danger transition-all p-1"
            title="Supprimer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>

        {event.description && (
          <p className="text-gray-500 text-sm mb-4 line-clamp-2">
            {event.description}
          </p>
        )}

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-primary"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                clipRule="evenodd"
              />
            </svg>
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-primary"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                clipRule="evenodd"
              />
            </svg>
            <span>{event.location}</span>
          </div>
        </div>

        <button
          onClick={handleShowRegistrations}
          disabled={loadingReg}
          className="w-full text-center text-sm font-medium text-primary hover:text-primary-hover border border-primary/20 hover:border-primary/40 rounded-lg py-2 transition-all disabled:opacity-50"
        >
          {loadingReg ? "Chargement..." : "Voir les inscrits"}
        </button>
      </div>

      {/* Modal de confirmation de suppression */}
      {confirmDelete && (
        <Modal title="Confirmer la suppression" onClose={() => setConfirmDelete(false)}>
          <p className="text-gray-600 mb-6">
            Voulez-vous vraiment supprimer l&apos;événement{" "}
            <strong>{event.title}</strong> ? Cette action est irréversible.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => {
                onDelete(event.id);
                setConfirmDelete(false);
              }}
              className="flex-1 bg-danger text-white py-2.5 rounded-lg font-medium hover:bg-danger-hover transition-colors"
            >
              Supprimer
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="flex-1 border border-gray-300 py-2.5 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
          </div>
        </Modal>
      )}

      {/* Modal des inscrits */}
      {showRegistrations && (
        <Modal
          title={`Inscrits - ${event.title}`}
          onClose={() => setShowRegistrations(false)}
        >
          {registrations.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 mx-auto mb-3 opacity-50"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <p>Aucun inscrit pour le moment</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {registrations.map((client) => (
                <li
                  key={client.id}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                >
                  <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                    {client.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{client.name}</p>
                    <p className="text-xs text-gray-500">{client.email}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Modal>
      )}
    </>
  );
}
