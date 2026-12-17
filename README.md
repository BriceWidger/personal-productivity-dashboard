# Personal Productivity Dashboard

A clean, local-first productivity dashboard built with Next.js, TypeScript, and Tailwind CSS.

## Features

- Coding session tracking with notes
- Daily and weekly goal progress
- Job application tracking
- Task management with completion states
- Demo data seeded on first load

## Tech Stack

- Next.js 16
- TypeScript
- Tailwind CSS 4
- Browser localStorage (no backend required)

## Run Locally

Node.js 20.9 or later is required.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
npm start
```

## Project Structure

- `app/page.tsx` - dashboard layout
- `app/CodingSessionTracker.tsx` - session tracker
- `app/GoalTracker.tsx` - goals and progress
- `app/JobApplicationLog.tsx` - application tracker
- `app/TodoList.tsx` - todo manager
