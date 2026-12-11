# JAM ELS

JAM ELS is a full-stack demonstration of an English-language studio website. Visitors can explore courses, submit an application and leave a review. Administrators can manage review entries and read application and review contact details through protected API endpoints. The interface is in Ukrainian.

## Architecture and stack

- **Frontend:** React, TypeScript, Vite and Less; Vitest and Testing Library for component and unit tests.
- **Backend:** Java, Spring Boot, Spring MVC, Spring Security, Spring Data JPA and Bean Validation.
- **Persistence:** PostgreSQL and Flyway migrations.
- **Operations:** Docker Compose, Maven and npm. Telegram Bot API notifications are optional.

The React development server proxies `/api` requests to Spring Boot. The backend validates requests, applies business rules in services, and persists data through JPA repositories. Flyway manages the schema. Telegram notifications are best-effort and disabled unless both the token and chat ID are configured.

The admin UI is available at `/admin`. Its site-content and image edits are stored in the current browser's local storage; they are not synchronized across devices. The backend stores course applications and reviews in PostgreSQL. Public review responses include the author's name and review text, but exclude the contact phone field. Application creation returns an empty response; application lists and review contacts require admin authentication.

## Run locally with Docker Compose

Requirements: Docker Desktop with Compose. Run commands from the repository root:

```powershell
Copy-Item .env.example .env
docker compose --env-file .env -f docker/docker-compose.yaml up --build
```

Open http://localhost:5173. The backend is available at http://localhost:8091. The frontend container runs the Vite development server; it is intended for local demonstration, not production hosting. The database and backend ports are bound to localhost. Compose uses named volumes for PostgreSQL and frontend dependencies. Existing PostgreSQL volumes retain their data and initial credentials: changing `.env` does not reset them.

Set a local database password and admin credentials in `.env` before starting. The example values are for local demonstration only. To enable Telegram, set `JAMELS_TELEGRAM_BOT_TOKEN` and `JAMELS_TELEGRAM_CHAT_ID` in `.env`. Leave both blank to disable notifications. Never commit `.env` or use real customer data for a public demo.

## Run without Docker

Requirements: JDK 21, Maven 3.9+, Node.js 20.19+ or 22.12+, npm, and a local PostgreSQL instance. Create an empty local database, then set the following environment variables in your shell: `JAMELS_DB_URL` (for example `jdbc:postgresql://localhost:5432/jamels`), `JAMELS_DB_USERNAME`, `JAMELS_DB_PASSWORD`, `JAMELS_ADMIN_USERNAME` and `JAMELS_ADMIN_PASSWORD`. Optionally set `JAMELS_CORS_ORIGINS` to a comma-separated list of trusted frontend origins. Start the backend:

```sh
mvn spring-boot:run
```

In a second terminal:

```sh
cd src/main/resources/frontend
npm ci
npm run dev
```

Vite listens on port 5173 and proxies API requests to port 8090. `VITE_PROXY_TARGET` can override the proxy destination in development.

## Checks and production build

```sh
mvn test
cd src/main/resources/frontend
npm ci
npm test
npm run build
```

The frontend build is written to `src/main/resources/frontend/dist`. Browser tests can be run separately with `npm run test:e2e` after installing Playwright browsers. They mock API calls and do not send Telegram notifications.

## Security and deployment notes

Spring Security denies unspecified routes, protects application lists, review contacts, review deletion and course creation with an admin role, and uses an explicit CORS origin list; wildcards are rejected. Without both admin credentials, no admin account is created. The API uses stateless HTTP Basic authentication. Administrative mutations require the `X-Jamels-Admin: 1` header, which forces a CORS preflight for cross-origin browser requests. Keep the allowed origin list limited to trusted sites. Use HTTPS, restrict access to administration, and add appropriate rate limiting and monitoring before any Internet-facing deployment. Do not rely on the admin URL being obscure. Public forms and public review text require appropriate abuse prevention and privacy handling in a real deployment.

The demo contains placeholder contact details. Frontend variables and bundled assets are public: never put credentials in Vite variables or client-side code. Telegram sends application names and phone numbers to the configured chat when enabled; configure it only when that transfer is appropriate.
