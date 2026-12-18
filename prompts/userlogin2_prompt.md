We are continuing our existing Student Task Manager project.

Our backend is built using Node.js, Express, SQLite with better-sqlite3, bcryptjs, and express-session.

First, carefully inspect the existing `server.js` and `db.js` files.

We have already implemented:
- Express server setup
- JSON middleware
- CORS middleware
- Express session middleware
- Health-check API (`GET /api/health`)
- User registration API (`POST /api/register`)
- User login API (`POST /api/login`)

Now we need to complete the next two APIs in our existing `server.js`.

1. Improve the existing Login API

Before sending the successful login response:
- Keep the existing `req.session.regenerate()` logic.
- Set `req.session.userId = user.id`.
- Call `req.session.save()` to ensure the session is saved before responding.
- Handle any session-saving error and return an appropriate HTTP 500 response.
- Preserve the existing login functionality and safe user response.
- Never return the password or password hash.

 2. Create GET /api/me – Get Current Logged-in User

This API should identify the currently logged-in user.

Requirements:
- Check whether `req.session.userId` exists.
- If it does not exist, return HTTP 401 with a suitable message.
- If it exists, retrieve the user's details from the existing SQLite `users` table using that ID.
- Use a parameterized SQL query.
- Return HTTP 200 with the user's id, name, and email.
- Never return the password or password_hash.
- If the user does not exist in the database, destroy the invalid session and return HTTP 401.
- Handle errors appropriately.

3. Create POST /api/logout – Logout User

This API should log out the currently logged-in user.

Requirements:
- Use `req.session.destroy()` to destroy the current session.
- Handle errors during session destruction.
- After successful session destruction, clear the session cookie using the correct cookie name and compatible cookie options for our existing session configuration.
- Return HTTP 200 with a suitable logout success message.

Important instructions

- Modify only the existing `server.js` file.
- Preserve the existing registration API, login API, health-check API, middleware, and database connection.
- Do not modify `db.js` or any frontend files.
- Do not install additional packages.
- Keep the code beginner-friendly.
- Add short comments explaining the important steps.
- Do not introduce unnecessary features or abstractions.

After completing the changes:
1. Show me the updated sections.
2. Briefly explain what each new API does.
3. Explain what was changed in the login API.
4. Stop. Do not create any task APIs or frontend code yet.