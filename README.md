# Durai Murugan S — Retro Digital Developer Portfolio

A responsive, high-performance **Retro Digital** personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   ├── projects/                 # Conceptual SVG diagrams & future project covers
│   └── resume/                   # Place Durai_Murugan_S_Resume.pdf here
├── src/
│   ├── components/
│   │   ├── BackToTop.tsx
│   │   ├── DMMonogram.tsx
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectModal.tsx
│   │   └── SectionHeading.tsx
│   ├── data/
│   │   ├── certifications.ts     # Verified resume certifications
│   │   ├── experience.ts         # Verified resume internships
│   │   ├── profile.ts            # Personal info, education, about & links
│   │   ├── projects.ts           # ★ Single source of truth for all projects
│   │   └── skills.ts             # Resume + verified GitHub technologies
│   ├── hooks/
│   │   └── useTypingEffect.ts
│   ├── sections/
│   │   ├── AboutSection.tsx
│   │   ├── CertificationsSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── SkillsSection.tsx
│   ├── styles/
│   │   └── index.css
│   ├── utils/
│   │   └── projectHelpers.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build locally
npm run preview
```

## How to Add a New Project in the Future

You never need to edit any React component to add, edit, or remove projects.

1. **(Optional)** Put a screenshot or cover image inside `public/projects/`, for example:
   `public/projects/my-app.png`
2. Open [`src/data/projects.ts`](src/data/projects.ts).
3. Append a new entry to the `PROJECTS` array:

```ts
{
  id: 'my-new-project',
  title: 'My New Project',
  description: 'A clear description of what the project builds and solves.',
  category: 'Web Development', // Existing or new category (filter pill is auto-generated!)
  technologies: ['React', 'TypeScript', 'Python'],
  githubUrl: 'https://github.com/DuraiMuruganS/my-new-project', // optional
  liveUrl: 'https://my-new-project.vercel.app', // optional (button hides if empty)
  image: '/projects/my-app.png', // optional (fallback art renders if omitted)
  featured: true, // optional (shows Featured badge and appears under Featured tab)
}
```

4. Save the file — the project card, modal view, and project count update automatically.

- Unavailable `githubUrl` or `liveUrl` values automatically hide their buttons instead of showing broken links.

## Adding Your Resume PDF

1. Place your PDF file at:
   ```text
   public/resume/Durai_Murugan_S_Resume.pdf
   ```
2. The **Download Resume** button in the Hero section automatically links to `/resume/Durai_Murugan_S_Resume.pdf` with the HTML `download` attribute.

## Deployment

### Vercel
1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repository.
3. Vercel automatically detects **Vite**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**.

### Netlify
1. Push this project to a GitHub repository.
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import an existing project**.
3. Configure:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
4. Click **Deploy site**.

## Verification Notes

- Public GitHub repositories were inspected via the GitHub REST API.
- Only verified resume and public GitHub details are included.
- Contact section provides direct Email, Phone, GitHub, and LinkedIn links.
