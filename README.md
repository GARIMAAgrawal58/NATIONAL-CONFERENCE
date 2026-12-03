# National Conference frontend

A React + Vite frontend prototype for the National Conference hosted by BSA College of Engineering & Technology, Mathura. The site includes public conference information, simulated registration and paper workflows, an author workspace, and a mock organizer console.

## Start the frontend

1. Install packages once: `npm.cmd install`
2. Start Vite: `npm.cmd run dev`
3. Open the local URL printed by Vite, usually `http://localhost:5173/`.

In VS Code, use **Terminal → Run Task… → Frontend: Start Vite** to launch the configured development task.

The frontend API base URL is configured by `VITE_API_BASE_URL` in the project-root `.env` file. `.env.example` contains a safe local placeholder. The current prototype workflows still use mock/demo services and do not send requests to the API client.

## Routes

Public pages: Home, About, Call for Papers, Tracks, Important Dates, Speakers, Committee, Schedule, Registration, Paper Submission, Payment, Downloads, Announcements, Publication Information, Upcoming Events, and Contact.

Account pages: Login, Create Account, and Forgot Password.

Author portal: Overview, My Papers, Submit Paper, Registration, Payments, and Profile under `/dashboard`.

Organizer console: Demo sign-in plus Overview, Participants, Registrations, Papers, Reviewers, Payments, Speakers, Committee, Tracks, Schedule, Announcements, Downloads, and Settings under `/admin`.

## Prototype boundaries

- No backend, database, real authentication, payment gateway, email sending, or upload service is connected.
- Author and admin records are mock data. Admin edits remain in local component state and reset on refresh.
- Conference title, final theme, dates, fees, publication arrangements, speakers, committee, and contact details are not confirmed. Update centralized data only after official information is supplied.
- Proposed tracks and demonstration schedule content are labeled as such.

## Build

Run `npm.cmd run build` to create the production bundle in `dist/`.
