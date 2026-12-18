We are continuing our existing Student Task Manager project.

Our backend uses Node.js, Express, SQLite with better-sqlite3, bcryptjs and express-session.

First, carefully inspect the existing `server.js` and `db.js` files.

We have already implemented:
- Health-check API
- User registration API
- User login API
- Check logged-in user API
- User logout API
- Add one or multiple tasks API
- Get all tasks API
- Update a task API using PUT

Now implement the final backend API:

DELETE /api/tasks/:id

Requirements:
1. The user must be logged in to delete a task.
2. Read the task ID from `req.params.id`.
3. Validate that the ID is a positive integer.
4. Delete only the task belonging to the currently logged-in user.
5. Use a parameterized SQL query with both task ID and session user ID.
6. If no task is found or the task does not belong to the logged-in user, return 404.
7. On successful deletion, return status 200 with a clear success message.
8. Handle unexpected errors with status 500.
9. Follow the existing coding style and response format in `server.js`.

Important:
- Do not modify any existing working APIs.
- Do not change the database structure.
- Do not create additional files.
- Add the DELETE route in the appropriate location in `server.js`.
- After implementation, explain the new route and show its expected request and response.

Do not start building the frontend yet. We will complete and test the entire backend first.