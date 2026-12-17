We are continuing our Student Task Manager project.

Read the existing README.md, db.js and server.js before making changes.

Task: Add a user registration API to our existing server.js.

Requirements:

1. Use the existing Express application and existing database connection.
2. Import the already-installed bcryptjs package.
3. Create a POST API endpoint: /api/register.
4. The API should receive name, email and password from the request body.
5. Validate that all three fields are provided.
6. Remove unnecessary spaces from the name and email, and convert the email to lowercase.
7. Validate the email format.
8. Require a password of at least 8 characters.
9. Check whether the email already exists in the users table. If it exists, return an appropriate error response.
10. Hash the password using bcryptjs before storing it.
11. Insert the name, email and hashed password into the existing users table using a parameterized SQL query with db.prepare().
12. Never store or return the original password or password_hash in the API response.
13. Return appropriate HTTP status codes:
    - 201 for successful registration.
    - 400 for invalid or missing input.
    - 409 if the email is already registered.
    - 500 for unexpected server errors.
14. Return clear JSON responses with a message indicating success or failure.
15. Use async/await for password hashing where appropriate. Remember that better-sqlite3 database queries are synchronous.

Important:

- Add the registration API to the existing server.js.
- Do not create another Express application or another database connection.
- Preserve the existing health-check API, middleware, CORS and session configuration.
- Do not modify db.js or any other files.
- Do not create login, logout, session-check or task APIs yet.
- Do not add extra packages, tables or columns.
- Keep the code simple and beginner-friendly.

After generating the code, explain the registration API section by section, including request.body, validation, duplicate email checking, bcrypt password hashing, parameterized SQL queries and HTTP status codes.

Stop after implementing registration. Do not start the next API.