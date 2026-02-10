import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

/** Liste toutes les chambres (pour la vitrine / accueil) avec URL d'image. */
export const list = query({
  args: {},
  handler: async (ctx) => {
    const rooms = await ctx.db
      .query("rooms")
      .order("desc")
      .collect();
    return Promise.all(
      rooms.map(async (room) => ({
        ...room,
        imageUrl: room.image
          ? await ctx.storage.getUrl(room.image)
          : null,
      }))
    );
  },
});

/** Récupère une chambre par ID (page détail) avec URL d'image. */
export const getById = query({
  args: { id: v.id("rooms") },
  handler: async (ctx, args) => {
    const room = await ctx.db.get(args.id);
    if (!room) return null;
    const imageUrl = room.image
      ? await ctx.storage.getUrl(room.image)
      : null;
    return { ...room, imageUrl };
  },
});

/** Création d'une chambre (admin). */
export const create = mutation({
  args: {
    name: v.string(),
    description: v.string(),
    price: v.number(),
    image: v.optional(v.id("_storage")),
    status: v.union(v.literal("available"), v.literal("booked")),
    rating: v.optional(v.number()),
    capacity: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    return await ctx.db.insert("rooms", {
      ...args,
      createdAt: now,
      updatedAt: now,
    });
  },
});

/** Mise à jour d'une chambre (admin). */
export const update = mutation({
  args: {
    id: v.id("rooms"),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    price: v.optional(v.number()),
    image: v.optional(v.id("_storage")),
    status: v.optional(v.union(v.literal("available"), v.literal("booked"))),
    rating: v.optional(v.number()),
    capacity: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    const existing = await ctx.db.get(id);
    if (!existing) throw new Error("Chambre introuvable");
    const now = Date.now();
    await ctx.db.patch(id, {
      ...updates,
      updatedAt: now,
    });
    return id;
  },
});

/** Bascule rapide du statut available <-> booked (admin). */
export const toggleStatus = mutation({
  args: { id: v.id("rooms") },
  handler: async (ctx, args) => {
    const room = await ctx.db.get(args.id);
    if (!room) throw new Error("Chambre introuvable");
    const next = room.status === "available" ? "booked" : "available";
    await ctx.db.patch(args.id, { status: next, updatedAt: Date.now() });
    return next;
  },
});

/** Suppression d'une chambre (admin). */
export const remove = mutation({
  args: { id: v.id("rooms") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
    return args.id;
  },
});

/** Génère une URL pour upload d'image (admin). */
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});
