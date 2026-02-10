# Migration Guide: Hotel Manager (Expo to Next.js)

This document provides a comprehensive blueprint to migrate the existing React Native / Expo "Hotel Manager" app to a web-based Next.js application.

## 1. Technical Stack (The "Modern Green" Stack)
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS (for the Emerald Green aesthetic)
- **Database & Backend**: Convex (Shared with the mobile app)
- **Authentication**: Clerk (Shared with the mobile app)
- **Icons**: Lucide React (Replacement for Ionicons)
- **Typography**: 
  - `Playfair Display`: High-end titles (Serif)
  - `Lato`: Clean body text (Sans-serif)

## 2. Design System & Aesthetic
The app uses a **Premium Nature/Emerald Green** theme.

### Color Palette (Hex Codes)
- **Primary Dark**: `#1B4332` (Headers, titles)
- **Primary Green**: `#2D6A4F` (Main buttons, active states)
- **Secondary Sage**: `#52796F` (Subtitles, labels)
- **Light Mint**: `#D8F3DC` (Badges, accents)
- **Background**: `#F7FBF8` (App-wide background)
- **Warning/Booked**: `#FF4D4D` (Badges for booked rooms)

### Key UI Patterns
- **Glassmorphism**: Subtle overlays for image headers.
- **Micro-animations**: Hover effects on room cards and buttons.
- **Card-based Layout**: Room items use shadowed containers with `rounded-3xl` (24px).

## 3. Core Features to Replicate

### A. Room Exploration (Home Page)
- **Logic**: Use `useQuery(api.rooms.list)` from Convex.
- **Component**: A responsive grid of cards.
- **Mapping**: Expo `FlatList` -> Tailwind `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.

### B. Dynamic Booking Flow (Details Page)
- **Date Picker**: Use `react-day-picker` or a standard HTML date input.
- **Price Calculation**: Logic exists in `app/room/[id].tsx`.
  - `totalPrice = numNights * room.price`.
- **Payment Simulation**: A modal with Orange Money and MTN MOMO buttons.

### C. Admin Panel (Dashboard)
- **URL**: `/admin` (Protected by Clerk roles).
- **Room Management**:
  - CRUD operations using `useMutation`.
  - Image Upload: Use a standard `<input type="file">` to upload to Convex via `generateUploadUrl`.
- **Status Toggle**: A quick action to flip room status between `available` and `booked`.
- **Visualization**: Detailed table or list view showing room thumbnails and stay dates for bookings.

### D. User Bookings
- **URL**: `/bookings`.
- **Logic**: List bookings via `api.bookings.listUserBookings` using `user.id` from Clerk.

## 4. Backend & Schema (Convex)
Keep the existing schema in `convex/schema.ts`:
- `rooms`: `name`, `description`, `price`, `image` (storageId), `status`, `rating`, etc.
- `bookings`: `roomId`, `userId`, `startDate` (timestamp), `endDate`, `paymentMethod`.

## 5. Implementation Steps for the AI

1.  **Init**: `npx create-next-app` with Tailwind and TypeScript.
2.  **Auth**: Setup Clerk Middleware and `<ClerkProvider>`.
3.  **Convex**: Connect to the same Convex project to share data.
4.  **Components**:
    - Create a `getImageUrl` helper using `EXPO_PUBLIC_CONVEX_URL` (rename to `NEXT_PUBLIC_CONVEX_URL`).
    - Build a responsive Navbar replacing the Tab Bar.
5.  **Pages**:
    - `page.tsx` (Home/List)
    - `room/[id]/page.tsx` (Details + Booking)
    - `admin/page.tsx` (Admin Panel)
    - `bookings/page.tsx` (User list)

## 6. Image Access
For `next/image` optimization, add this to `next.config.js`:
```javascript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: '*.convex.cloud',
    },
  ],
},
```
