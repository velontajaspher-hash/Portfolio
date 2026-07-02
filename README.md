# Full-Stack Developer Portfolio

Modern single-page portfolio for Jaspher D. Velonta, built with:

- Next.js
- React
- Tailwind CSS
- Lucide Icons
- Typed.js
- Framer Motion

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Customize

- Main profile, skills, projects, and social links: `src/data/site-data.ts`
- Page metadata: `src/app/layout.tsx`
- Global styling and responsive layout: `src/app/globals.css`

## Deploy free on Vercel

1. Push this project to GitHub.
2. Go to `https://vercel.com/new`.
3. Import the GitHub repository.
4. Keep the detected framework as `Next.js`.
5. Use these defaults:
   - Build command: `npm run build`
   - Output directory: `.next`
   - Install command: `npm install`
6. Click `Deploy`.
7. After deployment, update `metadataBase` and Open Graph URLs in `src/app/layout.tsx` to your live domain.

## Deploy free on Netlify

1. Push this project to GitHub.
2. Go to `https://app.netlify.com/start`.
3. Import the GitHub repository.
4. Use these build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Netlify should detect Next.js and apply the Next runtime automatically.
6. Click `Deploy site`.
7. After deployment, update `metadataBase` and Open Graph URLs in `src/app/layout.tsx` to your live domain.

## Production notes

- Replace `profile.resumeUrl` in `src/data/site-data.ts` with a real PDF path or hosted resume URL.
- Connect the contact form to Netlify Forms, Resend, EmailJS, or a Next.js API route before using it for live messages.
- Replace placeholder social URLs with final profile links.
