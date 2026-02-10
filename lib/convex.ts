import { ConvexHttpClient } from "convex/browser";

/**
 * Retourne l'URL publique d'une image stockée dans Convex.
 * Utilisé avec next/image après configuration des remotePatterns.
 */
export function getImageUrl(storageId: string | undefined): string {
  if (!storageId) return "";
  const base = process.env.NEXT_PUBLIC_CONVEX_URL;
  if (!base) return "";
  const origin = base.replace(".convex.cloud", ".convex.site");
  return `${origin}/api/storage/${storageId}`;
}
