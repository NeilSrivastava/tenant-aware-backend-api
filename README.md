---

# Tenant-Aware Backend API (Node.js + PostgreSQL)

A **multi-tenant, production-style backend API** built with **Node.js, Express, PostgreSQL**, and **JWT authentication**.
Designed to demonstrate **tenant isolation, transactional integrity, and clean backend architecture**.

This project avoids UI complexity and focuses purely on **backend correctness, security, and structure**.

---

## 🚀 Features

* Multi-tenant architecture (SaaS-style)
* Tenant-level data isolation
* JWT-based authentication
* Admin user per tenant
* Transaction-safe tenant + user creation
* Project management scoped to tenant
* PostgreSQL with Railway deployment
* Clean separation of routes, services, and config

---

## 🧱 Tech Stack

* **Node.js**
* **Express**
* **PostgreSQL**
* **pg (node-postgres)**
* **JWT**
* **bcrypt**
* **Railway (cloud hosting)**

---

## 📁 Project Structure

```
src/
 ├── config/
 │    └── db.js
 ├── middleware/
 │    ├── auth.middleware.js
 │    └── tenant.middleware.js
 ├── routes/
 │    ├── auth.routes.js
 │    └── project.routes.js
 ├── services/
 │    ├── auth.service.js
 │    └── project.service.js
 ├── app.js
 └── server.js
```

> **Note:** Structure is intentionally kept backend-focused and scalable.

---

## 🔐 Authentication Model

* Each **tenant** has at least one **ADMIN user**
* JWT contains:

  * `userId`
  * `tenantId`
  * `role`
* Tenant ID is **never sent by the client**
* All tenant scoping comes from the JWT

---

## 🗄️ Database Overview

Core tables:

* `tenants`
* `users`
* `projects`

Key rules:

* Every project belongs to **one tenant**
* Every user belongs to **one tenant**
* `created_by` enforces auditability
* Cross-tenant access is impossible at query level

---

## 🔌 Environment Variables

Create a `.env` file:

```env
PORT=3000
DATABASE_URL=postgresql://user:password@host:port/dbname
JWT_SECRET=your_secret_key
```

> Railway provides `DATABASE_URL` automatically in production.

---

## ▶️ Running Locally

```bash
npm install
npm run dev
```

Server runs on:

```
http://localhost:3000
```

---

## 🧪 API Endpoints (Tested via Postman)

### 1️⃣ Register Tenant + Admin

**POST** `/auth/register`

```json
{
  "tenantName": "Acme Corp",
  "email": "admin@acme.com",
  "password": "Password123"
}
```

* Creates tenant
* Creates admin user
* Wrapped in DB transaction

---

### 2️⃣ Login

**POST** `/auth/login`

```json
{
  "email": "admin@acme.com",
  "password": "Password123"
}
```

Response:

```json
{
  "token": "<JWT_TOKEN>"
}
```

---

### 3️⃣ Create Project

**POST** `/projects`

Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

Body:

```json
{
  "name": "Internal Tool"
}
```

* Project automatically linked to tenant
* `created_by` is taken from JWT user

---

### 4️⃣ Get Projects (Tenant-Scoped)

**GET** `/projects`

Headers:

```
Authorization: Bearer <JWT_TOKEN>
```

Response:

```json
[
  {
    "id": "uuid",
    "name": "Internal Tool"
  }
]
```

✔ Returns only projects for the authenticated tenant
✔ No tenant ID passed in request

---

## 🔒 Security Guarantees

* Tenant ID never comes from client input
* JWT-based tenant scoping
* Transaction-safe writes
* PostgreSQL constraints enforce integrity
* No cross-tenant data leakage

---

## ☁️ Deployment

* Hosted on **Railway**
* PostgreSQL provisioned via Railway
* Uses **public DB endpoint** for local dev
* Private endpoints recommended for production

---

## 🛣️ Possible Next Enhancements

* Role-based access (ADMIN vs USER)
* Project membership table
* Pagination & filtering
* PostgreSQL Row-Level Security (RLS)
* Refresh tokens
* API versioning

---

## 📌 Purpose of This Project

This repository demonstrates:

* Real-world backend patterns
* Multi-tenant system design
* Secure API development
* Cloud-ready Node.js architecture

It is intentionally **backend-first** and **production-oriented**.

---
