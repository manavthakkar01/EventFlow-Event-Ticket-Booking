
# EventFlow – Event Ticket Booking System

A full-stack event ticket booking platform developed for the Incubyte Software Craftsperson Apprentice assessment.

## Technology Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT authentication
- Jest and Supertest

### Frontend
- React.js
- Vite
- Tailwind CSS
- Vitest
- React Testing Library

## Project Structure

```text
eventflow/
├── backend/
│   ├── src/
│   ├── tests/
│   └── package.json
├── frontend/
│   ├── src/
│   └── package.json
├── prompts/
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js 20.19 or newer
- npm
- MongoDB Atlas account
- Git

## Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env` using `.env.example` and configure:

- PORT
- MONGODB_URI
- JWT_SECRET
- JWT_EXPIRES_IN
- ADMIN_EMAIL
- ADMIN_PASSWORD

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

Health endpoint: `http://localhost:5000/api/health`

## Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## Testing

### Backend

```bash
cd backend
npm test
npm run lint
npm run format:check
```

### Frontend

```bash
cd frontend
npm test
npm run lint
npm run build
```

## Verified Initial Test Results

### Backend
- Infrastructure tests: 4 passed.
- ESLint: passed.
- Prettier: passed.
- MongoDB replica-set transaction test: passed.

### Frontend
- Vitest: 1 test passed.
- ESLint: passed.
- Vite production build: passed.

## My AI Usage

AI tools were used as development assistants during the initial project setup, configuration, troubleshooting, and debugging.

AI-assisted work was reviewed and tested locally. Implementation decisions, code changes, and test results are verified as the project progresses.

Complete AI conversation exports will be maintained in the `prompts/` directory in accordance with the assessment requirements.

## Project Status

Initial project setup and infrastructure verification completed. Authentication, event management, ticket booking, and cancellation features are planned for subsequent development phases.
