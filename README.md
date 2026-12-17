Analyzed README_prompt.md:L1-82

# Student Task Manager

A beginner-friendly full-stack web application where students can register, log in, and manage their personal tasks.

> **Project Status:** Planning phase. All features listed below are **planned** and have not yet been implemented.

---

## Planned Features

- **User Authentication (Planned):** Register a new account, log in, and log out securely.
- **Protected Dashboard (Planned):** Only logged-in students can open and use the task dashboard.
- **Task Management (Planned):** Add, view, edit, and delete personal tasks.
- **Task Status Tracking (Planned):** Mark tasks as `pending` or `completed`.
- **Search & Filter (Planned):** Search tasks by text and filter them by status.
- **Dashboard Summary (Planned):** View quick counts of total, pending, and completed tasks.

---

## Technology Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** SQLite with `better-sqlite3`
- **Authentication:** `bcryptjs` and `express-session`
- **Configuration:** `dotenv`
- **CORS:** `cors`
- **Tools:** Antigravity, Git, GitHub, and Live Server

---

## Project Structure

All frontend files live directly inside the `public` folder:

```text
student-task-manager/
├── public/
│   ├── index.html
│   ├── dashboard.html
│   ├── style.css
│   ├── auth.js
│   └── dashboard.js
├── db.js
├── server.js
├── .env
├── .env.example
├── .gitignore
├── README.md
├── package.json
└── package-lock.json
```

---

## Database Design & Relationships

The SQLite database uses two related tables:

1. **`Users`**
   - `id` (Primary Key)
   - `name`
   - `email`
   - `password_hash`

2. **`Tasks`**
   - `id` (Primary Key)
   - `user_id` (Foreign Key referencing `Users.id`)
   - `title`
   - `description`
   - `status`
   - `created_at`

**Relationship & Access Rule:**
- One user can have many tasks (**one-to-many** relationship via `Tasks.user_id`).
- Students can only view, edit, or delete their own tasks. The backend identifies task ownership using the logged-in user's session rather than trusting client-sent user IDs.

---

## Application Workflow

1. **Register:** A student creates an account on `index.html`. Their password is hashed before being saved.
2. **Log In:** The student logs in with their email and password. Express creates a session for that user.
3. **Access Dashboard:** The student is redirected to `dashboard.html`. The page verifies the active session before loading data.
4. **Manage Tasks:** The student adds, views, edits, deletes, searches, filters, and updates task statuses (`pending` / `completed`), and sees the updated task summary.
5. **Log Out:** Clicking log out ends the session on the server and returns the student to `index.html`.

---

## Planned API Endpoints

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `POST` | `/api/register` | Create a new student account |
| `POST` | `/api/login` | Verify credentials and start a login session |
| `POST` | `/api/logout` | End the current login session |
| `GET` | `/api/me` | Get the currently logged-in student's info |
| `GET` | `/api/tasks` | Fetch all tasks belonging to the logged-in student |
| `POST` | `/api/tasks` | Create a new task for the logged-in student |
| `PUT` | `/api/tasks/:id` | Update a specific task owned by the logged-in student |
| `DELETE` | `/api/tasks/:id` | Delete a specific task owned by the logged-in student |

---

## Environment Variables

Create a `.env` file in the project root (based on `.env.example`) with the following variables:

- `PORT=3000` — The port where the Express backend server runs.
- `SESSION_SECRET` — A private random text value used by `express-session` to sign session cookies.

---

## Setup & Running Locally

### 1. Initialize and Install Dependencies

```sh
npm init -y
npm install express cors better-sqlite3 bcryptjs express-session dotenv
```

### 2. Start the Backend Server

```sh
node server.js
```

### 3. Run the Frontend (Live Server & CORS Note)

- Open the frontend using **Live Server** in your editor.
- Live Server chooses a local port that may differ from one computer to another.
- Because the frontend and backend run on different origins, configure `cors` in the backend using your **actual Live Server origin** (and allow credentials for session cookies) instead of hardcoding a single universal frontend port.

---

## Basic Git & GitHub Workflow

1. Initialize Git (if not already initialized) and make sure `.gitignore` excludes `node_modules/`, `.env`, and local database files.
2. Check modified files: `git status`
3. Stage changes: `git add .`
4. Commit changes with a clear message: `git commit -m "Describe your change"`
5. Push commits to GitHub: `git push origin main`

---

## Development Phases

1. **Phase 1 — Project Setup:** Initialize npm, install packages, set up `.env`, `.env.example`, `.gitignore`, and the database schema in `db.js`.
2. **Phase 2 — Authentication API:** Build `/api/register`, `/api/login`, `/api/logout`, `/api/me`, and session middleware in `server.js`.
3. **Phase 3 — Task API:** Build the `/api/tasks` CRUD endpoints with session-based ownership checks.
4. **Phase 4 — Frontend UI:** Build `index.html`, `dashboard.html`, `style.css`, `auth.js`, and `dashboard.js` inside `public/`.
5. **Phase 5 — Integration & Testing:** Connect frontend to backend via Live Server, verify CORS and sessions, and test all user flows.

---

## Testing Checklist

- [ ] New student can register and duplicate emails are rejected
- [ ] Registered student can log in and unauthenticated users cannot access `dashboard.html` or `/api/tasks`
- [ ] Logged-in student can add, view, edit, and delete their own tasks
- [ ] Tasks can be marked as `pending` or `completed`, updating the dashboard summary
- [ ] Search and status filter return expected tasks
- [ ] A student cannot view, edit, or delete another student's tasks
- [ ] Logging out destroys the session and blocks protected routes again

---

## Security Considerations

- **Password Hashing:** Never store plain-text passwords; hash passwords with `bcryptjs` before saving to SQLite.
- **Session Protection:** Keep `SESSION_SECRET` inside `.env` and never commit `.env` to GitHub.
- **Authorization Checks:** Always read the user ID from the server session and filter every task query by `user_id` so users can only access their own tasks.
- **CORS Configuration:** Allow only your active Live Server frontend origin rather than opening CORS to all origins, especially when sending session cookies.
- **Parameterized Queries:** Use SQL placeholders in `better-sqlite3` queries to prevent SQL injection.