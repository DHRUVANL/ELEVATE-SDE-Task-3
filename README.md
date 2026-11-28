# CredVault - Full Stack Certificate Issuing & Verification Platform

> **ELEVATE SDE Internship - Task 4**  
> **Role:** SDE Intern – Full Stack Development  
> **Project:** Certificate Issuing & Verification Platform  
> **Repository:** ELEVATE-SDE-Task-4  

---

## 🎯 Task 4 Overview & Objective

This repository contains the complete, production-ready full-stack integration for **ELEVATE SDE Task 4**, unifying:
- **Task 2 Frontend:** React 19, TypeScript, Vite, Tailwind CSS, Lucide Icons, and React Router 7.
- **Task 3 Backend:** Node.js, Express.js 5, SQLite (`better-sqlite3`), JWT Authentication, and bcryptjs.

### Key Capabilities:
- **Zero Dummy Data:** All frontend screens connect directly to the SQLite backend database via RESTful APIs.
- **Citizen Request (`/request`):** Citizens submit applications and receive real unique IDs (`APP-2026-XXXXXX`) stored in the database.
- **Live Status Tracking (`/track`):** Citizens track live application status (`Pending`, `Approved`, `Rejected`) directly from the database.
- **Public Certificate Verification (`/verify`):** Anyone can instantly verify certificate validity (`Valid` or `Revoked`), holder details, and issuance timestamps.
- **Admin Authentication & Route Protection (`/admin/login`):** Strict JWT-backed authentication protects admin routes (`/admin/applications` and `/admin/certificates`).
- **Administrative Lifecycle:** Administrators can review applications, approve them (atomically creating unique Certificate IDs), reject them with reasons, and revoke certificates when necessary.
- **Integrity Guarantee:** When a certificate is revoked, only the certificate status changes to `Revoked`. The original application record remains intact as `Approved`.

---

## 🏗️ Monorepo Architecture

```text
ELEVATE-SDE-Task-4/
├── frontend/                     # React 19 + TypeScript + Vite Client
│   ├── src/
│   │   ├── api.ts                # Client API layer calling backend REST endpoints
│   │   ├── App.tsx               # Full Stack UI components & routing
│   │   ├── types.ts              # TypeScript interfaces & types
│   │   ├── styles.css            # Responsive styling & animations
│   │   └── data.ts               # Indian States metadata
│   ├── package.json
│   └── vite.config.ts
├── backend/                      # Express.js 5 + SQLite Server
│   ├── src/
│   │   ├── config/db.js          # SQLite connection (WAL mode, foreign keys)
│   │   ├── controllers/          # Application, Certificate, Admin controllers
│   │   ├── middleware/           # JWT auth, validation, error handling
│   │   ├── routes/               # API route definitions
│   │   ├── utils/                # ID generator & default admin seed
│   │   ├── app.js                # Express app setup & static frontend serving
│   │   └── server.js             # HTTP server entrypoint
│   ├── tests/api.test.js         # Automated 24-test suite (Supertest)
│   ├── credvault.db              # SQLite relational database
│   ├── credvault_api_collection.json # Postman collection v2.1
│   ├── .env                      # Environment configuration
│   └── package.json
├── Dockerfile                    # Multi-stage production container build
├── docker-compose.yml            # Docker orchestration with persistent volume
├── render.yaml                   # 1-click cloud deployment config
├── package.json                  # Root monorepo orchestrator
└── README.md                     # Full Stack documentation
```

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, TypeScript, Vite, React Router v7, Lucide React, React Hot Toast |
| **Backend** | Node.js (v18+), Express.js 5, CORS, Dotenv |
| **Database** | SQLite (`better-sqlite3`), WAL journal mode, Foreign Key constraints |
| **Security & Auth** | JSON Web Tokens (JWT), bcryptjs password hashing (cost factor 10) |
| **Testing** | Node.js native test runner (`node --test`), Supertest |
| **DevOps** | Docker, Docker Compose, Render Cloud Blueprint |

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js** version 18 or higher
- **npm** version 9 or higher

### 2. Installation
Install all root, backend, and frontend dependencies with a single command:
```bash
git clone https://github.com/DHRUVANL/ELEVATE-SDE-Task-4.git
cd ELEVATE-SDE-Task-4
npm run install:all
```

### 3. Development Mode (Hot Reload)
Run both the Express backend API and Vite frontend dev server concurrently:
```bash
npm run dev
```
- **Frontend App:** [http://localhost:5173](http://localhost:5173)
- **Backend API:** [http://localhost:5000](http://localhost:5000)

### 4. Production Mode
Build the frontend and run the unified full-stack server on port 5000:
```bash
# 1. Build frontend assets
npm run build

# 2. Start production server
npm start
```
Open **[http://localhost:5000](http://localhost:5000)** in your browser to access the complete application!

---

## 🔑 Default Administrator Credentials

On first run, the database automatically initializes tables and seeds the default administrator account:
- **Username:** `admin`
- **Password:** `admin123`
- **Login Route:** `/admin/login`

---

## 🧪 Running Automated Tests

Run the complete 24-test automated backend test suite:
```bash
npm test
```
All 24 test cases validate authentication, request validations, CRUD workflows, application approval/rejection, and certificate revocation rules with a **100% pass rate**.

---

## 📡 Pages & API Integration Matrix

| Page | Frontend Route | Backend API | Description |
|---|---|---|---|
| **Citizen Request** | `/request` | `POST /api/applications` | Submit application and receive generated `Application ID` |
| **Track Status** | `/track` | `GET /api/applications/track/:applicationId` | Query database for real-time status (`Pending`, `Approved`, `Rejected`) |
| **Verify Certificate** | `/verify` | `GET /api/certificates/verify/:certificateId` | Publicly verify certificate authenticity, holder, and status (`Valid`/`Revoked`) |
| **Admin Login** | `/admin/login` | `POST /api/admin/login` | Authenticate admin, receive JWT token, and grant access |
| **Applications Management** | `/admin/applications` | `GET /api/admin/applications` | Protected list of all citizen applications |
| **Issue / Approve** | Action in `/admin/applications` | `PATCH /api/admin/applications/:id/approve` | Atomically approve application and generate unique `Certificate ID` |
| **Reject Application** | Action in `/admin/applications` | `PATCH /api/admin/applications/:id/reject` | Reject application with optional reason |
| **Certificates Management** | `/admin/certificates` | `GET /api/admin/certificates` | Protected list of all issued certificates with search filter |
| **Revoke Certificate** | Action in `/admin/certificates` | `GET /api/admin/certificates/:id/revoke` | Revoke certificate (`Revoked`); original application remains `Approved` |

---

## 🐳 Docker Deployment

Run the complete full-stack container with persistent SQLite storage:
```bash
docker compose up -d --build
```
- App runs on `http://localhost:5000`
- Database persists in Docker volume `credvault_sqlite_data`
- Stop with `docker compose down`

---

## 👤 Author
**DHRUVA N L**  
- Role: SDE Intern – Full Stack Development (ELEVATE Internship)  
- GitHub: [@DHRUVANL](https://github.com/DHRUVANL)  
- Repository: [ELEVATE-SDE-Task-4](https://github.com/DHRUVANL/ELEVATE-SDE-Task-4)
