# Kindora – Social Development Events Platform

**Kindora** is a community-driven social development platform that brings people together to organize, discover, and participate in meaningful community service events. Users can create events, connect with other volunteers, and contribute to making their communities better.

🌐 **Live Website:** https://kindora-client-chi.vercel.app/

## ✨ Key Features

- **User Authentication:** Secure email and password registration and login using Better Auth.
- **Event Discovery:** Browse upcoming community events with detailed information.
- **Create Events:** Authenticated users can organize events by providing descriptions, categories, locations, images, and schedules.
- **Event Management:** Event creators can update and delete their own events.
- **Join Events:** Logged-in users can participate in events organized by other community members.
- **Joined Events:** View and keep track of events you have joined.
- **User Profile:** Access your account information through the navigation bar.
- **Responsive Design:** Optimized layouts for mobile, tablet, and desktop devices.
- **Dark and Light Themes:** Switch between themes for a comfortable browsing experience.
- **Community Highlights:** Explore recent events, community statistics, and inspirational imagery.

## 🛠️ Technologies Used

**Frontend**
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React
- React Icons

**Authentication & UI**
- Better Auth
- Next Themes
- Sonner (Toast Notifications)

**Deployment**
- Vercel

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/ahmedZubaer911/kindora-client.git
```

### 2. Navigate to the project directory

```bash
cd kindora-client
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root:

```env
BACKEND_URL=http://localhost:8000
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
```

The frontend uses a Next.js API proxy to communicate with the backend.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## 🔗 Related Repository

**Backend Repository:** https://github.com/ahmedZubaer911/kindora-server

## 👨‍💻 Project Information

Developed as part of the **Programming Hero Batch 14 – Assignment 08**.

Kindora aims to encourage community participation and make organizing social development activities easier and more accessible.
