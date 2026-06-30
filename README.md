# Neeraj Kumar — Developer Portfolio

A production-quality personal portfolio built with React, TypeScript, Vite and Tailwind CSS — designed for college placements and recruiter-facing presentation.

Live sections: Hero · About · Education · Skills · Projects · Certifications · GitHub Stats · Resume · Contact.

---

## Features

- Modern dark/light theme (dark by default) with persisted preference
- Glassmorphism cards, gradient accents, animated grid background
- Framer Motion animations: fade, slide, zoom, stagger, scroll-reveal, hover glow
- Typing-effect hero headline cycling through role titles
- Fully data-driven Projects section — search, category filters, and a details modal, all sourced from `src/data/projects.ts`
- Live GitHub stats (profile, followers, latest repos) fetched from the public GitHub REST API
- Contact form with client-side validation, EmailJS integration, and toast notifications
- Sticky navbar with scroll-spy active section highlighting and a mobile hamburger menu
- Scroll progress bar, animated back-to-top button, custom cursor (desktop only), animated loader
- 404 page, SEO meta tags (Open Graph + Twitter), `robots.txt`, `sitemap.xml`
- Fully responsive: desktop, laptop, tablet, mobile
- Clean, modular, typed architecture — no content hardcoded inside components

---

## Tech Stack

| Layer        | Tech                                   |
|--------------|------------------------------------------|
| Framework    | React 18 + Vite                         |
| Language     | TypeScript                              |
| Styling      | Tailwind CSS                            |
| Animation    | Framer Motion                           |
| Icons        | Lucide React, React Icons               |
| Routing      | React Router DOM                        |
| Email        | EmailJS (`@emailjs/browser`)            |
| Notifications| React Hot Toast                         |

---

## Folder Structure

```
Portfolio/
├── README.md
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── index.html
├── public/
│   ├── favicon.ico
│   ├── resume.pdf
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── vite-env.d.ts
│   ├── pages/
│   │   ├── Home.tsx
│   │   └── NotFound.tsx
│   ├── components/
│   │   ├── layout/        # Navbar, Footer, BackToTop
│   │   ├── sections/      # Hero, About, Education, Skills, Projects, ...
│   │   └── ui/             # Button, SectionTitle, ProjectCard, Modal, ...
│   ├── data/               # personalInfo, projects, skills, certifications, education, socialLinks
│   ├── hooks/               # useTheme, useScrollProgress, useGitHubStats
│   ├── utils/                # constants, animations, helpers
│   ├── types/                 # shared TypeScript interfaces
│   └── assets/                 # images, icons, logos
```

---

## Getting Started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

To build for production:

```bash
npm run build
npm run preview
```

---

## Customization

### Update personal details
Edit `src/data/personalInfo.ts` — name, roles, bio, contact info, resume path.

### Add or edit a project
Open `src/data/projects.ts` and append a new object to the `projects` array:

```ts
{
  id: "your-project-id",
  title: "Project Title",
  shortDescription: "One-line summary shown on the card.",
  longDescription: "Full description shown in the modal.",
  technologies: ["React", "TypeScript"],
  features: ["Feature one", "Feature two"],
  github: "https://github.com/you/repo",
  liveDemo: "https://your-demo-url.com", // optional
  image: "/assets/images/your-image.jpg",
  category: "Frontend", // must match a value in ProjectCategory
  status: "Completed",
  date: "2026",
  tags: ["tag-one", "tag-two"],
  difficulty: "Intermediate",
}
```

The Projects section maps over this array automatically — no component changes required. New categories should also be added to the `projectCategories` array in the same file and to the `ProjectCategory` type in `src/types/index.ts`.

### Update skills, certifications, or education
Edit the corresponding file in `src/data/`. Each is a typed array consumed directly by its section component.

### Connect the contact form (EmailJS)
1. Create a free account at [emailjs.com](https://www.emailjs.com/).
2. Create an Email Service and an Email Template.
3. Copy your Service ID, Template ID, and Public Key into `src/utils/constants.ts`:

```ts
export const EMAILJS_CONFIG = {
  serviceId: "service_xxxxxxx",
  templateId: "template_xxxxxxx",
  publicKey: "your_public_key",
};
```

Until configured, the form simulates a successful send so the UI remains fully testable.

### Update the GitHub username
Change `GITHUB_USERNAME` in `src/utils/constants.ts`. The GitHub Stats section fetches live data from the public GitHub API — no token required for public profile data.

### Theme tokens
Color, font, and animation tokens live in `tailwind.config.js` under `theme.extend`. Update the `base`, `ink`, and `signal` color scales to re-skin the entire site from one place.

---

## Deployment

This is a static Vite build — deploy the `dist/` folder to any static host.

**Vercel**
```bash
npm i -g vercel
vercel
```

**Netlify**
```bash
npm run build
# drag-and-drop the dist/ folder into Netlify, or connect the repo
# Build command: npm run build
# Publish directory: dist
```

**GitHub Pages**
```bash
npm run build
# push the dist/ folder to a gh-pages branch, or use an action like
# peaceiris/actions-gh-pages
```

Remember to update `SITE.url` in `src/utils/constants.ts` and the canonical URLs in `index.html` / `public/sitemap.xml` to match your deployed domain.

---

## License

This project is free to use and modify for personal portfolio purposes.
