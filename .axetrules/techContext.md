# Tech Context

## Technologies Used

- **Backend:** Node.js, Express.js
- **Frontend:** React, Vite
- **Database:** (Not specified, but configuration in `puente-abierto-api/src/config/database.js`)
- **Testing:** (Presence of Jest/Mocha/other not yet clear, but `/tests/` exists)
- **Other:** RESTful API, JWT/session authentication, role-based middleware

## Development Setup

- Backend in `/puente-abierto-api/`
    - Environment config via `.env` and `.env.example`
    - Modular structure (`src/modules/`, `src/middlewares/`, `src/config/`)
- Frontend in `/puente-abierto-frontend/`
    - Vite config in `vite.config.js`
    - Entry at `src/main.jsx`
    - Component and context organization

## Technical Constraints

- Separation of concerns: backend and frontend as independent subsystems
- Modularization of business logic on backend (controllers, middlewares, utils, routes)
- Role-based access must be enforced throughout
- Sessions/tokens must be securely managed

## Dependencies

- To be expanded—see `package.json` and per-project `package.json` files
- Likely: express, cors, dotenv (backend); react, react-router, vite (frontend)

## Tool Usage Patterns

- Environment variables for sensitive/configurable values
- Automated tests residing in `/tests/`
- Documentation in `/documentos/`
- Static/media in `/capturas/`
