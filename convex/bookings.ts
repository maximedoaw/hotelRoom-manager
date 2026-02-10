import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

/** Liste les réservations de l'utilisateur connecté. */
export const listUserBookings = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => { 
    const bookings = await ctx.db
      .query("bookings")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .order("desc")
      .collect();
    const withRooms = await Promise.all(
      bookings.map(async (b) => {
        const room = await ctx.db.get(b.roomId);
        return { ...b, room };
      })
    );
    return withRooms;
  },
});

/** Liste toutes les réservations (admin). */
export const listAll = query({
  args: {},
  handler: async (ctx) => {
    const bookings = await ctx.db
      .query("bookings")
      .order("desc")
      .collect();
    const withRooms = await Promise.all(
      bookings.map(async (b) => {
        const room = await ctx.db.get(b.roomId);
        return { ...b, room };
      })
    );
    return withRooms;
  },
});

/** Créer une réservation (après simulation paiement). */
export const create = mutation({
  args: {
    roomId: v.id("rooms"),
    userId: v.string(),
    startDate: v.number(),
    endDate: v.number(),
    paymentMethod: v.union(
      v.literal("orange_money"),
      v.literal("mtn_momo"),
      v.literal("card")
    ),
    totalPrice: v.number(),
  },
  handler: async (ctx, args) => {
    const room = await ctx.db.get(args.roomId);
    if (!room) throw new Error("Chambre introuvable");
    const now = Date.now();
    const id = await ctx.db.insert("bookings", {
      ...args,
      createdAt: now,
    });
    await ctx.db.patch(args.roomId, { status: "booked", updatedAt: now });
    return id;
  },
});
