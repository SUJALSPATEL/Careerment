<div align="center">

# 🚀 Careerment

### **Smart Job Tracker Dashboard**

*Stop managing spreadsheets. Track every application, auto-update statuses, and get real-time analytics — all in one beautiful dashboard.*

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Recharts](https://img.shields.io/badge/Recharts-3-22B5BF?style=for-the-badge)](https://recharts.org/)

</div>

---

## 📸 Screenshots

### 🏠 Landing Page
> Hero section with live stats — jobs available, your applications count, and privacy guarantee.

![Landing Page](./screenshots/landing.png)

---

### 💼 Jobs Board — Available & Applied
> Browse 58+ curated job listings with search, filter, and one-click apply. Switch tabs to see your applied jobs with live status badges (Offer / Interview Scheduled / Rejected).

![Jobs Page](./screenshots/jobs.png)

---

### 📋 Applied Jobs View
> Track all submitted applications in one place. Includes interview reschedule requests, status chips, and interview date details.

![Applied Jobs](./screenshots/applied.png)

---

### 📊 Analytics Dashboard
> Real-time stats — total applications, interviews, offers, rejections, response rate — with a Pie chart for status distribution and a Line chart for monthly application trends.

![Analytics Dashboard](./screenshots/analytics.png)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🗂 **Job Board** | 58+ mock job listings with role, company, salary, location & skills |
| 🔍 **Search** | Live search across job title, company, and location |
| ✅ **Apply & Track** | One-click apply that moves jobs into your personal tracker |
| 📌 **Status Badges** | Auto-updated tags — Applied, Interview Scheduled, Offer, Rejected |
| 🗓 **Interview Reschedule** | One-time reschedule request with date picker (shown on the applied card) |
| 🔔 **Interview Banner** | Auto-dismissing 30-second reminder banner for upcoming interviews |
| 📊 **Analytics** | Pie chart + line chart built with Recharts for visual insights |
| 🌗 **Dark / Light Mode** | Toggle between dark and light themes, persisted across sessions |
| 🧩 **Modal Detail View** | Click any job card to see full details in a modal before applying |
| 🔒 **100% Private** | All data stored locally in browser — no server, no sign-up |

---

## 🛠 Tech Stack

### Core Framework
| Technology | Version | Purpose |
|---|---|---|
| **React** | ^19.2.4 | UI component library |
| **Vite** | ^8.0.2 | Build tool & dev server |
| **React Router DOM** | ^7.13.2 | Client-side routing (SPA) |

### State & Data Management
| Technology | Version | Purpose |
|---|---|---|
| **React Context API** | Built-in | Global state for applications & dark mode |
| **localStorage** | Browser API | Persistent data storage (no backend) |
| **Axios** | ^1.13.6 | HTTP client (Clearbit logo API) |
| **date-fns** | ^4.1.0 | Date formatting and manipulation |

### Forms & Validation
| Technology | Version | Purpose |
|---|---|---|
| **React Hook Form** | ^7.72.0 | Performant form state management |
| **Yup** | ^1.7.1 | Schema-based validation |
| **@hookform/resolvers** | ^5.2.2 | Bridges Yup schemas with React Hook Form |

### Charts & UI
| Technology | Version | Purpose |
|---|---|---|
| **Recharts** | ^3.8.0 | Pie chart & Line chart for analytics |
| **React Icons** | ^5.6.0 | Icon library (FI, MD, BI icon sets) |
| **CSS Modules** | Built-in | Scoped component-level styling |
| **Clearbit Logo API** | External | Company logo images via `logo.clearbit.com` |

---

## 📁 Project Structure

```
careerment/
├── public/
├── src/
│   ├── components/
│   │   ├── InterviewBanner.jsx       # Auto-dismissing interview reminder
│   │   ├── InterviewBanner.module.css
│   │   ├── JobDetailModal.jsx        # Full job detail popup modal
│   │   ├── JobDetailModal.module.css
│   │   ├── SearchBar.jsx             # Reusable search input
│   │   └── SearchBar.module.css
│   │
│   ├── context/
│   │   ├── ApplicationContext.jsx    # Global state — applied jobs, reschedule
│   │   └── DarkModeContext.jsx       # Dark/light theme toggle with persistence
│   │
│   ├── hooks/
│   │   └── useLocalStorage.js        # Custom hook for localStorage sync
│   │
│   ├── layouts/
│   │   └── MainLayout.jsx            # Navbar + page wrapper
│   │
│   ├── pages/
│   │   ├── Home.jsx                  # Landing hero page
│   │   ├── Home.module.css
│   │   ├── Jobs.jsx                  # Job board + Applied jobs tabs
│   │   ├── Jobs.module.css
│   │   ├── ApplicationDetail.jsx     # Individual application detail view
│   │   ├── ApplicationDetail.module.css
│   │   ├── ApplicationForm.jsx       # Add / Edit application form
│   │   ├── ApplicationForm.module.css
│   │   ├── Analytics.jsx             # Stats + Recharts dashboard
│   │   └── Analytics.module.css
│   │
│   ├── services/
│   │   ├── applicationService.js     # localStorage CRUD helpers
│   │   └── mockJobs.js               # 58+ seeded job listings dataset
│   │
│   ├── styles/
│   │   └── App.css                   # Global base styles & CSS variables
│   │
│   ├── utils/
│   │   ├── helpers.js                # Date formatters, status color mapping
│   │   └── validationSchema.js       # Yup schema for ApplicationForm
│   │
│   ├── App.jsx                       # Root component + route definitions
│   └── main.jsx                      # React DOM entry point
│
├── index.html
├── vite.config.js
└── package.json
```

---

## 🔄 App Flow

```
User visits /
    └── Home (Hero, stats, CTA buttons)
         ├── Browse Jobs → /jobs
         │       ├── [Tab] Available Jobs (56 listings)
         │       │       ├── Search Bar (live filter)
         │       │       ├── Job Card → Click → JobDetailModal
         │       │       └── "View & Apply" → adds to ApplicationContext
         │       └── [Tab] Applied Jobs (4 applications)
         │               ├── Status Badges (Offer / Rejected / Interview Scheduled)
         │               └── Interview Reschedule (one-time date picker)
         └── View Analytics → /analytics
                 ├── KPI Cards (Applications, Interviews, Offers, Rejections, Rate)
                 ├── Pie Chart — Status Distribution
                 └── Line Chart — Monthly Applications
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- npm >= 9

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/careerment.git
cd careerment

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🗺 Routes

| Route | Page | Description |
|---|---|---|
| `/` | Home | Landing page with hero and stats |
| `/jobs` | Jobs | Browse all jobs + Applied jobs tab |
| `/applications/new` | ApplicationForm | Manually add a new application |
| `/applications/:id` | ApplicationDetail | View a single application |
| `/applications/:id/edit` | ApplicationForm | Edit an existing application |
| `/analytics` | Analytics | Charts and KPI dashboard |

---

## 🎨 Design System

- **Color Palette**: Deep navy `#13131f` backgrounds with indigo/purple `#7c3aed` – `#6366f1` accent gradients
- **Typography**: System font stack with `letter-spacing` tuned for labels and headings
- **Dark Mode**: CSS variables swapped via `data-theme` attribute on `<html>`
- **CSS Modules**: Every page and component has a dedicated `.module.css` — zero global class leakage
- **Micro-animations**: Hover lifts, shimmer badges, and smooth tab transitions throughout

---

## 📦 Key Dependencies

```json
{
  "react": "^19.2.4",
  "react-dom": "^19.2.4",
  "react-router-dom": "^7.13.2",
  "recharts": "^3.8.0",
  "react-hook-form": "^7.72.0",
  "yup": "^1.7.1",
  "@hookform/resolvers": "^5.2.2",
  "axios": "^1.13.6",
  "date-fns": "^4.1.0",
  "react-icons": "^5.6.0"
}
```

---

## 🙌 Author

**Sujal Patel** — Year 1, Term 3 React Project

---

<div align="center">

*Built with ❤️ using React + Vite*

</div>
