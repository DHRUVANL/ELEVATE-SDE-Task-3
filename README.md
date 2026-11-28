# CredVault - Certificate Issuing & Verification Platform Backend

> **ELEVATE SDE Internship - Task 3**  
> **Role:** SDE Intern – Full Stack Development  
> **Project:** Certificate Issuing & Verification Platform  
> **Backend Repository:** ELEVATE-SDE-Task-3

---

## 🛠️ Technology Stack & Database

- **Backend Technology:** **Node.js** (v18+) with **Express.js 5**
- **Database:** **SQLite** (using `better-sqlite3` - lightweight, zero-configuration, high-performance relational database)
- **Authentication:** **JSON Web Tokens (JWT)** & **bcryptjs** (password hashing)
- **CORS:** Enabled for frontend integration (Task 2)
- **Testing:** Node.js native test runner with **Supertest**

---

## 🎯 Project Objective

CredVault provides a secure, reliable backend API and database system for issuing, managing, tracking, and verifying certificates:
- **Citizens** can submit certificate requests, track application statuses, and verify issued certificates publicly.
- **Administrators** can authenticate securely, review applications, approve or reject them with reasons, view all issued certificates, and revoke certificates when necessary.
- **Integrity Guarantee:** When a certificate is revoked, only the certificate status changes to `Revoked`. The original application record remains unchanged (`Approved`).

---

## 🗄️ Database Models & Schema

### 1. `applications` Table
| Column | Type | Constraints | Description |
|---|---|---|---|
| `applicationId` | TEXT | PRIMARY KEY | Unique application identifier (e.g., `APP-2026-XXXXXX`) |
| `name` | TEXT | NOT NULL | Applicant full name |
| `phone` | TEXT | NOT NULL | Applicant contact number |
| `gender` | TEXT | NOT NULL | Applicant gender |
| `city` | TEXT | NOT NULL | Applicant city |
| `state` | TEXT | NOT NULL | Applicant state |
| `status` | TEXT | NOT NULL, DEFAULT `'Pending'` | Status: `Pending`, `Approved`, or `Rejected` |
| `submittedAt` | TEXT | NOT NULL | ISO 8601 creation timestamp |
| `rejectionReason`| TEXT | NULLABLE | Reason if rejected by admin |

### 2. `certificates` Table
| Column | Type | Constraints | Description |
|---|---|---|---|
| `certificateId` | TEXT | PRIMARY KEY | Unique certificate identifier (e.g., `CERT-2026-XXXXXX`) |
| `applicationId` | TEXT | NOT NULL, UNIQUE, FOREIGN KEY | References `applications(applicationId)` |
| `issuedOn` | TEXT | NOT NULL | ISO 8601 issuance timestamp |
| `status` | TEXT | NOT NULL, DEFAULT `'Valid'` | Status: `Valid` or `Revoked` |

### 3. `admins` Table
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Unique admin ID |
| `username` | TEXT | UNIQUE, NOT NULL | Admin username |
| `password` | TEXT | NOT NULL | Bcrypt-hashed password |
| `createdAt` | TEXT | NOT NULL | ISO 8601 timestamp |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (version 18 or higher)
- npm (version 9 or higher)

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Elevate_Project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Environment Setup:
   Create a `.env` file based on `.env.example`:
   ```env
   PORT=5000
   NODE_ENV=development
   JWT_SECRET=credvault_super_secret_jwt_key_2026_elevate
   DEFAULT_ADMIN_USERNAME=admin
   DEFAULT_ADMIN_PASSWORD=admin123
   DATABASE_PATH=./credvault.db
   ```

4. Run the server:
   ```bash
   # Production / Normal start
   npm start

   # Development mode (with live reload)
   npm run dev
   ```

The server will start at `http://localhost:5000`.

### Default Admin Credentials
Upon the first startup, the database automatically initializes tables and seeds the default administrator account:
- **Username:** `admin`
- **Password:** `admin123`

---

## 🧪 Running Automated Tests

Run the complete test suite covering all 9 endpoints, validation, and security:
```bash
npm test
```
All 24 test cases validate authentication, request validations, CRUD workflows, application approval/rejection, and certificate revocation rules.

---

## 📡 API Reference & Endpoints

### Overview

