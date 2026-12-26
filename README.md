# ApplyTrack — Job Application Tracker

A responsive React dashboard for tracking job applications. Built with React, Vite, React Router, Lucide icons and browser Local Storage.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Features
- Dashboard totals and status overview
- Add, view, edit and delete applications
- Search by company, role or location
- Filter by status and job type
- Sort by application date
- Export filtered applications to CSV
- Local Storage persistence
- Light/dark theme
- Responsive sidebar and layouts

## Notes
The project starts with sample applications to demonstrate the dashboard. They are stored in Local Storage after the first load. Clear browser Local Storage for `applytrack_applications_v1` to reset the sample data.

## Deploy to Vercel
1. Push this project to a GitHub repository.
2. Sign in to Vercel and import the repository.
3. Vercel detects Vite automatically.
4. Use `npm run build` as the build command and `dist` as the output directory.
5. Deploy.

## GitHub
```bash
git init
git add .
git commit -m "Build ApplyTrack job application tracker"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```
