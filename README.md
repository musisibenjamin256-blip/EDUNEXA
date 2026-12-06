# Caring Heart Secondary School Management System

A full-stack starter application for Caring Heart Secondary School, built with React, Express, Prisma and PostgreSQL. It includes authentication, role-based access, a dashboard, and working CRUD foundations for the major school modules.

## Requirements
- Node.js 20 or newer
- npm 10 or newer
- Docker Desktop (recommended) OR a running PostgreSQL 15+ server
- Visual Studio Code

## 1. Open the project
Extract the ZIP file, then open the `caring-heart-school-management` folder in VS Code.

## 2. Install dependencies
Open VS Code Terminal in the project root and run:

```bash
npm install
```

## 3. Configure environment
Copy `.env.example` to `server/.env` (Windows PowerShell):

```powershell
Copy-Item .env.example server/.env
```

On macOS/Linux:

```bash
cp .env.example server/.env
```

Edit `server/.env`. Set a strong, unique `JWT_SECRET`. The example database URL works with the included Docker Compose configuration.

## 4. Start PostgreSQL
If using Docker:

```bash
docker compose up -d
```

Alternatively, create a PostgreSQL database and update `DATABASE_URL` in `server/.env`.

## 5. Create tables and sample data

```bash
npm run db:generate
npm run db:migrate -w server -- --name init
npm run db:seed
```

## 6. Run the application

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend health check: http://localhost:4000/api/health

### Sample login
- Email: `admin@caringheart.ug`
- Password: `ChangeMe123!`

**Change this password immediately after first login.** Sample credentials are for local development only.

## Included modules
Dashboard; student records; staff records; classes and streams; subjects; attendance; examinations and marks; fee invoices and payments; library books and loans; boarding houses; transport; announcements; discipline; assignments; audit logs; users and roles.

The database schema contains linked entities for these modules. The UI currently provides working list/create/update/delete foundations for the core records and a module directory for the remaining modules. Add school-specific workflows, validations, approvals and reports before production deployment.

## Production deployment checklist
1. Deploy the React client to a static host and the API to a Node-compatible host.
2. Use a managed PostgreSQL database with automated backups and point-in-time recovery.
3. Set production environment variables in the hosting provider; never commit `.env`.
4. Set `CLIENT_ORIGIN` to the exact HTTPS frontend domain.
5. Use HTTPS, strong secrets, rate limiting, monitoring and a tested backup-restore process.
6. Configure email/SMS providers before enabling notifications.
7. Review Uganda's Data Protection and Privacy Act requirements. Student records are sensitive: restrict access, obtain appropriate consent, define retention periods and train staff.
8. Have a qualified developer conduct security testing before uploading real learner data.

## Important scope note
This is a runnable, extensible school-management foundation, not a certified accounting, payroll, UNEB or statutory reporting product. Verify grading rules, financial controls, privacy obligations and school policies before operational use.
