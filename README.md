# 💍 Luxury Digital Wedding Invitation

A stunning, fully animated luxury wedding invitation web app built with Next.js 14, featuring an elegant envelope opening animation, Georgian typography, admin dashboard, RSVP system, and cinematic scroll animations.

---

## ✨ Features

- 🎭 **Cinematic Envelope Opening** — Fullscreen wax seal animation with tap-to-open
- 👑 **Luxury Hero Section** — Couple names with gold shimmer, floating particles
- ⏱️ **Live Countdown** — Animated days/hours/minutes/seconds
- 📖 **Love Story Timeline** — Scroll-animated chapters
- 📍 **Event Details** — Ceremony & reception with Google Maps integration
- 🖼️ **Photo Gallery** — Grid with lightbox zoom
- ✉️ **RSVP Form** — Saves responses to admin panel
- 🎵 **Music Player** — Floating button with autoplay
- 🎨 **Admin Dashboard** — Edit ALL content without code
- 📱 **Mobile-First** — Perfect on iPhone and Android
- 🌟 **Georgian Language** — Full Georgian typography support

---

## 🚀 Quick Start

### 1. Clone / Download

```bash
git clone https://github.com/yourusername/wedding-invitation.git
cd wedding-invitation
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment

```bash
cp .env.example .env.local
# Edit .env.local and set a strong JWT_SECRET
```

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to `/invitation`.

### 5. Access Admin Panel

Go to [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

**Default credentials:**
- Username: `admin`
- Password: `admin123`

> ⚠️ **Change the password immediately** after first login via Admin → SEO tab → Change Password.

---

## 📁 Project Structure

```
wedding-invitation/
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   ├── login/page.tsx        # Admin login
│   │   │   └── dashboard/page.tsx    # Admin dashboard
│   │   ├── api/
│   │   │   ├── rsvp/route.ts         # RSVP submit/fetch
│   │   │   ├── wedding-data/route.ts # Public wedding data
│   │   │   └── admin/
│   │   │       ├── login/route.ts
│   │   │       ├── logout/route.ts
│   │   │       ├── data/route.ts     # Save wedding data
│   │   │       ├── rsvp/route.ts     # Manage RSVPs
│   │   │       ├── upload/route.ts   # File uploads
│   │   │       └── change-password/
│   │   ├── invitation/page.tsx       # Main invitation
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── components/
│   │   ├── invitation/
│   │   │   ├── InvitationClient.tsx  # Main orchestrator
│   │   │   ├── EnvelopeOpening.tsx   # Opening animation
│   │   │   ├── HeroSection.tsx
│   │   │   ├── CountdownSection.tsx
│   │   │   ├── StorySection.tsx
│   │   │   ├── EventDetailsSection.tsx
│   │   │   ├── GallerySection.tsx
│   │   │   ├── RSVPSection.tsx
│   │   │   ├── FooterSection.tsx
│   │   │   ├── MusicPlayer.tsx
│   │   │   └── FloatingParticles.tsx
│   │   └── admin/
│   │       └── AdminDashboardClient.tsx
│   ├── lib/
│   │   ├── data.ts                   # JSON data access
│   │   └── auth.ts                   # JWT auth
│   ├── types/
│   │   └── index.ts
│   └── middleware.ts
├── data/
│   ├── wedding.json                  # All content (editable)
│   └── rsvp.json                     # RSVP responses
├── public/
│   ├── images/                       # Uploaded images
│   └── music/                        # Uploaded music
├── tailwind.config.ts
├── next.config.mjs
└── package.json
```

---

## 🎨 Customization

### Edit Content via Admin Panel

1. Go to `/admin/dashboard`
2. Navigate tabs: Couple, Wedding, Story, Gallery, Music, Theme, SEO
3. Make changes → click **Save Changes**
4. Click **Preview Invitation** to see live result

### Edit Content Directly (advanced)

Edit `data/wedding.json` — all text, dates, venues, story chapters.

### Colors

Edit `data/theme` in the JSON or via Admin → Theme tab:
- `primaryColor`: Main gold color (default `#d4a017`)
- `accentColor`: Light gold (default `#f5e6a8`)
- `backgroundColor`: Page background (default `#fdfcf8`)
- `textColor`: Main text (default `#2d1503`)

---

## 📦 Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Set environment variable in Vercel dashboard:
- `JWT_SECRET` = a long random string

> **Note:** Vercel uses ephemeral filesystem. For production, migrate `data/*.json` to a database (PlanetScale, Supabase, etc.) or use Vercel KV/Blob storage.

## 📦 Deploy to Netlify

```bash
npm run build
# Deploy the .next folder via Netlify UI or CLI
```

## 📦 Deploy to GitHub Pages / VPS

```bash
npm run build
npm start
```

---

## 🔒 Security Notes

1. **Change the admin password** immediately after deployment
2. Set a strong `JWT_SECRET` in `.env.local`
3. The default password hash in `data/wedding.json` is for `admin123` — update it
4. For production, consider rate-limiting the `/api/rsvp` endpoint

---

## 🌐 Georgian Fonts

The app uses Google Fonts with full Georgian (Mkhedruli) support:
- **Playfair Display** — headlines
- **Cormorant Garamond** — decorative text
- **Lora** — body text
- **Raleway** — UI labels

Georgian characters render beautifully with the Lora and Raleway fonts.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 | Framework (App Router) |
| TypeScript | Type safety |
| TailwindCSS | Styling |
| Framer Motion | Animations |
| bcryptjs | Password hashing |
| jsonwebtoken | Auth tokens |
| uuid | Unique IDs |

---

## 📋 Default Admin Credentials

| Field | Value |
|---|---|
| URL | `/admin/login` |
| Username | `admin` |
| Password | `admin123` |

**Change these immediately!**

---

Made with ❤️ for თამარი & თორნიკე
