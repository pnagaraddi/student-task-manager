We are continuing our existing Student Task Manager project.

First, carefully inspect the existing `server.js` and `db.js`.

We have already implemented and tested:
- User registration
- User login and logout
- Session authentication
- GET `/api/me`
- POST `/api/tasks` – supports adding one or multiple tasks.

Now implement the following two APIs in the existing `server.js`.

### 1. GET `/api/tasks` – Retrieve All Tasks

Requirements:
- Check whether the user is logged in using `req.session.userId`.
- Return HTTP 401 if the user is not authenticated.
- Retrieve only the tasks belonging to the logged-in user.
- Use a parameterized SQL query.
- Sort tasks by newest first.
- Return HTTP 200 with the tasks inside a JSON array.
- Return an empty array if the user has no tasks.

### 2. PUT `/api/tasks/:id` – Update One Task

We want to update only one task per request.

Requirements:
- Check whether the user is logged in.
- Read the task ID from `req.params.id`.
- Allow updating the task's title, description and status.
- Validate that the task ID is a valid positive integer.
- Validate that the title is not empty.
- Validate that the description is a string if provided.
- Allow only these three status values:
  - Pending
  - In Progress
  - Completed
- Ensure the logged-in user can update only their own tasks.
- Use both the task ID and logged-in user ID in the SQL query.
- Use parameterized SQL queries.
- Return HTTP 404 if the task does not exist or does not belong to the logged-in user.
- Return HTTP 200 with the updated task after successful modification.
- Handle invalid input and server errors appropriately.

### Important instructions
- Preserve all existing working APIs.
- Do not modify registration, login, logout or GET `/api/me`.
- Do not modify the existing POST `/api/tasks` implementation.
- Do not change the database table structure.
- Do not create additional files.
- Keep the code beginner-friendly with comments explaining important logic.

After implementation:
1. Explain both APIs in simple language.
2. Show the Postman method, URL and JSON body for testing each API.
3. Explain how the task ID is used in the PUT URL.
4. Stop after implementing these two APIs. Do not implement DELETE yet.