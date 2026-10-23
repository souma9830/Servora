# Servora

> Proprietary hyperlocal service platform connecting verified consumers with nearby service professionals.

---

## Notice

**CONFIDENTIAL & PROPRIETARY**  
This repository and its source code are the proprietary and confidential property of Servora. Unauthorized copying, distribution, reproduction, or disclosure of any portion of this repository via any medium is strictly prohibited. Access is restricted to authorized team members only.

---

## System Overview

Servora is an enterprise-grade hyperlocal on-demand service marketplace designed to bridge service consumers and verified independent service professionals. The platform supports end-to-end service discovery, real-time availability scheduling, direct chat and communication, and lifecycle booking management.

Supported service domains include:

- Electrical installations and maintenance
- Plumbing and sanitation
- Carpentry and woodworking
- Deep cleaning and housekeeping
- General home repairs and facility maintenance
- Specialized on-demand local trade services

---

## Architecture Overview

The system is organized into a modular full-stack architecture comprising a decoupled client application, an API service layer, a distributed message bus and cache, and a document data store.

### Core Modules

- **Web Application Client (`client/`)**: Single-page application built on React, Vite, and Tailwind CSS. Provides separate workflow interfaces for consumers and service professionals.
- **API Server (`server/`)**: Modular Node.js / Express backend implementing RESTful APIs, JWT session authorization, rate limiting, and business logic.
- **Real-Time Engine**: Socket.IO integration facilitating live messaging, presence detection, typing indicators, and real-time status notifications.
- **Data Persistence**: MongoDB managed via Mongoose schemas with indexing on geospatial coordinates and user records.
- **Cache & Queue Layer**: Redis integration managing distributed caching, rate-limit persistence, and background task queues (BullMQ).

---

## Repository Structure

```text
Servora/
├── client/                     # Frontend client workspace
│   ├── public/                 # Static public assets
│   ├── src/                    # Source components, pages, hooks, state
│   ├── tests/                  # Client verification suites
│   ├── package.json            # Client dependencies and scripts
│   └── vite.config.js          # Vite build configuration
├── server/                     # Backend API workspace
│   ├── config/                 # Service and database configurations
│   ├── controllers/            # Route controllers and business handlers
│   ├── middleware/             # Auth, validation, rate limiting, and error handling
│   ├── models/                 # Mongoose schema definitions
│   ├── routes/                 # REST API route definitions
│   ├── tests/                  # Server test verification scripts
│   ├── package.json            # Server dependencies and scripts
│   └── server.js               # Application entry point
├── docs/                       # Internal technical specifications
│   ├── API_SPECIFICATION.md    # Endpoint specifications
│   ├── ARCHITECTURE.md         # System design and data flow
│   ├── DEVELOPER_GUIDE.md      # Internal developer guidelines
│   └── ...
├── docker-compose.yml          # Local multi-container development configuration
├── .env.example                # Canonical environment variable template
└── README.md                   # System technical documentation
```

---

## Core Capabilities

### Consumer Workflows

- Account lifecycle management with JWT-based session security
- Geolocation-based service provider discovery and distance calculation
- Provider profile inspection with ratings, verified skills, and catalog pricing
- Direct booking creation with time slot selection
- In-platform real-time messaging and status updates
- Verified post-service reviews and ratings

### Provider Workflows

- Professional profile configuration, skill designations, and service catalog management
- Real-time availability scheduling and booking request management
- Direct messaging and client interaction
- Performance metrics, feedback history, and booking status controls

### Platform Infrastructure

- Role-based access control (RBAC) and CSRF protection
- Geospatial indexing for optimized radius queries
- Automated booking lifecycle status transitions
- Email dispatch and notification integrations (Brevo)
- Redis-backed rate limiting and brute-force protection

---

## Application Workflow

```text
Consumer                          Platform / Engine                         Provider
   |                                     |                                     |
   |-- 1. Search by Category/Location -->|                                     |
   |                                     |-- Query Geospatial Index            |
   |<- 2. Ranked Provider List ----------|                                     |
   |                                     |                                     |
   |-- 3. Select Time & Submit Request ->|                                     |
   |                                     |-- 4. Dispatch Booking Notification->|
   |                                     |                                     |
   |                                     |<- 5. Accept / Confirm Booking ------|
   |<- 6. Booking Confirmation ----------|                                     |
   |                                     |                                     |
   |<======== 7. Real-Time Chat / Status Updates (Socket.IO) =================>|
   |                                     |                                     |
   |-- 8. Mark Complete & Submit Review->|                                     |
   |                                     |-- 9. Update Metrics & Balances ---->|
```

---

## Technology Stack

### Frontend Client

- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router DOM v6
- **Styling**: Tailwind CSS, PostCSS, Lucide Icons
- **Animation**: Framer Motion
- **Internationalization**: i18next
- **Sockets**: Socket.IO Client

