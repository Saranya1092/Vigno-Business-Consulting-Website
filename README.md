# Vigno – Modern Business Consulting Website

A sleek, responsive business consulting website built with **React 18**, **Vite**, and **TailwindCSS**. Features smooth animations, interactive UI components, and a professional multi-page layout designed for consulting firms.

---

## 🖥️ Live Demo

> _Deploy on [Vercel](https://vercel.com) or [Netlify](https://netlify.com) for a live preview._

---

## ✨ Features

- **Multi-Page Layout** — Homepage, About, Services, Industries, Case Studies, and Resources
- **Modern UI Components** — Custom Button, Input, Select, and Checkbox components
- **Smooth Animations** — Powered by Framer Motion
- **Data Visualization** — Interactive charts with D3.js and Recharts
- **Responsive Design** — Fully mobile-friendly with TailwindCSS breakpoints
- **Form Management** — Efficient form handling with React Hook Form
- **State Management** — Redux Toolkit for scalable state management
- **SEO Optimized** — React Helmet for dynamic meta tags
- **Fast Development** — Vite for lightning-fast HMR and builds

---

## 📁 Project Structure

```
vigno/
├── public/                  # Static assets & images
│   └── assets/images/       # Image assets
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/              # Base UI (Button, Input, Select, Checkbox)
│   │   ├── Header.jsx       # Navigation header
│   │   ├── Footer.jsx       # Site footer
│   │   └── ErrorBoundary.jsx
│   ├── pages/
│   │   ├── homepage/        # Landing page with Hero, Services, Metrics
│   │   ├── about/           # About page
│   │   ├── services/        # Services page
│   │   ├── industries/      # Industries page
│   │   ├── case-studies/    # Case Studies page
│   │   └── resources/       # Resources page
│   ├── styles/              # Global CSS & Tailwind styles
│   ├── utils/               # Utility functions
│   ├── App.jsx              # Root component
│   ├── Routes.jsx           # Route definitions
│   └── index.jsx            # Entry point
├── .env.example             # Environment variable template
├── index.html               # HTML template
├── package.json             # Dependencies & scripts
├── tailwind.config.js       # TailwindCSS configuration
├── postcss.config.js        # PostCSS configuration
└── vite.config.mjs          # Vite build configuration
```

---

## 🛠️ Tech Stack

| Technology       | Purpose                     |
|------------------|-----------------------------|
| React 18         | UI library                  |
| Vite             | Build tool & dev server     |
| TailwindCSS      | Utility-first CSS framework |
| Redux Toolkit    | State management            |
| React Router v6  | Client-side routing         |
| Framer Motion    | Animations                  |
| D3.js & Recharts | Data visualization          |
| React Hook Form  | Form handling               |
| Lucide React     | Icon library                |
| Axios            | HTTP client                 |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v14+ installed
- **npm** or **yarn**

### Installation

```bash
# Clone the repository
git clone https://github.com/Saranya1092/Vigno-Business-Consulting-Website.git
cd Vigno-Business-Consulting-Website

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your actual API keys

# Start the development server
npm start
```

The app will be running at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

---

## ⚙️ Environment Variables

Copy `.env.example` to `.env` and configure:

| Variable                      | Description              |
|-------------------------------|--------------------------|
| `VITE_SUPABASE_URL`          | Supabase project URL     |
| `VITE_SUPABASE_ANON_KEY`     | Supabase anonymous key   |
| `VITE_OPENAI_API_KEY`        | OpenAI API key           |
| `VITE_GEMINI_API_KEY`        | Google Gemini API key    |
| `VITE_GOOGLE_ANALYTICS_ID`   | Google Analytics ID      |
| `VITE_STRIPE_PUBLISHABLE_KEY`| Stripe publishable key   |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- Built with [React](https://reactjs.org) and [Vite](https://vitejs.dev)
- Styled with [TailwindCSS](https://tailwindcss.com)
- Icons by [Lucide](https://lucide.dev)
