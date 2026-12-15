# Schedule Snap

Schedule Snap is a fast and efficient availability planner. Users can create an event, share a response link, and select the times when they are available. Results show how many participants are available for each time slot.

## Features

- Create, view, edit, and delete events
- Shareable event response links
- Weekly scheduling grid with time slots
- Participant responses stored in Cloudflare D1
- Shared availability results with percentage levels
- Organizer keys for event editing and deletion
- Local storage for remembering events created in the current browser

## Technology

- React with Vite
- React Router
- Cloudflare Worker API
- Cloudflare D1 database
- Wrangler for local development and deployment

## Project structure

```text
src/
  components/        Reusable UI components
  pages/             Route-level page components
  utils/api.js       Frontend functions for calling the Worker
  utils/storage.js   Locally remembered organizer event keys
  utils/scheduler.js Date and scheduling-grid helpers
worker/
  index.js          Cloudflare Worker API
migrations/
  *.sql             D1 database migrations
scripts/
  test-worker.js    Node smoke test for the API
```

## Run locally

Install dependencies:

```bash
npm install
```

Create `.env.local` in the project root:

```text
VITE_API_URL=http://localhost:8787
```

Start the Worker in one terminal:

```bash
npx wrangler dev
```

Start the React app in another terminal:

```bash
npm run dev
```

## Useful commands

```bash
npm run dev          # Start the Vite frontend
npm run build        # Create a production frontend build
npm run preview      # Preview the production build locally
npm run lint         # Run ESLint
npm run test:worker  # Run the Worker API smoke test
```

The smoke test creates a temporary event, tests event and response operations, and deletes the temporary event at the end.

## API routes

Public event routes:

```text
GET    /api/health
POST   /api/events
GET    /api/events/:eventId
POST   /api/events/:eventId/responses
PATCH  /api/events/:eventId/responses/:responseId
```

Organizer-authorized routes:

```text
PATCH  /api/events/:eventId
DELETE /api/events/:eventId
```

## Current limitations

- Losing local storage means losing convenient organizer access.
- Authentication and cross-device event management are not implemented.
- CORS currently allows all origins.
- There is no rate limiting yet.
- Event and response deletion authorization can be expanded later.

The next major security improvement would be replacing organizer keys with account-based authentication, such as Clerk, once the core scheduling experience is stable.
