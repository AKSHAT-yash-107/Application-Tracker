# Application Tracker

A full-stack application to manage job applications with CRUD operations, status tracking, file uploads, and basic analytics.

---

## Overview

This project allows users to:

* Store job application details
* Track application status (Applied → Interview → Offer/Rejected)
* Upload and download related documents (resume, cover letter)
* View basic statistics about applications

The system is built with a clear separation of concerns:

* React frontend for UI
* Spring Boot backend for API and business logic
* PostgreSQL for persistence

---

## Tech Stack

**Frontend**

* React (Vite)
* Tailwind CSS

**Backend**

* Spring Boot
* Spring Data JPA (Hibernate)

**Database**

* PostgreSQL

---

## Architecture

```id="arch01"
Client (React)
   ↓ HTTP (REST)
Spring Boot API
   ↓
PostgreSQL
```

Frontend communicates with backend via REST APIs. Backend handles validation, business logic, and persistence.

---

## Features

### Core CRUD

* Create application
* Read all / single application
* Update application details
* Delete application

### Status Management

* Update application status via API
* Supported statuses:

  * APPLIED
  * INTERVIEW
  * OFFER
  * REJECTED

### File Handling

* Upload resume / cover letter
* Store file metadata in DB
* Download stored files

### Filtering & Search

* Filter by status
* Basic text search

### Statistics

* Count of applications by status
* Used for frontend dashboard

---

## API Design

Base path:

```id="api01"
/api/applications
```

Endpoints:

| Method | Endpoint           | Description             |
| ------ | ------------------ | ----------------------- |
| GET    | `/`                | Fetch all applications  |
| GET    | `/{id}`            | Fetch application by ID |
| POST   | `/`                | Create application      |
| PUT    | `/{id}`            | Update application      |
| PATCH  | `/{id}/status`     | Update status           |
| DELETE | `/{id}`            | Delete application      |
| POST   | `/{id}/upload`     | Upload file             |
| GET    | `/download/{file}` | Download file           |
| GET    | `/stats`           | Get statistics          |

---

## Data Model (simplified)

Fields stored:

* id (UUID)
* company
* role
* location
* status
* applied_date
* notes
* resume_file_name / path
* cover_letter_file_name / path
* timestamps

---

## How to Run

### Backend

```id="run01"
cd app-tracker/backend
mvn spring-boot:run
```

Requires PostgreSQL configured in:

```id="run02"
application.properties
```

---

### Frontend

```id="run03"
cd app-tracker/frontend
npm install
npm run dev
```

Runs on:

```id="run04"
http://localhost:5173
```

---

## Verification

To confirm persistence:

```sql id="sql01"
SELECT * FROM applications;
```

To confirm API:

```id="api02"
GET http://localhost:8080/api/applications
```

---

## Limitations

* No authentication or user isolation
* No validation for duplicate entries
* File storage is local (not cloud-based)
* Minimal error handling on frontend
* No pagination for large datasets

---

## Possible Improvements

* Add authentication (JWT)
* Multi-user support
* Pagination & sorting
* Cloud file storage (S3 / GCS)
* Deployment (Docker + cloud)
* Better UI state management

---

## Purpose

Built to practice:

* Full-stack integration
* REST API design
* Database interaction with JPA
* File handling in backend

---

## Author

Akshat Shrivastav
