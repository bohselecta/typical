# Typical — The Illusion of the Gate

A dark editorial single-page manifesto site built with Next.js, TypeScript, and Tailwind CSS.

**Live repo:** [github.com/bohselecta/typical](https://github.com/bohselecta/typical)

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Project Structure

- `content/manifesto.ts` — All manifesto copy, stats, and accordion content
- `components/` — Section components and shared UI (accordion, stat cards, etc.)
- `app/` — Next.js App Router layout and page

## Deploy to Vercel

1. Push this project to [bohselecta/typical](https://github.com/bohselecta/typical) on the `main` branch.
2. In [Vercel](https://vercel.com/new), click **Import Project**.
3. Connect the `bohselecta/typical` GitHub repository.
4. Vercel auto-detects Next.js — no environment variables required.
5. Click **Deploy**.

Subsequent pushes to `main` will trigger automatic redeployments.

## Content Updates

Edit `content/manifesto.ts` to update copy, statistics, accordion data, or navigation links. No CMS required.
