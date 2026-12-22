# Padel Booking

A full-stack web application for reserving padel courts at Mziuri, Tbilisi.
Visitors can browse courts in English or Georgian, register an account, pay
through a demo checkout, and manage their reservations.

## Team

Built by a team of three:
[IliaPkhakadze](https://github.com/IliaPkhakadze),
[ananoo912](https://github.com/ananoo912) and
[dmzhavanadze11-pixel](https://github.com/dmzhavanadze11-pixel).

## Technology

| Layer     | Technology                                                    |
|-----------|---------------------------------------------------------------|
| Backend   | Java 17, Spring Boot 3, Spring Web, Spring Data JPA, Spring Security, Bean Validation |
| Database  | PostgreSQL                                                    |
| Frontend  | React 18 (Vite), React Router, axios                          |
| Auth      | Session-based login with BCrypt password hashing              |
| i18n      | English / Georgian, switchable at runtime                     |

## Features

- Eight courts (Blue 1–4 and Red 1–4), all located at Mziuri, Tbilisi.
- Full English and Georgian interface with a language switcher.
- Account registration and login; passwords are stored as BCrypt hashes.
- Court browsing is public; creating, viewing and cancelling bookings require
  authentication, and users see and cancel only their own bookings.
- Booking flow includes a demo payment step (see note below).
- Server-side prevention of overlapping bookings on the same court,
  including bookings that run past midnight, and of bookings in the past.
- Responsive interface with a contact section and social links.

## Project structure

```
padel-booking/
├── backend/
│   ├── pom.xml
│   ├── seed_data.sql
│   └── src/main/
│       ├── java/com/example/padel/
│       │   ├── PadelBookingApplication.java
│       │   ├── model/         Court, Booking, User
│       │   ├── repository/    Spring Data repositories
│       │   ├── service/       Court, Booking, User logic
│       │   ├── controller/    Court, Booking, Auth endpoints
│       │   ├── dto/           Request objects with validation
│       │   ├── exception/     Custom exceptions and global handler
│       │   ├── security/      CustomUserDetailsService
│       │   └── config/        SecurityConfig, DataSeeder
│       └── resources/
│           └── application.properties
└── frontend/
    ├── package.json
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── api.js
        ├── index.css
        ├── context/      AuthContext, LanguageContext
        ├── components/    Navbar, Footer, ProtectedRoute
        └── pages/         Home, Courts, CreateBooking, Bookings, Login, Register
```

## Prerequisites

- Java 17 or later and Maven
- Node.js 18 or later and npm
- PostgreSQL

## Database setup

Create a database named `padel_booking` (for example, in pgAdmin: right-click
*Databases → Create → Database*). Then confirm the credentials in
`backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/padel_booking
spring.datasource.username=postgres
spring.datasource.password=123
```

Tables (`courts`, `bookings`, `users`) are created automatically on startup, and
the eight sample courts are inserted on first run. The `seed_data.sql` file is
provided for reference and manual setup.

## Running the application

Backend:

```bash
cd backend
mvn spring-boot:run
```

The API runs on `http://localhost:8080`.

Frontend (in a separate terminal):

```bash
cd frontend
npm install
npm run dev
```

The application runs on `http://localhost:5173`.

## Tests

```bash
cd backend
mvn test
```

## REST API

| Method | Endpoint               | Auth     | Description           |
|--------|------------------------|----------|-----------------------|
| POST   | `/api/auth/register`   | Public   | Create an account     |
| POST   | `/api/auth/login`      | Public   | Start a session       |
| POST   | `/api/auth/logout`     | Public   | End the session       |
| GET    | `/api/auth/me`         | Public   | Current user          |
| GET    | `/api/courts`          | Public   | List courts           |
| GET    | `/api/courts/{id}`     | Public   | Get a court           |
| GET    | `/api/bookings`        | Required | List your bookings    |
| POST   | `/api/bookings`        | Required | Create a booking      |
| DELETE | `/api/bookings/{id}`   | Required | Cancel your booking   |

## Authentication and security

Registration hashes the password with BCrypt before persistence; the raw
password is never stored or returned. Login is handled by Spring Security's
authentication manager and stored in the HTTP session, so the browser remains
authenticated through a session cookie (the frontend sends credentials with
each request). Route protection is defined in `SecurityConfig`: the
auth endpoints and court list are public, everything else requires a login.

CSRF protection is disabled to keep the single-page-application and session
login straightforward. This is an acceptable simplification for an academic
project; a production deployment would keep CSRF protection enabled.

## Payment

The booking form includes a demo payment step. This is a simulation for
demonstration purposes only — no real payment is processed and no payment
provider is integrated. For safety, the full card number and CVV never leave
the browser; only the last four digits are sent to the server and stored
alongside the booking for reference.

## Internationalisation

All interface text is defined in `src/context/LanguageContext.jsx` for both
English (`en`) and Georgian (`ka`). The selected language is persisted in the
browser and can be changed at any time from the navigation bar.

## Contact

- Email: dmzhavanadze11@gmail.com
- Phone: 599 99 54 52
