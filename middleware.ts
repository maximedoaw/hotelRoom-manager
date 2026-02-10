import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isAdminRoute = createRouteMatcher(["/admin(.*)"]);
const isBookingsRoute = createRouteMatcher(["/bookings(.*)"]);

// Admin : accès réservé aux utilisateurs connectés (l’email est vérifié côté page via NEXT_PUBLIC_ADMIN_EMAIL).
export default clerkMiddleware(async (auth, req) => {
  if (isAdminRoute(req)) {
    await auth.protect();
  }
  if (isBookingsRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};
