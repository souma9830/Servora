# FixNearby 🛠️

> A hyperlocal service platform connecting users with nearby service professionals.

## 📖 About the Project

**FixNearby** is a web-based platform designed to connect people who need everyday services with skilled professionals available in their local area.

The platform can support services such as:

- 🔧 Plumbing
- ⚡ Electrical work
- 🪚 Carpentry
- 🧹 Cleaning
- 🔨 Home repairs
- 🛠️ Other local services

The main goal of FixNearby is to make it simple for users to discover nearby service providers, view their details, and book services.

---

## 🎯 Project Overview

FixNearby is built as a full-stack web application with a separate frontend and backend.

### Main Components

- **Client** — React-based frontend application
- **Server** — Node.js and Express backend
- **Database** — MongoDB
- **Authentication** — JWT-based authentication
- **Styling** — Tailwind CSS
- **Real-time Communication** — Socket.IO
- **Caching / Supporting Services** — Redis

The project is designed so that additional features and services can be added as the application grows.

---

## 🏗️ Project Structure

```text
FixNearby/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── package.json
│   └── ...
│
├── docs/
│   └── ...
│
├── docker-compose.yml
└── README.md
```

---

## ✨ Key Features

### User Features

- User registration and login
- JWT-based authentication
- User profile management
- Browse available services
- Find nearby service professionals
- View professional profiles
- Service booking
- Booking management
- Reviews and ratings

### Service Provider Features

- Professional profile
- Service information
- Availability management
- Booking management
- Customer interaction
- Reviews and ratings

### Platform Features

- Location-based service discovery
- Service categories
- Search and filtering
- Booking workflow
- Real-time communication
- Authentication and authorization
- Responsive web interface

---

## 🔄 Application Flow

```text
User
  │
  ▼
Open FixNearby
  │
  ▼
Login / Register
  │
  ▼
Select Service
  │
  ▼
Search Nearby Professionals
  │
  ▼
View Professional Profile
  │
  ▼
Select Service & Time
  │
  ▼
Create Booking
  │
  ▼
Professional Receives Booking
  │
  ▼
Booking Confirmation
  │
  ▼
Service Completed
  │
  ▼
User Gives Review / Rating
```

---

## 💻 Tech Stack

### Frontend

- React.js
- Vite
- React Router
- Tailwind CSS

### Backend

- Node.js
- Express.js
- JSON Web Tokens (JWT)
- Bcrypt
- Socket.IO

### Database

- MongoDB
- Mongoose

### Supporting Services

- Redis
- Docker
- Docker Compose

---

## 🛠️ Getting Started

### Prerequisites

Make sure the following are installed:

- Node.js 18+
- npm or yarn
- MongoDB or MongoDB Atlas
- Git
- Docker (if using Docker setup)
- VS Code or another code editor

---

## ⚙️ Backend Setup

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the `server` directory.

Example:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Start the development server:

```bash
npm run dev
```

The backend will run on the configured port.

---

## 🎨 Frontend Setup

Open another terminal and navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173
```

---

## 🐳 Running with Docker

The project can also be started using Docker Compose.

Set the required JWT secret and start the complete stack:

```bash
JWT_SECRET="replace-with-a-long-random-value" docker compose up --build
```

The Docker setup can run:

- React client
- Node.js API
- MongoDB
- Redis

Open:

```text
http://localhost:5173
```

### Stop the containers

```bash
docker compose down
```

### Remove persisted Docker data

Only use this when you intentionally want to remove local database and other persisted data:

```bash
docker compose down -v
```

---

## 🔐 Environment Variables

The application uses environment variables for configuration and sensitive credentials.

Typical backend variables include:

```env
MONGODB_URI=
JWT_SECRET=
PORT=
REDIS_URL=
```

Do not commit real secrets, passwords, tokens, or production credentials to the repository.

---

## 🧪 Troubleshooting

### MongoDB Connection Error

Check that:

- MongoDB is running.
- `MONGODB_URI` is correct.
- Your MongoDB network settings allow the connection.

### Dependency Issues

Try removing `node_modules` and reinstalling dependencies:

```bash
rm -rf node_modules
npm install
```

### Frontend Not Starting

Check:

```bash
node -v
npm -v
```

Then reinstall dependencies:

```bash
npm install
```

### Environment Variable Issues

Make sure the required `.env` file exists and contains all required variables.

---

## 📚 Documentation

Additional project documentation is available in the `docs/` directory.

Possible documentation includes:

- API specifications
- Socket communication protocols
- System deployment information
- Developer setup information
- Project architecture

---

## 📌 Project Status

FixNearby is currently under active development.

The application architecture includes the frontend, backend, database layer, authentication system, booking workflow, and supporting infrastructure required for further development.

---
