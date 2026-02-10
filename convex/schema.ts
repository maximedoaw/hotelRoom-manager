import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

/**
 * Schéma Convex pour Hotel Manager.
 * - rooms : chambres (nom, description, prix, image, statut, note...)
 * - bookings : réservations (roomId, userId, dates, mode de paiement)
 */
export default defineSchema({
  rooms: defineTable({
    name: v.string(),
    description: v.string(),
    price: v.number(),
    image: v.optional(v.id("_storage")),
    status: v.union(v.literal("available"), v.literal("booked")),
    rating: v.optional(v.number()),
    capacity: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_status", ["status"])
    .index("by_createdAt", ["createdAt"]),

  bookings: defineTable({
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
    createdAt: v.number(),
  })
    .index("by_userId", ["userId"])
    .index("by_roomId", ["roomId"])
    .index("by_roomId_startDate", ["roomId", "startDate"]),
});
