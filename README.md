# ZIELO — zieleń bez trosk

Next.js 14 + Tailwind CSS website for ZIELO garden care company.

## Quick Start

```bash
npm install
npm run dev
```

## Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

Or connect your GitHub repo at vercel.com.

## Project Structure

```
app/
  layout.tsx      # Root layout with SEO metadata
  page.tsx        # Main landing page
  globals.css     # Global styles + Tailwind

components/
  Nav.tsx         # Fixed header with mobile menu
  FadeIn.tsx      # Intersection Observer scroll animation
  ContactForm.tsx # Contact form (wire up to your email service)

public/
  favicon.svg     # SVG favicon
  robots.txt      # SEO robots file
```

## Contact Form

In `ContactForm.tsx`, replace the `handleSubmit` function with your preferred service:
- [Formspree](https://formspree.io): `fetch('https://formspree.io/f/YOUR_ID', ...)`
- [Resend](https://resend.com): use their Next.js API route example
- [Nodemailer](https://nodemailer.com): create `app/api/contact/route.ts`

## Brand Colors

| Token | Hex | Usage |
|-------|-----|-------|
| Primary green | `#61B01F` | Buttons, accents, highlights |
| Secondary blue | `#01315C` | Headings, hero, dark sections |
| Accent yellow | `#CAAE11` | Partner accent |
| Accent sky | `#6AB2E4` | Dark section accents |
| Green light | `#f0f8e6` | Background surfaces |
