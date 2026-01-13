# Tenant-Aware Backend API

A **production-style, multi-tenant backend API** demonstrating **secure tenant isolation**, **JWT-based authentication**, and **PostgreSQL-backed data modeling**.  

This project focuses on **backend architecture and correctness**, not UI or platform scale.

---

## ✨ Key Features

- 🔐 **Multi-tenant architecture** with strict tenant isolation
- 🧾 **JWT authentication** with tenant context embedded in tokens
- 🧠 **Middleware-driven security** (auth + tenant enforcement)
- 🗄️ **PostgreSQL schema designed for SaaS-style tenants**
- 🧪 Designed to be **provably safe against cross-tenant data leaks**
- ☁️ Uses **Railway-hosted PostgreSQL** (public for local dev, private for prod)

---

## 🧩 Architecture Overview

```
Client (Postman / API consumer)
        │
        ▼
┌───────────────────┐
│ Express API       │
│                   │
│  Auth Middleware  │  → verifies JWT
│  Tenant Middleware│  → injects tenantId
│                   │
│  Services Layer   │  → tenant-scoped queries
└─────────┬─────────┘
          ▼
   PostgreSQL (Railway)
```

**Tenant isolation is enforced centrally**, not scattered across business logic.

---

## 🗂️ Project Structure

```
tenant-aware-backend-api/
├── src/
│   ├── app.js              # Express app setup
│   ├── server.js           # Entry point
│   │
│   ├── config/
│   │   └── db.js           # PostgreSQL connection pool
│   │
│   ├── middleware/
│   │   ├── auth.js         # JWT authentication
│   │   └── tenant.js       # Tenant isolation
│   │
│   ├── routes/
│   │   ├── auth.routes.js  # Register / Login
│   │   └── project.routes.js
│   │
│   └── services/
│       └── project.service.js
│
├── package.json
└── README.md
```

---

## 🗄️ Database Schema

**Core tables:**
- `tenants` – represents an organization/account
- `users` – users belong to a tenant
- `projects` – tenant-owned resources
- `audit_logs` – security & traceability events

All tenant-owned tables include a `tenant_id` column.

---

## 🔐 Authentication & Tenant Isolation

### Authentication
- Users authenticate via `/auth/login`
- On success, a **JWT** is issued

JWT payload:
```json
{
  "userId": "uuid",
  "tenantId": "uuid",
  "role": "ADMIN"
}
```

### Tenant Isolation Strategy

1. **Auth middleware** validates JWT
2. **Tenant middleware** extracts `tenantId`
3. All queries are written as:

```sql
SELECT * FROM projects WHERE tenant_id = $1;
```

This ensures **structural prevention of cross-tenant access**.

---

## 🚀 Getting Started (Local Development)

### 1️⃣ Clone Repository
```bash
git clone https://github.com/NeilSrivastava/tenant-aware-backend-api.git
cd tenant-aware-backend-api
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Environment Variables
Create `.env` in the project root:

```env
DATABASE_URL=postgresql://<user>:<password>@<railway-public-host>:<port>/railway
JWT_SECRET=your-secret-key
```

> ℹ️ Use Railway **public TCP proxy** for local development.

---

### 4️⃣ Start Server
```bash
nodemon src/server.js
```

Server runs on:
```
http://localhost:3000
```

---

## 🧪 API Endpoints

### Register Tenant + Admin
```
POST /auth/register
```
```json
{
  "tenantName": "Acme Corp",
  "email": "admin@acme.com",
  "password": "password123"
}
```

---

### Login
```
POST /auth/login
```
Returns:
```json
{ "token": "<JWT>" }
```

---

### Get Projects (Tenant-Protected)
```
GET /api/projects
Authorization: Bearer <JWT>
```

Returns **only projects belonging to the user’s tenant**.

---

## 🔍 Design Decisions

- **Middleware-based tenant isolation** keeps business logic clean
- **Single DB connection pool** for stability
- **Transactions** used for tenant + admin creation
- **UUIDs** for non-guessable identifiers

---

## 🧠 What This Project Demonstrates

- Real-world backend debugging (env loading, cloud DB connectivity)
- SaaS-style tenant-aware data modeling
- Secure auth & authorization patterns
- Production-minded configuration practices

---

## 🔮 Possible Extensions

- PostgreSQL **Row-Level Security (RLS)**
- Role-based access control (RBAC)
- Audit log middleware
- Rate limiting
- Deployment of API to Railway

---

## 📄 License

MIT License

---

Built to demonstrate **backend engineering fundamentals and architecture**, not UI polish.

