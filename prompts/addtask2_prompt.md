We want to update our existing `POST /api/tasks` API in `server.js`.

First, inspect the existing `server.js` and `db.js` carefully.

Currently, `POST /api/tasks` supports adding only one task.

Modify this same API so it supports both:

1. Adding one task using:
   `{ "title": "Complete SQL", "description": "Practise SQL JOINs" }`

2. Adding multiple tasks using:
   `{ "tasks": [{ "title": "Complete SQL", "description": "Practise SQL JOINs" }, { "title": "Study Python", "description": "Practise dictionaries" }] }`

Requirements:
- Keep the same endpoint: `POST /api/tasks`.
- Preserve the existing login/session authentication.
- Get the user ID only from `req.session.userId`.
- Validate that every task has a non-empty title.
- Validate that descriptions, if provided, are strings.
- Trim unnecessary spaces from titles and descriptions.
- Use parameterized SQL queries.
- Use a database transaction when inserting multiple tasks, so either all tasks are saved or none are saved if an insertion fails.
- Keep the existing database table structure and default task status.
- Return HTTP 201 with the created task or tasks.
- Return appropriate validation and error responses.
- Do not modify registration, login, logout, GET /api/me, or other existing routes.
- Do not create additional files or APIs.

After making the changes, explain the modified code in beginner-friendly language and show example Postman JSON bodies for both single-task and multiple-task requests.

Stop after completing this modification. Do not implement any other feature.