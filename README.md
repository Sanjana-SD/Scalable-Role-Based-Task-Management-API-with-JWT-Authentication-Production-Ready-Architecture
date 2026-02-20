# Scalable REST API with Auth & RBAC

This project is a scalable Task Management System built with Node.js, Express, PostgreSQL, Prisma, and React. It features secure JWT-based authentication and Role-Based Access Control (RBAC).

## Tech Stack

- **Backend**: Node.js, Express, PostgreSQL, Prisma ORM
- **Auth**: JWT, bcryptjs
- **Frontend**: React, Vite, Axios, Lucide React
- **Documentation**: Swagger (Swagger UI)
- **Deployment**: Docker, Docker Compose

## Setup Steps

### Prerequisites
- Node.js installed
- PostgreSQL installed and running

### Backend Setup
1. Navigate to `backend/` folder.
2. Install dependencies: `npm install`
3. Configure `.env` file with your database URL and JWT secret.
4. Run Prisma migrations: `npx prisma db push`
5. Seed database: `npx prisma db seed`
6. Start development server: `npm run dev`

### Frontend Setup
1. Navigate to `frontend/` folder.
2. Install dependencies: `npm install`
3. Start development server: `npm run dev` (Runs on http://localhost:3000)

## Run with Docker (Recommended)
If you have Docker installed, you can start the entire stack with a single command:
```bash
docker-compose up --build
```
This will spin up:
- PostgreSQL database
- Node.js Backend (Port 5000)
- React Frontend (Port 3000)

## API Documentation
Once the backend is running, access Swagger documentation at:
[http://localhost:5000/api-docs](http://localhost:5000/api-docs)

## Scalability Note

- **Stateless Authentication**: JWT allows the server to remain stateless, making it easy to scale horizontally by adding more application instances behind a load balancer.
- **Caching**: Redis could be implemented to cache frequently accessed task lists or user sessions to reduce database load.
- **Microservices**: The system can be easily split into an **Auth Service** and a **Task Service**, allowing independent scaling of sensitive components.
- **Containerization**: Docker can be used to package the app and its dependencies, ensuring consistent behavior across different environments and enabling orchestration with Kubernetes.
- **Load Balancing**: Horizontal scaling involves running multiple service instances and distributing traffic using a load balancer (like Nginx or AWS ALB).
