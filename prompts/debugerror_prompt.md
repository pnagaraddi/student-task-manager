Our Student Task Manager displays this error when I open the frontend using Live Server:

"Unable to connect to the server. Make sure the backend is running."

Frontend URL: http://localhost:8080/public/index.html

Backend URL: http://localhost:3000

Please inspect the existing project files, especially server.js, auth.js, dashboard.js and the CORS configuration.

1. Identify the exact reason why the frontend cannot connect to the backend.
2. Check the backend port, API URLs, CORS origin and credentials configuration.
3. Check whether the backend server is running and whether the API endpoints are correct.
4. Explain the issue in simple language.
5. Fix only the necessary code without changing the existing UI or unrelated functionality.
6. Tell me exactly which files you modified and how to test the fix.

Do not rewrite the entire project or create additional files.