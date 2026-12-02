# Marri Kushwanth – Portfolio

React + TypeScript + Vite + Tailwind CSS + Framer Motion. All content comes from `src/data/*` and `src/lib/site.ts`, based on the resume.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run lint       # TypeScript check
npm run build      # type-check + production build into dist/
npm run preview
```

## Update content
- Projects: `src/data/projects.ts` (add `github` / `demo` only when the URL is real; the Leave Management and Parkinson's cards currently have none)
- Certifications: `src/data/certifications.ts` (add `url` for a verification link)
- Experience / skills: `src/data/experience.ts`, `src/data/skills.ts`
- Contact details and profile links: `src/lib/site.ts`
- Resume: replace `public/Marri_Kushwanth_Resume.pdf` (keep the filename)
- Photo: `public/profile.jpg` and `public/profile.webp` (the original is kept in `src/assets/original/`). The supplied photo is 200×200 px; a 600×600+ original will look sharper.

## Contact form (EmailJS)
1. Create a free account at emailjs.com, add an email service and a template using the variables `from_name`, `from_email`, `subject`, `message`.
2. Copy `.env.example` to `.env` and fill in `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`. These are public client-side keys; never put private keys in the frontend.
3. In EmailJS, restrict allowed origins to your Vercel domain. Until configured, the form tells visitors to email directly.

## Deploy on Vercel
1. Push the project to a GitHub repository.
2. In Vercel choose **Add New → Project**, import the repo (framework: Vite, build `npm run build`, output `dist`; `vercel.json` already sets this).
3. Add the three `VITE_EMAILJS_*` variables under **Settings → Environment Variables**, then redeploy.
4. Replace `YOUR-DOMAIN.vercel.app` in `public/robots.txt` and `public/sitemap.xml`. For link previews, set `og:image` in `index.html` to the full URL `https://YOUR-DOMAIN.vercel.app/profile.jpg`.

## Project screenshots
Project cards show an overview diagram built from the resume. To use a real screenshot, put the image in `public/projects/` and set `image: '/projects/name.webp'` on that project in `src/data/projects.ts`.