| # | Endpoint | Method | Access | Description |
|---|---|---|---|---|
| 1 | `/api/applications` | `POST` | Public | Submit certificate application request |
| 2 | `/api/applications/track/:applicationId` | `GET` | Public | Track application status by Application ID |
| 3 | `/api/certificates/verify/:certificateId`| `GET` | Public | Verify certificate details and validity |
| 4 | `/api/admin/login` | `POST` | Public | Admin login to obtain JWT access token |
| 5 | `/api/admin/applications` | `GET` | Admin | List all applications (optional `?status=...` filter) |
| 6 | `/api/admin/applications/:applicationId/approve` | `PATCH` | Admin | Approve application and generate certificate |
| 7 | `/api/admin/applications/:applicationId/reject` | `PATCH` | Admin | Reject application with optional reason |
| 8 | `/api/admin/certificates` | `GET` | Admin | List all issued certificates |
| 9 | `/api/admin/certificates/:certificateId/revoke` | `GET` / `PATCH` | Admin | Revoke an issued certificate |

---

### Detailed Endpoints

#### 1. Request Certificate
- **Method & Endpoint:** `POST /api/applications`
- **Request Body:**
  ```json
  {
    "name": "Rajesh Sharma",
    "phone": "9876543210",
    "gender": "Male",
    "city": "Bengaluru",
    "state": "Karnataka"
  }
  ```
- **Response `201 Created`:**
  ```json
  {
    "success": true,
    "message": "Certificate application submitted successfully",
    "applicationId": "APP-2026-A1B2C3",
    "status": "Pending"
  }
  ```
- **Response `400 Bad Request`:**
  ```json
  {
    "success": false,
    "message": "Validation failed",
    "errors": ["Field \"phone\" is required and cannot be empty."]
  }
  ```

---

#### 2. Track Application
- **Method & Endpoint:** `GET /api/applications/track/:applicationId`
- **Response `200 OK`:**
  ```json
  {
    "success": true,
    "applicationId": "APP-2026-A1B2C3",
    "name": "Rajesh Sharma",
    "status": "Pending",
    "submittedAt": "2026-11-14T14:00:00.000Z",
    "phone": "9876543210",
    "gender": "Male",
    "city": "Bengaluru",
    "state": "Karnataka",
    "certificateId": null
  }
  ```
- **Response `404 Not Found`:**
  ```json
  {
    "success": false,
    "message": "Application not found for ID: APP-XXXXXX"
  }
  ```

---

#### 3. Verify Certificate
- **Method & Endpoint:** `GET /api/certificates/verify/:certificateId`
- **Response `200 OK`:**
  ```json
  {
    "success": true,
    "certificateId": "CERT-2026-D4E5F6",
    "name": "Rajesh Sharma",
    "phone": "9876543210",
    "issuedOn": "2026-11-14T14:10:00.000Z",
    "status": "Valid",
    "applicationId": "APP-2026-A1B2C3",
    "city": "Bengaluru",
    "state": "Karnataka"
  }
  ```
- **Response `404 Not Found`:**
  ```json
  {
    "success": false,
    "message": "Certificate not found for ID: CERT-XXXXXX"
  }
  ```

---

#### 4. Admin Login
- **Method & Endpoint:** `POST /api/admin/login`
- **Request Body:**
  ```json
  {
    "username": "admin",
    "password": "admin123"
  }
  ```
- **Response `200 OK`:**
  ```json
  {
    "success": true,
    "message": "Admin login successful",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "admin": {
      "id": 1,
      "username": "admin"
    }
  }
  ```
- **Response `401 Unauthorized`:**
  ```json
  {
    "success": false,
    "message": "Invalid username or password"
  }
  ```

---

#### 5. Admin List Applications
- **Method & Endpoint:** `GET /api/admin/applications`
- **Headers:** `Authorization: Bearer <token>`
- **Query Params (Optional):** `?status=Pending` or `?status=Approved` or `?status=Rejected`
- **Response `200 OK`:**
  ```json
  {
    "success": true,
    "count": 1,
    "applications": [
      {
        "applicationId": "APP-2026-A1B2C3",
        "name": "Rajesh Sharma",
        "phone": "9876543210",
        "gender": "Male",
        "city": "Bengaluru",
        "state": "Karnataka",
        "status": "Pending",
        "submittedAt": "2026-11-14T14:00:00.000Z",
        "certificateId": null
      }
    ]
  }
  ```

---

#### 6. Admin Approve Application
- **Method & Endpoint:** `PATCH /api/admin/applications/:applicationId/approve`
- **Headers:** `Authorization: Bearer <token>`
- **Response `200 OK`:**
  ```json
  {
    "success": true,
    "message": "Application approved successfully",
    "applicationId": "APP-2026-A1B2C3",
    "certificateId": "CERT-2026-D4E5F6",
    "status": "Approved"
  }
  ```

---

#### 7. Admin Reject Application
- **Method & Endpoint:** `PATCH /api/admin/applications/:applicationId/reject`
- **Headers:** `Authorization: Bearer <token>`
- **Request Body (Optional):**
  ```json
  {
    "reason": "Incomplete address verification documents"
  }
  ```
