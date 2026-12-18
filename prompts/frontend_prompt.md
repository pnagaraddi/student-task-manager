We are continuing our existing Student Task Manager project.

Our HTML and CSS files are already created:

- public/index.html
- public/dashboard.html
- public/style.css

Our backend is already implemented in:

- server.js
- db.js

The backend uses Node.js, Express, SQLite, bcryptjs and express-session.

Now create two frontend JavaScript files:

1. public/auth.js
2. public/dashboard.js

First, carefully inspect the existing HTML files and server.js. Understand the exact HTML element IDs, API endpoints, request fields and response formats before writing the JavaScript.

Use this backend API base URL:

http://localhost:3000

## Part 1: Create public/auth.js

Implement the following functionality:

**1. Login and Register tabs**
- Use #showLoginTab and #showRegisterTab.
- Clicking Login should show the login form.
- Clicking Register should show the registration form.
- Update the active tab styling.
- Use the existing HTML classes and IDs.

**2. User Registration**
- Read name, email and password from the registration form.
- Send a POST request to /api/register.
- Send the data as JSON.
- Include credentials: "include".
- Display success or error messages inside #authMessage.
- After successful registration, switch to the Login form.
- Handle duplicate email and validation errors.

**3. User Login**
- Read email and password from the login form.
- Send a POST request to /api/login.
- Send the data as JSON.
- Include credentials: "include".
- Display backend error messages when login fails.
- After successful login, redirect to dashboard.html.

**4. Error handling**
- Handle network errors gracefully.
- Prevent default form submission.
- Do not store passwords or session IDs in localStorage or sessionStorage.

## Part 2: Create public/dashboard.js

Implement the following functionality:

**1. Check Login Session**
- When dashboard.html loads, call GET /api/me.
- Include credentials: "include".
- If the user is not logged in or receives a 401 response, redirect to index.html.
- Display the logged-in user's name in #userName.

**2. Load Tasks**
- Call GET /api/tasks.
- Include credentials: "include".
- The backend returns an array of tasks.
- Display the tasks inside #taskList.
- Each task should show its title, description, status and created date.
- Use the existing CSS classes.

**3. Add a Task**
- Use #taskForm.
- Read the title and description.
- Send POST /api/tasks with JSON containing title and description.
- Include credentials: "include".
- Refresh the task list and summary counts after successful creation.
- Clear the form after success.

**4. Edit a Task**
- Provide an Edit button for each task.
- Allow the user to update its title, description and status.
- Send PUT /api/tasks/:id.
- Include all three fields in the request: title, description and status.
- Valid status values are Pending, In Progress and Completed.
- Refresh the task list and counts after updating.

**5. Delete a Task**
- Provide a Delete button for each task.
- Ask for confirmation before deleting.
- Send DELETE /api/tasks/:id.
- Include credentials: "include".
- Refresh the task list and counts after successful deletion.

**6. Search and Filter**
- Use #searchInput to search tasks by title or description.
- Use #statusFilter to filter by Pending, In Progress or Completed.
- Support using search and status filter together.
- Update the displayed tasks whenever the search or filter changes.

**7. Dashboard Summary**
Update these existing elements:
- #totalTasksCount
- #pendingTasksCount
- #inProgressTasksCount
- #completedTasksCount

Counts must update after adding, editing or deleting tasks.

**8. Logout**
- Use #logoutButton.
- Send POST /api/logout.
- Include credentials: "include".
- After successful logout, redirect to index.html.
- Handle errors gracefully.

## Important Development Rules

- Create only public/auth.js and public/dashboard.js.
- Do not modify index.html, dashboard.html, style.css, server.js or db.js.
- Do not create additional files.
- Use beginner-friendly JavaScript with clear comments.
- Use async/await for fetch requests.
- Include credentials: "include" in every API fetch request.
- Use the exact HTML IDs and backend API routes.
- Do not trust user_id from the frontend.
- Use textContent and safe DOM methods when displaying task data. Do not insert user-provided task content directly using unsafe innerHTML.
- Keep the implementation simple and easy for beginners to understand.
- Reuse existing CSS classes wherever possible.
- Do not introduce unnecessary libraries or frameworks.

After creating both files:
1. Explain the purpose of auth.js and dashboard.js.
2. Explain how each frontend function communicates with the backend.
3. List the APIs used by each file.
4. Tell us how to test registration, login, task CRUD, search, filtering and logout.
5. Mention any HTML IDs that are missing or do not match the existing files.

Do not modify existing working code just to make the implementation easier.