### Backend Service

- **Runtime**: Node.js (v18+ LTS)
- **Framework**: Express.js
- **Authentication**: JSON Web Tokens (JWT), Bcrypt
- **Security**: Helmet, Express Rate Limit, Cookie Parser, CSRF mitigation
- **Real-Time Communication**: Socket.IO
- **Background Tasks**: BullMQ, Node Cron

### Persistence & Storage

- **Primary Database**: MongoDB (Mongoose ODM)
- **Caching & Queues**: Redis (ioredis)
- **File Handling**: Multer

### Infrastructure & Tooling

- **Containerization**: Docker, Docker Compose
- **Code Standards**: ESLint, Prettier

---

## Local Development Setup

### Prerequisites

Verify the following tools are installed in your development environment:

- Node.js 18.x or higher
- npm (Node Package Manager)
- MongoDB instance (local service or MongoDB Atlas cluster)
- Redis instance (local service or managed cloud instance)
- Docker Desktop (optional, for containerized execution)

---

### Backend Service Configuration

1. Change directory to the server module:

   ```bash
   cd server
   ```

2. Install server dependencies:

   ```bash
   npm install
   ```

3. Provision your local environment configuration:

   ```bash
   cp ../.env.example .env
   ```

   Configure `.env` with appropriate local database and authentication credentials:

   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/Servora
   JWT_SECRET=your_secure_development_secret
   CLIENT_URL=http://localhost:5173
   ```

4. Launch the server in development mode:
   ```bash
   npm run dev
   ```
   The backend API will initialize on `http://localhost:5000`.

---

### Frontend Client Configuration

1. In a separate terminal session, navigate to the client workspace:

   ```bash
   cd client
   ```

2. Install client dependencies:

   ```bash
   npm install
   ```

3. Provision client environment settings if required:

   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. Launch the Vite development server:
   ```bash
   npm run dev
   ```
   The application dashboard will be accessible at `http://localhost:5173`.

---

## Containerized Deployment (Docker)

To run the complete stack including MongoDB, Redis, API server, and web client within isolated containers:

1. Launch services via Docker Compose:

   ```bash
   JWT_SECRET="internal-development-secret-key" docker compose up --build
   ```

2. Verify operational services:
   - Web Application: `http://localhost:5173`
   - API Service: `http://localhost:5000`
   - MongoDB: `localhost:27017`
   - Redis: `localhost:6379`

3. Terminate containers:

   ```bash
   docker compose down
   ```

4. Terminate containers and purge persisted data volumes:
   ```bash
   docker compose down -v
   ```

---

## Environment Variables Reference

| Variable             | Description                                           | Context | Required                     |
| :------------------- | :---------------------------------------------------- | :------ | :--------------------------- |
| `PORT`               | Port number on which the API server listens           | Server  | Yes (Default: 5000)          |
| `MONGODB_URI`        | Connection URI for the MongoDB database instance      | Server  | Yes                          |
| `JWT_SECRET`         | Cryptographic secret for signing and verifying tokens | Server  | Yes                          |
| `CLIENT_URL`         | Permitted origin for CORS configuration               | Server  | Yes                          |
| `REDIS_URL`          | Connection URL for Redis cache and BullMQ queues      | Server  | Optional (Defaults to local) |
| `BREVO_API_KEY`      | API key for transactional email delivery              | Server  | Optional                     |
| `BREVO_SENDER_NAME`  | Display name for system transactional emails          | Server  | Optional                     |
| `BREVO_SENDER_EMAIL` | Sender address for system transactional emails        | Server  | Optional                     |
| `VITE_API_URL`       | Base endpoint URL consumed by the client application  | Client  | Yes                          |

_Security Policy: Do not commit `.env` files or hardcoded credentials to version control._

---

## Testing & Quality Assurance

### Server Verification Suites

Execute automated verification scripts:

```bash
cd server
npm test
npm run test:new
```

### Client Verification Suites

Run frontend test suites:

```bash
cd client
npm run test:worker-vcard
npm run test:recent-workers
npm run test:comparison-export
```

### Code Formatting and Linting

```bash
npm run format:check
npm run format
```

---

## Internal Documentation Index

Refer to the internal engineering guides located in `docs/` for detailed architectural and implementation specifications:

- `docs/ARCHITECTURE.md` - In-depth system design, data flow diagrams, and schema details.
- `docs/API_SPECIFICATION.md` - REST API endpoints, request schemas, and response contracts.
- `docs/REALTIME_SOCKET_PROTOCOLS.md` - Socket.IO event contracts and payload definitions.
- `docs/SYSTEM_DEPLOYMENT_GUIDE.md` - Production deployment specifications and server provisioning.
- `docs/DEVELOPER_GUIDE.md` - Engineering conventions and code review requirements.
