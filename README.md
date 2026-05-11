<h1 align="center">📚 Library Management System Full Stack</h1>

<p align="center">
  <b>Full Stack Library Management System built with Angular 17, NestJS, PostgreSQL, and TypeORM</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-Frontend-red?style=for-the-badge&logo=angular"/>
  <img src="https://img.shields.io/badge/NestJS-Backend-red?style=for-the-badge&logo=nestjs"/>
  <img src="https://img.shields.io/badge/PostgreSQL-Database-blue?style=for-the-badge&logo=postgresql"/>
  <img src="https://img.shields.io/badge/TypeORM-ORM-orange?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/JWT-Authentication-green?style=for-the-badge&logo=jsonwebtokens"/>
  <img src="https://img.shields.io/badge/Standalone-Angular17-dd0031?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/Role-Based Access-blueviolet?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/REST API-Integration-yellow?style=for-the-badge"/>
</p>

<p align="center">
  <img src="https://img.shields.io/github/stars/rocky-rakesh2004/Library_Management_System_Fullstack?style=social"/>
  <img src="https://img.shields.io/github/forks/rocky-rakesh2004/Library_Management_System_Fullstack?style=social"/>
  <img src="https://img.shields.io/github/issues/rocky-rakesh2004/Library_Management_System_Fullstack?style=social"/>
  <img src="https://img.shields.io/github/repo-size/rocky-rakesh2004/Library_Management_System_Fullstack"/>
  <img src="https://img.shields.io/github/last-commit/rocky-rakesh2004/Library_Management_System_Fullstack"/>
</p>

---

# 📖 Overview

A **Full Stack Library Book Management System** built using:

- Angular 17 (Standalone Components)
- NestJS
- PostgreSQL
- TypeORM

This project demonstrates:

- 🔐 JWT Authentication
- 👨‍💼 Role-Based Authorization
- 📚 Book CRUD Operations
- 🔍 Search Functionality
- 🧩 Reusable Angular Components
- 📡 REST API Integration
- 🛡️ Route Guards & Interceptors
- 📋 Reactive Forms & Validation
- ⚡ Modern Full Stack Architecture

---

# 🚀 Features

## 🔐 Authentication & Authorization

| Feature | Description |
|----------|-------------|
| Register | User account creation |
| Login | JWT authentication |
| Logout | Remove stored token |
| Route Guards | Protected routes |
| Admin Guard | Admin-only pages |
| JWT Interceptor | Automatically attach token |
| Role-Based Access | Admin & User roles |

---

## 📚 Book Management

| Feature | Admin | User |
|----------|------|------|
| View Books | ✅ | ✅ |
| Search Books | ✅ | ✅ |
| Add Books | ✅ | ❌ |
| Update Books | ✅ | ❌ |
| Delete Books | ✅ | ❌ |
| Availability Status | ✅ | ✅ |

---

## 🎨 Frontend Features

| Feature | Description |
|----------|-------------|
| Angular Standalone | Modern Angular architecture |
| Reactive Forms | Form handling & validation |
| Reusable Components | Shared UI architecture |
| Routing | Navigation between pages |
| State Management | Component-level state |
| Responsive UI | CSS-based responsive design |
| Services | API communication layer |

---

# 🛠️ Tech Stack

## Frontend

| Technology | Usage |
|------------|------|
| Angular 17 | Frontend Framework |
| TypeScript | Programming Language |
| RxJS | Reactive Programming |
| Angular Router | Routing |
| Reactive Forms | Form Validation |
| HTTP Client | API Integration |
| CSS | Styling |

---

## Backend

| Technology | Usage |
|------------|------|
| NestJS | Backend Framework |
| PostgreSQL | Database |
| TypeORM | ORM |
| JWT | Authentication |
| bcrypt | Password Hashing |
| Guards | Authorization |
| DTOs | Validation |

---

# 📁 Project Structure

```bash
library-management-system
│
├── frontend
│   └── src
│       └── app
│           ├── core
│           │   ├── guards
│           │   ├── interceptors
│           │   ├── layouts
│           │   └── services
│           │
│           ├── features
│           │   ├── auth
│           │   ├── books
│           │   └── admin
│           │
│           └── shared
│               └── models
│
├── backend
│   └── src
│       ├── auth
│       ├── users
│       ├── books
│       ├── admin
│       └── main.ts
````

---

# 🔑 User Roles

| Role  | Permissions          |
| ----- | -------------------- |
| Admin | Full book management |
| User  | View & search books  |

---

# 📡 Frontend Routes

```bash
/login
/register
/books
/admin
```

---

# 📡 Backend API Endpoints

## 🔐 Auth

```bash
POST /auth/register
POST /auth/login
```

---

## 📚 Books

```bash
GET    /books
GET    /books?search=
```

---

## 👨‍💼 Admin

```bash
POST   /admin/books
PATCH  /admin/books/:id
DELETE /admin/books/:id
```

---

# ⚙️ Installation

# 1️⃣ Clone Repository

```bash
git clone https://github.com/rocky-rakesh2004/Library_Management_System_Fullstack.git
```

---

# 2️⃣ Frontend Setup

```bash
cd frontend

npm install

ng serve
```

Frontend runs on:

```bash
http://localhost:4200
```

---

# 3️⃣ Backend Setup

```bash
cd backend

npm install

npm run start:dev
```

Backend runs on:

```bash
http://localhost:3000
```

---

# 4️⃣ Setup PostgreSQL

Create database:

```bash
library_db
```

---

# 5️⃣ Create .env File

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=yourpassword
DB_NAME=library_db

JWT_SECRET=librarysecret

PORT=3000
```

---

# 🎯 Project Purpose

This project was built to:

* Learn Full Stack Development
* Understand Angular 17 Standalone Architecture
* Implement JWT Authentication
* Build Role-Based Authorization
* Practice REST API Integration
* Work with PostgreSQL & TypeORM
* Learn Modern Angular Architecture
* Build a Real-World CRUD Application

---

# 👨‍💻 Author

**RAKESH**

GitHub:
[https://github.com/rocky-rakesh2004](https://github.com/rocky-rakesh2004)

---

# ⭐ Support

If you like this project:

⭐ Star the repository
🍴 Fork it
🛠️ Contribute
📩 Share feedback

---

<p align="center">
  Made with ❤️ using Angular & NestJS
</p>
```
