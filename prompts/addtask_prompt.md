We are continuing our existing Student Task Manager project.

Please inspect the existing `server.js` and `db.js` files before making changes.

Our registration, login, current-user (`GET /api/me`), and logout APIs are already implemented and tested.

Now create the **Add Task API** in the existing `server.js`.

Create POST /api/tasks

Requirements:

1. Check whether the user is logged in using `req.session.userId`.
2. If the user is not logged in, return HTTP 401.
3. Accept `title` and `description` from `req.body`.
4. Validate that the title is provided and is not empty.
5. Get the logged-in user's ID from `req.session.userId`. Never accept the task owner's ID from the frontend.
6. Insert the task into the existing SQLite `tasks` table using a parameterized SQL query.
7. Use the database's default status of `Pending`.
8. Return HTTP 201 with a success message and the newly created task details.
9. Handle errors appropriately.

Important instructions:
- Modify only the existing `server.js`.
- Preserve all existing APIs and middleware.
- Use the existing database connection from `db.js`.
- Do not install additional packages.
- Keep the code simple and beginner-friendly.
- Add short comments explaining important steps.
- Do not create any frontend code or other task APIs yet.

After completing the API, explain the changes briefly and show me how to test it.

Stop after creating the Add Task API.