- **Response `200 OK`:**
  ```json
  {
    "success": true,
    "message": "Application rejected successfully",
    "applicationId": "APP-2026-A1B2C3",
    "status": "Rejected",
    "reason": "Incomplete address verification documents"
  }
  ```

---

#### 8. Admin List Certificates
- **Method & Endpoint:** `GET /api/admin/certificates`
- **Headers:** `Authorization: Bearer <token>`
- **Query Params (Optional):** `?status=Valid` or `?status=Revoked`
- **Response `200 OK`:**
  ```json
  {
    "success": true,
    "count": 1,
    "certificates": [
      {
        "certificateId": "CERT-2026-D4E5F6",
        "applicationId": "APP-2026-A1B2C3",
        "issuedOn": "2026-11-14T14:10:00.000Z",
        "status": "Valid",
        "name": "Rajesh Sharma",
        "phone": "9876543210",
        "city": "Bengaluru",
        "state": "Karnataka"
      }
    ]
  }
  ```

---

#### 9. Admin Revoke Certificate
- **Method & Endpoint:** `GET /api/admin/certificates/:certificateId/revoke`
  *(Also supports `PATCH /api/admin/certificates/:certificateId/revoke`)*
- **Headers:** `Authorization: Bearer <token>`
- **Response `200 OK`:**
  ```json
  {
    "success": true,
    "message": "Certificate revoked successfully",
    "certificateId": "CERT-2026-D4E5F6",
    "status": "Revoked"
  }
  ```
> **Note:** As specified in the requirements, revoking a certificate sets `certificates.status = 'Revoked'`. The original application record remains unchanged as `Approved`.

---

## 🔒 Security & Best Practices

1. **Authentication:** Stateless JSON Web Tokens (JWT) with configurable expiration (`24h`).
2. **Password Protection:** Admin passwords are salted and hashed using `bcryptjs` (cost factor 10).
3. **Input Validation:** Strict field presence and format checks on incoming payloads.
4. **Relational Constraints:** Foreign key integrity linking certificates to applications.
5. **Transactions:** Certificate generation and application approval occur within atomic SQLite transactions to prevent orphaned records.
6. **CORS:** Cross-Origin Resource Sharing enabled for frictionless connection to the Task 2 frontend.

---

## 📮 Postman Collection

A complete Postman v2.1 collection file is provided at [`credvault_api_collection.json`](./credvault_api_collection.json).
- Includes all 9 endpoints organized into Citizen and Admin folders.
- Preconfigured collection variables: `baseUrl`, `sampleApplicationId`, `sampleCertificateId`, and `adminToken`.
- **Auto-Auth Script:** Running the **4. Admin Login** request automatically extracts the JWT token from the response and populates `{{adminToken}}` for subsequent protected requests.

---

## 🔗 Task 2 Frontend Integration

This backend is preconfigured for seamless integration with the **ELEVATE Task 2 Frontend**:
- **CORS enabled**: Accepts requests from Vite/React frontend dev servers (e.g. `http://localhost:5173`).
- **Response Compatibility**: All responses provide standard SRS field names (`applicationId`, `certificateId`, `issuedOn`) alongside frontend object property aliases (`id`, `issuedAt`).
- **Client Service Layer**: Ready to connect via standard `fetch` or Axios to `http://localhost:5000/api`.

---

## 🐳 Deployment Guide

### Option 1: Docker Compose (Recommended)

CredVault includes a multi-stage production Docker setup with persistent volume support for SQLite.

1. **Build and start the container:**
   ```bash
   docker compose up -d --build
   ```

2. **Verify running status & logs:**
   ```bash
   docker compose ps
   docker compose logs -f
   ```

3. **Check health status:**
   ```bash
   curl http://localhost:5000/api/health
   ```

4. **Stop the container:**
   ```bash
   docker compose down
   ```
   *(Data remains preserved in the `credvault_sqlite_data` named volume)*

---

### Option 2: Standalone Docker

```bash
# Build production image
docker build -t credvault-api:latest .

# Run container with volume mount for SQLite persistence
docker run -d \
  --name credvault-backend \
  -p 5000:5000 \
  -v credvault-data:/app/data \
  -e NODE_ENV=production \
  -e PORT=5000 \
  -e JWT_SECRET=your_jwt_secret \
  credvault-api:latest
```

---

### Option 3: Cloud Deployment (Render / Railway / Fly.io)

A ready-to-use [`render.yaml`](./render.yaml) blueprint is provided:
- **Build Command:** `npm ci --omit=dev`
- **Start Command:** `node src/server.js`
- **Health Check Path:** `/api/health`
- **Persistent Disk:** 1 GB mounted at `/var/data` with `DATABASE_PATH=/var/data/credvault.db` to ensure persistent storage for SQLite across deployments.
