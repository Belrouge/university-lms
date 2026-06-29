# EduSphere LMS — University Learning Management System

## Project Overview

EduSphere is a multi-page **University LMS** (Learning Management System) built with React. It allows students to browse courses, view detailed course information, learn about the institution, and get in touch — all within a polished, responsive single-page application.

### Pages

| Page | Route (state) | Description |
|------|--------------|-------------|
| **Home** | `home` | Hero section, stats, featured courses, CTA |
| **Courses** | `courses` | Full course listing with live search and level filters |
| **Course Detail** | `detail` | Dynamic page per course — curriculum, instructor, enroll |
| **About** | `about` | Team profiles, company timeline, values |
| **Contact** | `contact` | Contact info + validated contact form |

---

## Technologies Used

| Technology | Purpose |
|-----------|---------|
| **React 18** | UI library (functional components, hooks) |
| **Vite** | Build tool and dev server |
| **useState** | Local UI state (navigation, form, filters, enrollment) |
| **useEffect** | API call on component mount |
| **Custom Hook** (`useCourses`) | Encapsulates fetch logic, loading & error states |
| **JSONPlaceholder API** | Free dummy REST API (`/posts?_limit=12`) |
| **Vanilla CSS** | Full responsive stylesheet with CSS variables |

---

## Folder Structure

```
university-lms/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx               # Root component + routing state
    ├── styles.css            # Global stylesheet
    ├── components/
    │   ├── Header.jsx        # Reusable nav bar
    │   ├── Footer.jsx        # Reusable footer
    │   ├── CourseCard.jsx    # Reusable course card
    │   └── ContactForm.jsx   # Reusable form with validation
    ├── pages/
    │   ├── HomePage.jsx      # Home page
    │   ├── CoursesPage.jsx   # Dynamic course listing
    │   ├── CourseDetailPage.jsx  # Dynamic detail view
    │   ├── AboutPage.jsx     # About page
    │   └── ContactPage.jsx   # Contact page
    └── hooks/
        └── useCourses.js     # Custom hook for API data fetching
```

---

## Key Features

### Routing
Client-side routing is implemented via **React state** (`useState` in `App.jsx`). The `navigate(page, data)` function updates `currentPage` and optionally passes a selected course for the detail page — mimicking React Router's functionality without an external dependency.

### Reusable Components
- `<Header />` — sticky navbar, highlights active page, responsive
- `<Footer />` — brand info, site links, copyright
- `<CourseCard />` — accepts a `course` prop and `onClick` handler; used on both Home and Courses pages
- `<ContactForm />` — self-contained form with controlled inputs, client-side validation, and a simulated async submission

### API Integration
`useCourses.js` fetches 12 posts from `https://jsonplaceholder.typicode.com/posts?_limit=12` and transforms them into rich course objects. It exposes `{ courses, loading, error, refetch }` for use in any page.

### Loading & Error States
- A spinning loader is shown while the API call is in progress
- A styled error box with a **Retry** button appears on failure
- Empty state message shown when search/filter returns no results

### Form Validation (ContactForm)
- All fields required; email validated with regex
- Per-field error messages displayed inline
- Submit button disabled during submission
- Success state replaces the form on completion

---

## How to Run the Project Locally

### Prerequisites
- Node.js v18 or higher
- npm v9 or higher

### Steps

```bash
# 1. Clone or unzip the project
cd university-lms

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open your browser at **http://localhost:5173**

### Build for Production

```bash
npm run build    # Outputs to /dist
npm run preview  # Preview the production build locally
```

---

## API Used

**JSONPlaceholder** — `https://jsonplaceholder.typicode.com`

- Endpoint: `GET /posts?_limit=12`
- Returns 12 post objects which are transformed into course data (title, description, category, instructor, etc.)
- No authentication required; free and reliable for demos

---

## GitHub Repository

> **[https://github.com/your-username/university-lms](https://github.com/your-username/university-lms)**  
> *(Replace with your actual repository URL after pushing)*

### To push to GitHub:
```bash
git init
git add .
git commit -m "Initial commit: EduSphere University LMS"
git remote add origin https://github.com/your-username/university-lms.git
git push -u origin main
```

---

## Screenshots

| Page | Description |
|------|-------------|
| Home | Hero banner, stats grid, 3 featured courses |
| Courses | Search bar, level filters, 12 course cards from API |
| Detail | Course thumb, description, 6-lesson curriculum, enroll button |
| About | Timeline, 4 team cards, 4 value cards |
| Contact | Info panel + validated contact form |

---

*Built for Task 5 — React Multi-Page Application submission.*
