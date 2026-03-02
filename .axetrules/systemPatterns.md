# System Patterns

## System Architecture

- **Backend:** Node.js with Express, structured as a REST API, organized with modules for domains (auth, courses, enrollments, payments, dashboard, etc.). Likely follows MVC-like separation.
- **Frontend:** Single Page Application (SPA) using React and Vite. Component-based structure with routing, context for global state (e.g., authentication).

## Key Technical Decisions

- Separation of frontend and backend into independent projects/folders
- Use of RESTful routes for backend API communication
- JWT/session-based authentication and authorization for user roles
- Role-based access for admin vs student
- Payments handled through dedicated payment endpoints (possibly integrates with payment gateways, details TBD)
- Modular organization: each business domain in backend (auth, users, payments, courses, enrollments, dashboard) isolated via its own controller/routes

## Design Patterns in Use

- Backend: MVC (Model-View-Controller) pattern
    - Controllers handle requests; routes map HTTP verbs/paths to controllers; models (not shown here, but inferred present) encapsulate data logic.
- Frontend: Component-based composition
    - React Router for SPA navigation
    - Context API for authentication/user state propagation

## Component/Module Relationships

- **Backend:** Controllers expose routes; business logic per module; central app.js configures middleware and mounts routers.
- **Frontend:** Navbar/Layout components wrap route views; authentication context shared among protected routes and login; dashboard has its own page, as do course management and enrollment.

## Critical Implementation Paths

- Auth flow: User signs in via frontend, token/session issued by backend, stored in frontend, and used in protected requests.
- Course flow: Courses listed on frontend via API; users can enroll using enrollments endpoints; payment triggers enrollment on success.
- Admin flow: Dashboard and management endpoints accessible only to admin users, guarded by backend role middleware and frontend route protections.
