# Task Manager - Full Stack Application

A production-level, scalable, and modular Task Management system built with FastAPI, PostgreSQL, and React.js.

## Overview

Task Manager is a comprehensive platform designed for efficient personal and team task tracking. It features a robust FastAPI backend with JWT authentication and Role-Based Access Control (RBAC), and a dynamic React.js frontend powered by Vite and Tailwind CSS. The entire application is containerized using Docker for seamless deployment across environments.

## Architecture

The project follows a modern microservices-inspired architecture:

- **Frontend**: React application using Vite for high-performance development and production builds. Modern UI/UX with Tailwind CSS and responsive design.
- **Backend**: FastAPI (Python) for building a fast and reliable asynchronous API. Features include data validation with Pydantic, SQLAlchemy for database ORM, and secure authentication.
- **Database**: PostgreSQL for persistent data storage and advanced querying capabilities.
- **Containerization**: Docker and Docker Compose for orchestration.

## Features

- **JWT Authentication**: Secure user login and authorization.
- **RBAC (Role-Based Access Control)**: Managing permissions based on user roles.
- **CRUD Operations**: Full Create, Read, Update, and Delete functionality for tasks.
- **Real-Time Monitoring**: Potential for WebSocket integration for live updates.
- **Background Tasks**: Capability for asynchronous job processing.
- **Responsive UI**: Optimized for desktops, tablets, and mobile devices.

## Project Structure

```text
Task_Manager/
├── backend/            # FastAPI source code
│   ├── app/            # Application logic
│   ├── alembic/        # Database migrations
│   ├── Dockerfile      # Backend container definition
│   └── .env            # Environment variables
├── frontend/           # React source code
│   ├── src/            # Components, pages, hooks, etc.
│   ├── Dockerfile      # Frontend container definition
│   └── package.json    # Project dependencies
├── docker-compose.yml  # Multi-container orchestration
└── README.md           # Project documentation
```

## Getting Started

### Prerequisites

- [Docker](https://www.docker.com/) and [Docker Compose](https://docs.docker.com/compose/) installed on your machine.

### Local Development with Docker

1. Clone the repository and navigate to the project root:
   ```bash
   cd Task_Manager
   ```

2. Build and start the containers using Docker Compose:
   ```bash
   docker-compose up --build
   ```

3. Access the services:
   - **Frontend**: [http://localhost:3000](http://localhost:3000)
   - **Backend**: [http://localhost:8000](http://localhost:8000)
   - **API Documentation**: [http://localhost:8000/docs](http://localhost:8000/docs) (Swagger UI)

### Alternative Manual Setup

#### Backend Setup
1. Navigate to the backend directory: `cd backend`
2. Create a virtual environment: `python -m venv venv`
3. Activate it: `source venv/Scripts/activate` (Windows) or `source venv/bin/activate` (Mac/Linux)
4. Install dependencies: `pip install -r requirements.txt`
5. Run the application: `uvicorn app.main:app --reload`

#### Frontend Setup
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`

## Configuration

Environment variables can be configured in the respective `.env` files in the `backend/` and `frontend/` directories.

---

*Developed with ❤️ as a high-performance task management solution.*