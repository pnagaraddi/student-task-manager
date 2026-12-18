We are continuing our Student Task Manager project.

Read the existing README.md, db.js and server.js before making changes.

Task: Add a user login API to our existing server.js.

Requirements:

1. Create a POST API endpoint: /api/login.
2. Receive email and password from req.body.
3. Validate that both fields are provided and are strings.
4. Remove unnecessary spaces from the email and convert it to lowercase.
5. Find the user in the existing users table using a parameterized SQL query with db.prepare().
6. If the user does not exist, return HTTP 401 with a clear message.
7. Use bcrypt.compare() to verify the entered password against the stored password_hash.
8. If the password is incorrect, return HTTP 401 with a clear message.
9. If the credentials are correct:
   - Regenerate the session before creating the authenticated session.
   - Store the user's ID in req.session.userId.
   - Return a successful JSON response containing the user's id, name and email.
   - Never return the password or password_hash.
10. Use appropriate error handling and HTTP status codes.
11. Keep the code beginner-friendly and easy to understand.

Important:

- Use the existing Express application, database connection, bcrypt import and session middleware.
- Do not create another Express application or database connection.
- Preserve the existing health-check and registration APIs.
- Do not modify db.js or any other files.
- Do not create logout, session-check or task APIs yet.
- Do not install additional packages.
- Use async/await where appropriate.
- Remember that better-sqlite3 database queries are synchronous.

After generating the code, explain the login API section by section, especially bcrypt.compare(), session regeneration, req.session.userId and the response.

Stop after implementing the login API. Do not start the next API.