# Photography Agency Operations Platform

Internal management platform for a photography agency. The app helps Damini manage employees, assign editing tasks, track deadlines, review submissions, and keep work organized from one dashboard.

## Features

- Login and logout with secure JWT cookie sessions.
- Role-based access for admin, controller, and users.
- Admin dashboard for Damini.
- Controller review dashboard for Emmanuel.
- User task workspace for editors/employees.
- User management: add, rename, edit email, change role, and remove users.
- Task management: create, assign, edit, delete, and update status.
- Statuses: pending, in progress, completed.
- Controller approval flow: approve or reject submitted work.
- Comments on tasks.
- In-app notifications and deadline reminders.
- Calendar view for task deadlines.
- File delivery through Google Drive links, with optional Cloudinary upload support.
- Responsive premium SaaS-style dashboard UI.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Shadcn-style UI components
- Prisma ORM
- PostgreSQL
- FullCalendar
- Lucide React icons
- Zod validation
- JWT authentication

## Project Structure

```text
actions/       Server actions for auth, tasks, users, notifications
app/           Next.js App Router pages and layouts
components/    Reusable UI, dashboard, task, and calendar components
hooks/         Shared React hooks
lib/           Auth, Prisma, validation, session, notifications, utilities
prisma/        Database schema, migrations, and seed script
types/         Shared TypeScript types
utils/         Route and app constants
```

## Environment Setup

Create `.env` in the project root:

```env
DATABASE_URL="your-postgresql-url"
JWT_SECRET="your-long-random-secret-at-least-32-characters"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=""
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=""
```

Only `DATABASE_URL`, `JWT_SECRET`, and `NEXT_PUBLIC_APP_URL` are required for normal use.

Cloudinary values are optional. If they are empty, users can still submit Google Drive or delivery links.

## Run Locally

Use PowerShell from the project folder:

```powershell
cd "c:\Users\Lenovo\Downloads\MP!"
npm install
npx prisma migrate dev
npm run db:seed
npm run dev
```

Open:

```text
http://localhost:3000
```

## Production-Like Local Run

This is faster than development mode:

```powershell
cd "c:\Users\Lenovo\Downloads\MP!"
npx next build
npm run start
```

If port `3000` is already busy:

```powershell
npm run start -- -p 3001
```

Then open:

```text
http://localhost:3001
```

## Seeded Login Credentials

The seed script creates only the main admin and controller accounts.

```text
Admin
Email: damini@agency.local
Password: password123
```

```text
Controller
Email: emmanuel@agency.local
Password: password123
```

Damini can create, rename, edit, and delete employees from:

```text
Dashboard -> Users
```

No sample tasks are seeded.

## Common Commands

```powershell
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
npm run db:seed
npx prisma migrate dev
npx prisma studio
```

## Database Notes

The app uses PostgreSQL through Prisma.

Recommended providers:

- Neon
- Supabase
- Railway
- Vercel Postgres
- Local PostgreSQL

For Neon, copy the pooled connection string from the Neon dashboard and put it in `DATABASE_URL`.

## Roles

### Admin

Damini can:

- Manage users.
- Create and assign tasks.
- Edit and delete tasks.
- View all tasks and calendars.
- Review progress and analytics.
- Update employee names, emails, and roles.

### Controller

Emmanuel can:

- View all tasks.
- Review completed submissions.
- Approve or reject work.
- Add comments.
- Monitor delays.

### User

Employees can:

- View assigned tasks.
- Update task status.
- Submit file links.
- View their calendar.
- Receive notifications.

## Deployment

1. Create a PostgreSQL database.
2. Add environment variables to Vercel.
3. Run migrations:

```powershell
npx prisma migrate deploy
```

4. Seed initial accounts once:

```powershell
npm run db:seed
```

5. Deploy the Next.js app to Vercel.

## Testing Checklist

- Login as Damini.
- Create users from `Dashboard -> Users`.
- Create a task and assign it to a user.
- Login as that user and confirm they only see assigned tasks.
- Update task status.
- Submit a delivery link.
- Login as Emmanuel and approve or reject the task.
- Add comments.
- Check notifications.
- Open the calendar and click a task deadline.
- Confirm non-admin users cannot access user management.

## Future Enhancements

- Email reminders through Resend.
- Password reset and invite emails.
- Client/project grouping.
- File preview and version history.
- Audit logs.
- Better analytics by employee and deadline performance.
- Background cron job for reminder generation.
