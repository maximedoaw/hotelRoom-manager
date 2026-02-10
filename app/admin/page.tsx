"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Pencil, Trash2, ChevronLeft, Calendar, ShieldAlert } from "lucide-react";
import { Navbar } from "../components/Navbar";

const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase() ?? "";

export default function AdminPage() {
  const { user, isLoaded } = useUser();
  const userEmail = user?.primaryEmailAddress?.emailAddress?.toLowerCase() ?? "";
  const isAdmin = Boolean(ADMIN_EMAIL && userEmail === ADMIN_EMAIL);

  const rooms = useQuery(api.rooms.list);
  const bookings = useQuery(api.bookings.listAll);
  const createRoom = useMutation(api.rooms.create);
  const updateRoom = useMutation(api.rooms.update);
  const removeRoom = useMutation(api.rooms.remove);
  const toggleStatus = useMutation(api.rooms.toggleStatus);
  const generateUploadUrl = useMutation(api.rooms.generateUploadUrl);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<Id<"rooms"> | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState<"available" | "booked">("available");
  const [imageId, setImageId] = useState<Id<"_storage"> | undefined>();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setName("");
    setDescription("");
    setPrice("");
    setStatus("available");
    setImageId(undefined);
  };

  const handleSave = async () => {
    const numPrice = parseFloat(price);
    if (!name.trim() || isNaN(numPrice) || numPrice <= 0) return;
    if (editingId) {
      await updateRoom({
        id: editingId,
        name: name.trim(),
        description: description.trim(),
        price: numPrice,
        status,
        image: imageId,
      });
    } else {
      await createRoom({
        name: name.trim(),
        description: description.trim(),
        price: numPrice,
        status,
        image: imageId,
      });
    }
    resetForm();
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await generateUploadUrl();
    const res = await fetch(url, { method: "POST", body: file });
    const { storageId } = await res.json();
    setImageId(storageId);
  };

  const startEdit = (room: {
    _id: Id<"rooms">;
    name: string;
    description: string;
    price: number;
    status: "available" | "booked";
    image?: Id<"_storage">;
  }) => {
    setEditingId(room._id);
    setName(room.name);
    setDescription(room.description);
    setPrice(String(room.price));
    setStatus(room.status);
    setImageId(room.image);
    setShowForm(true);
  };

  if (isLoaded && !isAdmin) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center rounded-3xl bg-[#D8F3DC]/40 p-10 text-center ring-1 ring-[#2D6A4F]/20">
            <ShieldAlert className="h-14 w-14 text-[#2D6A4F]" />
            <h2 className="mt-4 font-display text-xl font-semibold text-[#1B4332]">
              Accès réservé
            </h2>
            <p className="mt-2 max-w-md text-[#52796F]">
              L’espace d’administration n’est accessible qu’à l’adresse email configurée (<code className="rounded bg-white/60 px-1.5 py-0.5 text-sm">NEXT_PUBLIC_ADMIN_EMAIL</code>).
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#2D6A4F] px-5 py-2.5 font-medium text-white hover:bg-[#1B4332]"
            >
              <ChevronLeft className="h-4 w-4" />
              Retour à l’accueil
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1 text-sm text-[#52796F] hover:text-[#2D6A4F]"
        >
          <ChevronLeft className="h-4 w-4" />
          Retour
        </Link>
        <h1
          className="font-display text-3xl font-bold text-[#1B4332]"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Administration
        </h1>
        <p className="mt-2 text-[#52796F]">
          Gérer les chambres et consulter les réservations.
        </p>

        {/* Formulaire ajout / édition */}
        {showForm ? (
          <div className="mt-8 rounded-3xl bg-white p-6 shadow-lg">
            <h2 className="font-semibold text-[#1B4332]">
              {editingId ? "Modifier la chambre" : "Nouvelle chambre"}
            </h2>
            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#52796F]">
                  Nom
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#D8F3DC] bg-[#F7FBF8] px-4 py-2 text-[#1B4332] focus:border-[#2D6A4F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#52796F]">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="mt-1 w-full rounded-xl border border-[#D8F3DC] bg-[#F7FBF8] px-4 py-2 text-[#1B4332] focus:border-[#2D6A4F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#52796F]">
                  Prix (FCFA / nuit)
                </label>
                <input
                  type="number"
                  min="0"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#D8F3DC] bg-[#F7FBF8] px-4 py-2 text-[#1B4332] focus:border-[#2D6A4F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#52796F]">
                  Statut
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as "available" | "booked")}
                  className="mt-1 w-full rounded-xl border border-[#D8F3DC] bg-[#F7FBF8] px-4 py-2 text-[#1B4332] focus:border-[#2D6A4F] focus:outline-none"
                >
                  <option value="available">Disponible</option>
                  <option value="booked">Réservé</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#52796F]">
                  Image
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="mt-1 block w-full text-sm text-[#52796F] file:mr-4 file:rounded-lg file:border-0 file:bg-[#D8F3DC] file:px-4 file:py-2 file:font-medium file:text-[#1B4332]"
                />
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-[#52796F] px-4 py-2 font-medium text-[#52796F] hover:bg-[#D8F3DC]/30"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="rounded-xl bg-[#2D6A4F] px-4 py-2 font-medium text-white hover:bg-[#1B4332]"
              >
                {editingId ? "Enregistrer" : "Ajouter"}
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="mt-8 flex items-center gap-2 rounded-xl bg-[#2D6A4F] px-4 py-2.5 font-medium text-white hover:bg-[#1B4332]"
          >
            <Plus className="h-5 w-5" />
            Ajouter une chambre
          </button>
        )}

        {/* Liste des chambres */}
        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold text-[#1B4332]">
            Chambres
          </h2>
          {rooms === undefined ? (
            <div className="mt-4 h-48 animate-pulse rounded-2xl bg-[#D8F3DC]/50" />
          ) : rooms.length === 0 ? (
            <p className="mt-4 text-[#52796F]">Aucune chambre.</p>
          ) : (
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#D8F3DC] bg-white">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#D8F3DC] bg-[#F7FBF8] text-left text-sm font-medium text-[#52796F]">
                    <th className="p-4">Chambre</th>
                    <th className="p-4">Prix</th>
                    <th className="p-4">Statut</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rooms.map((room) => (
                    <tr
                      key={room._id}
                      className="border-b border-[#D8F3DC]/50 last:border-0"
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-16 overflow-hidden rounded-lg bg-[#D8F3DC]">
                            {room.imageUrl ? (
                              <Image
                                src={room.imageUrl}
                                alt=""
                                fill
                                className="object-cover"
                              />
                            ) : null}
                          </div>
                          <div>
                            <p className="font-medium text-[#1B4332]">
                              {room.name}
                            </p>
                            <p className="line-clamp-1 text-xs text-[#52796F]">
                              {room.description}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-[#2D6A4F]">
                        {room.price.toLocaleString("fr-FR")} FCFA
                      </td>
                      <td className="p-4">
                        <button
                          type="button"
                          onClick={() => toggleStatus({ id: room._id })}
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            room.status === "booked"
                              ? "bg-[#FF4D4D] text-white"
                              : "bg-[#D8F3DC] text-[#1B4332]"
                          }`}
                        >
                          {room.status === "booked" ? "Réservé" : "Disponible"}
                        </button>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          type="button"
                          onClick={() => startEdit(room)}
                          className="mr-2 rounded-lg p-2 text-[#52796F] hover:bg-[#D8F3DC]"
                          title="Modifier"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm("Supprimer cette chambre ?"))
                              removeRoom({ id: room._id });
                          }}
                          className="rounded-lg p-2 text-[#FF4D4D] hover:bg-[#D8F3DC]"
                          title="Supprimer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Réservations */}
        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold text-[#1B4332] flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Réservations
          </h2>
          {bookings === undefined ? (
            <div className="mt-4 h-48 animate-pulse rounded-2xl bg-[#D8F3DC]/50" />
          ) : bookings.length === 0 ? (
            <p className="mt-4 text-[#52796F]">Aucune réservation.</p>
          ) : (
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#D8F3DC] bg-white">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#D8F3DC] bg-[#F7FBF8] text-left text-sm font-medium text-[#52796F]">
                    <th className="p-4">Chambre</th>
                    <th className="p-4">Dates</th>
                    <th className="p-4">Montant</th>
                    <th className="p-4">Paiement</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr
                      key={b._id}
                      className="border-b border-[#D8F3DC]/50 last:border-0"
                    >
                      <td className="p-4 font-medium text-[#1B4332]">
                        {b.room?.name ?? "—"}
                      </td>
                      <td className="p-4 text-sm text-[#52796F]">
                        {new Date(b.startDate).toLocaleDateString("fr-FR")} →{" "}
                        {new Date(b.endDate).toLocaleDateString("fr-FR")}
                      </td>
                      <td className="p-4 text-[#2D6A4F]">
                        {b.totalPrice.toLocaleString("fr-FR")} FCFA
                      </td>
                      <td className="p-4 text-sm text-[#52796F]">
                        {b.paymentMethod === "orange_money"
                          ? "Orange Money"
                          : b.paymentMethod === "mtn_momo"
                            ? "MTN MoMo"
                            : "Carte"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
