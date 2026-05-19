# React Web UI — Tanit Talent AI Frontend

This is the premium frontend user interface for the **Tanit Talent AI** recruitment platform. It is built as a single-page application (SPA) using React, Vite, Tailwind CSS, Lucide icons, and Framer Motion. 

The interface features an ultra-premium glassmorphism design language, dynamic transition micro-animations, standard English copy, and responsive grid layouts.

---

## 🛠️ Technology Stack & Dependencies
*   **Compiler & Bundler:** Vite (highly optimized Hot Module Replacement)
*   **Core UI Library:** React (Functional components, hooks, custom contexts)
*   **Aesthetics & CSS:** Vanilla CSS + custom design tokens, Tailwind Utility classes
*   **Motion & Gestures:** Framer Motion (page transitions, loading skeletons, modal scales)
*   **Iconography:** Lucide React (elegant vector icons)
*   **Deployment:** Preconfigured with custom `vercel.json` routing redirects

---

## ⚙️ Environment Variables

Create a `.env` file in the root of the `frontend` folder:

```ini
VITE_API_URL=http://localhost:5000/api
```

*When deploying in production, update `VITE_API_URL` to point to your live backend domain.*

---

## 🔮 Core Features & Components

1.  **Key Landing Page (`/`):** Full English copywriting, key technology grids, interactive 4-step workflow, animated stats counters, and entrance motion cues.
2.  **Smart Jobs Feed (`/jobs`):** Fully searchable job listings, real-time query filtering, and animated modals to drop PDF resumes directly.
3.  **Dynamic Profile Panel (`/profile`):** Comprehensive user summaries, active skill badges, live character updates on avatars as you type, and Cancel button state-reversion hooks.
4.  **Security Dashboards (`/login` & `/register`):** Glassmorphic input cards, role selection tabs, and keyboard input handlers that instantly dismiss error warnings on keystroke.

---

## 🚀 Deployment to Vercel

The frontend is optimized for **Vercel** with custom redirects to prevent `404` errors when refreshing sub-routes (such as `/jobs` or `/profile`):

1.  **Redirect Pre-configured:**
    *   `vercel.json` maps all paths back to the `/index.html` fallback, allowing React Router to handle client-side URLs flawlessly.
2.  **Deploy Command:**
    ```bash
    vercel --prod
    ```
    *Ensure your `VITE_API_URL` points to your live Express backend URL (e.g. `https://your-backend.vercel.app/api`) in Vercel settings.*
