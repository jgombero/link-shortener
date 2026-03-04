# Link Shortener Interview Project

This repository contains a monorepo scaffold. It includes:

- **Express backend**
- **React frontend**
- **Shared TypeScript package** for content shared between services
- **npm workspaces** for monorepo management

---

## Project Structure

```
apps/
  api/      Express backend
  web/      React frontend (Vite)

packages/
  shared/   Shared content used by frontend and backend
```

## Requirements

- Node.js ≥ 18
- npm ≥ 9

---

## Installation

Clone the repository and install dependencies:

```bash
npm install
```

---

## Running the Applications

Start the backend:

```bash
npm run dev -w api
```

Start the frontend:

```bash
npm run dev -w web
```

The apps will be available at:

Frontend  
http://localhost:5173

Backend  
http://localhost:3000

---

## Running Tests

Backend tests:

```bash
npm run test -w api
```

---
