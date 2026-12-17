Act as an experienced Node.js and Express developer.

We are building a beginner-friendly Student Task Manager application.

First, read our README.md and existing db.js to understand the project structure and database design.

Create the backend server code in server.js.

Requirements:

1. Use CommonJS (require) syntax.
2. Load environment variables using dotenv.
3. Import Express, CORS, express-session and our existing db.js.
4. Create an Express application.
5. Configure express.json() middleware to read JSON request bodies.
6. Configure CORS to allow our frontend running through VS Code Live Server to communicate with the backend. Allow credentials because we will use sessions.
7. Use the actual Live Server origin for the CORS configuration. Add a clearly marked constant so we can easily change the port if Live Server uses a different port.
8. Configure express-session with:
   - A secret loaded from process.env.SESSION_SECRET.
   - httpOnly: true
   - sameSite: "lax"
   - secure: false for our local HTTP development environment.
9. Add a simple GET route at /api/health that returns a JSON response confirming that the backend server is running.
10. Start the server using the PORT value from the .env file, with 3000 as the default port.
11. Display a simple console message showing the server URL when it starts.

Important:

- Configure middleware in the correct order, before the API routes.
- Use the existing db.js connection. Do not create another database connection.
- Do not create registration, login, logout, session-check or task CRUD APIs yet.
- Do not modify db.js or any other existing files.
- Do not add extra packages, tables, columns or features.
- Keep the code simple and beginner-friendly.
- Do not use unnecessary advanced patterns or complicated abstractions.

After generating server.js, explain the code section by section in simple language, including Express, dotenv, the database connection, JSON middleware, CORS, sessions and the health-check route.

Stop after completing server.js. Do not start the next file.