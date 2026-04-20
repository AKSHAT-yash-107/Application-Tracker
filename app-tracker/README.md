# AppTrack — Job Application Tracker

Full-stack job application tracker built with **React + Vite** (frontend) and **Spring Boot + PostgreSQL** (backend).

---

## Features

- Add, edit, delete job applications
- Status tracking: Applied → Interview → Offer / Rejected / Withdrawn
- Upload Resume and Cover Letter (PDF / Word) per application
- Dashboard with pipeline stats and funnel chart
- Search by company or role
- Filter by status
- Fully RESTful Spring Boot API

---

## Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 18+
- PostgreSQL 14+

---

## Quick Start

### 1. PostgreSQL Setup

```sql
CREATE DATABASE apptracker;
CREATE USER postgres WITH PASSWORD 'yourpassword';
GRANT ALL PRIVILEGES ON DATABASE apptracker TO postgres;
```

Update credentials in:
```
backend/src/main/resources/application.properties
```

---

### 2. Run the Backend

```bash
cd backend
./mvnw spring-boot:run
```

The API starts at **http://localhost:8080**

Spring Boot will auto-create the `applications` table via `spring.jpa.hibernate.ddl-auto=update`.

---

### 3. Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

The app opens at **http://localhost:5173**

> Vite proxies `/api` → `http://localhost:8080` automatically.

---

## Project Structure

```
app-tracker/
├── backend/
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/apptracker/
│       │   ├── AppTrackerApplication.java
│       │   ├── controller/
│       │   │   └── ApplicationController.java
│       │   ├── service/
│       │   │   └── ApplicationService.java
│       │   ├── repository/
│       │   │   └── ApplicationRepository.java
│       │   ├── model/
│       │   │   ├── Application.java
│       │   │   └── ApplicationStatus.java
│       │   └── config/
│       │       └── GlobalExceptionHandler.java
│       └── resources/
│           └── application.properties
│
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── api/
        │   └── applicationApi.js
        ├── components/
        │   ├── Navbar.jsx
        │   ├── ApplicationCard.jsx
        │   ├── ApplicationForm.jsx
        │   ├── FileUpload.jsx
        │   ├── StatCard.jsx
        │   └── StatusBadge.jsx
        └── pages/
            ├── Dashboard.jsx
            ├── ApplicationList.jsx
            ├── ApplicationDetail.jsx
            ├── NewApplication.jsx
            └── EditApplication.jsx
```

---

## API Reference

| Method   | Endpoint                               | Description               |
|----------|----------------------------------------|---------------------------|
| GET      | `/api/applications`                    | List all (filter/search)  |
| GET      | `/api/applications/{id}`               | Get single application    |
| POST     | `/api/applications`                    | Create application        |
| PUT      | `/api/applications/{id}`               | Update application        |
| PATCH    | `/api/applications/{id}/status`        | Update status only        |
| DELETE   | `/api/applications/{id}`               | Delete application        |
| POST     | `/api/applications/{id}/upload`        | Upload resume/cover       |
| GET      | `/api/applications/download/{file}`    | Download file             |
| GET      | `/api/applications/stats`              | Get status counts         |

### Query Params for GET /api/applications
- `status=APPLIED|INTERVIEW|OFFER|REJECTED|WITHDRAWN`
- `search=google` (searches company and role)

---

## Environment Config

Edit `backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/apptracker
spring.datasource.username=postgres
spring.datasource.password=yourpassword
file.upload-dir=uploads
```

Uploaded files are stored in the `uploads/` folder inside the backend directory.

---

## Build for Production

**Backend JAR:**
```bash
cd backend
./mvnw clean package
java -jar target/app-tracker-backend-1.0.0.jar
```

**Frontend build:**
```bash
cd frontend
npm run build
# Output in frontend/dist/
```

For production, serve the React `dist/` via Nginx or Spring Boot's static resources.
