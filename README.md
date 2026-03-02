# connect.com

A premium, institutional digital business card and asset organizer. Manage your professional connections with a realistic card-based interface, multi-photo support, and event-based organization.

## 🚀 Overview

**connect.com** is designed for professionals who need a central ledge for business cards, pamphlets, and summit assets. It features a high-fidelity light-mode UI, server-side pagination for large datasets, and Cloudinary integration for permanent storage.

## 🛠️ Tech Stack

- **Frontend**: React.js, Vite, Vanilla CSS (Premium Institutional Theme)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Storage**: Cloudinary (Production) / Local Disk (Development)
- **Icons**: Lucide React

## 📦 Project Structure

```text
connection_store/
├── client/          # Vite + React Frontend
├── server/          # Express.js Backend
├── vercel.json      # Monorepo deployment config
└── README.md        # This file
```

## ⚙️ Setup

### 1. Prerequisites
- Node.js (v18+)
- MongoDB Atlas account
- Cloudinary account

### 2. Environment Variables
Create `.env` files in both `client` and `server` based on the provided `.env.example` templates.

**Server (.env):**
```env
MONGO_URI=your_mongodb_atlas_uri
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

**Client (.env):**
```env
VITE_API_URL=http://localhost:5000 # Dev
```

### 3. Installation & Running

**Backend:**
```bash
cd server
npm install
npm start
```

**Frontend:**
```bash
cd client
npm install
npm run dev
```

---

## 🎨 Design Philosophy
The system uses a "Digital Business Card" metaphor with:
- **Authentic Card Proportions**: 1.586 / 1 aspect ratio.
- **Glassmorphism**: Backdrop blurs for modals and overlays.
- **Thumb-Friendly UX**: Floating "New Entry" button at the bottom center.
- **Micro-Animations**: Subtle entrance and hover effects.

## 📄 License
MIT
