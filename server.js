require("dotenv").config();

const express = require("express");
const cors = require("cors");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

// Update this port to match the port shown by VS Code Live Server on your computer
const LIVE_SERVER_PORT = 5500;
const FRONTEND_ORIGIN = `http://127.0.0.1:${LIVE_SERVER_PORT}`;

// 1. Parse incoming JSON request bodies
app.use(express.json());

// 2. Allow requests and session cookies from the Live Server frontend origin
app.use(
    cors({
        origin: FRONTEND_ORIGIN,
        credentials: true
    })
);

// 3. Configure session cookies for authentication
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            sameSite: "lax",
            secure: false
        }
    })
);

// Health-check route to confirm the backend server is running
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        message: "Student Task Manager backend server is running!"
    });
});

// Register a new student account
app.post("/api/register", async (req, res) => {
    try {
        const { name, email, password } = req.body || {};

        // 1. Check that name, email, and password are provided as strings
        if (
            !name ||
            !email ||
            !password ||
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).json({
                message: "Name, email, and password are required."
            });
        }

        // 2. Trim extra spaces and convert email to lowercase
        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();

        if (!cleanName || !cleanEmail) {
            return res.status(400).json({
                message: "Name and email cannot be empty."
            });
        }

        // 3. Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(cleanEmail)) {
            return res.status(400).json({
                message: "Please enter a valid email address."
            });
        }

        // 4. Require password to be at least 8 characters
        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters long."
            });
        }

        // 5. Check if the email is already registered (better-sqlite3 is synchronous)
        const existingUser = db
            .prepare("SELECT id FROM Users WHERE email = ?")
            .get(cleanEmail);

        if (existingUser) {
            return res.status(409).json({
                message: "This email is already registered."
            });
        }

        // 6. Hash the password before storing it
        const passwordHash = await bcrypt.hash(password, 10);

        // 7. Insert the new user using a parameterized SQL query
        const result = db
            .prepare("INSERT INTO Users (name, email, password_hash) VALUES (?, ?, ?)")
            .run(cleanName, cleanEmail, passwordHash);

        // 8. Return success without ever sending back password or password_hash
        return res.status(201).json({
            message: "User registered successfully!",
            user: {
                id: result.lastInsertRowid,
                name: cleanName,
                email: cleanEmail
            }
        });
    } catch (error) {
        if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
            return res.status(409).json({
                message: "This email is already registered."
            });
        }

        console.error("Error registering user:", error);
        return res.status(500).json({
            message: "Server error while registering user."
        });
    }
});

// Log in an existing student
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body || {};

        // 1. Check that email and password are provided as strings
        if (
            !email ||
            !password ||
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).json({
                message: "Email and password are required."
            });
        }

        // 2. Trim extra spaces and convert email to lowercase
        const cleanEmail = email.trim().toLowerCase();

        if (!cleanEmail) {
            return res.status(400).json({
                message: "Email cannot be empty."
            });
        }

        // 3. Look up the user by email (better-sqlite3 is synchronous)
        const user = db
            .prepare("SELECT id, name, email, password_hash FROM Users WHERE email = ?")
            .get(cleanEmail);

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // 4. Compare entered password against the stored password_hash
        const isPasswordValid = await bcrypt.compare(password, user.password_hash);

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // 5. Regenerate the session, save userId, and respond without password_hash
        req.session.regenerate((err) => {
            if (err) {
                console.error("Error regenerating session:", err);
                return res.status(500).json({
                    message: "Server error while logging in."
                });
            }

            req.session.userId = user.id;

            // Ensure the session is saved before sending the response
            req.session.save((saveErr) => {
                if (saveErr) {
                    console.error("Error saving session:", saveErr);
                    return res.status(500).json({
                        message: "Server error while saving session."
                    });
                }

                return res.status(200).json({
                    message: "Login successful!",
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email
                    }
                });
            });
        });
    } catch (error) {
        console.error("Error logging in user:", error);
        return res.status(500).json({
            message: "Server error while logging in."
        });
    }
});

// Get the currently logged-in student
app.get("/api/me", (req, res) => {
    try {
        // 1. Check if a logged-in user ID exists in the session
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Not authenticated. Please log in."
            });
        }

        // 2. Fetch user details (without password_hash) using a parameterized query
        const user = db
            .prepare("SELECT id, name, email FROM Users WHERE id = ?")
            .get(req.session.userId);

        // 3. If the user does not exist anymore, destroy the invalid session
        if (!user) {
            return req.session.destroy((err) => {
                if (err) {
                    console.error("Error destroying invalid session:", err);
                }

                res.clearCookie("connect.sid", {
                    httpOnly: true,
                    sameSite: "lax",
                    secure: false
                });

                return res.status(401).json({
                    message: "Invalid session. Please log in again."
                });
            });
        }

        // 4. Return the current user's safe details
        return res.status(200).json({
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        console.error("Error fetching current user:", error);
        return res.status(500).json({
            message: "Server error while checking current user."
        });
    }
});

// Log out the currently logged-in student
app.post("/api/logout", (req, res) => {
    try {
        // 1. Destroy the current session on the server
        req.session.destroy((err) => {
            if (err) {
                console.error("Error destroying session:", err);
                return res.status(500).json({
                    message: "Server error while logging out."
                });
            }

            // 2. Clear the session cookie using matching cookie options
            res.clearCookie("connect.sid", {
                httpOnly: true,
                sameSite: "lax",
                secure: false
            });

            // 3. Confirm logout succeeded
            return res.status(200).json({
                message: "Logout successful!"
            });
        });
    } catch (error) {
        console.error("Error logging out user:", error);
        return res.status(500).json({
            message: "Server error while logging out."
        });
    }
});

// Helper to validate and clean a single task object
function validateTaskInput(taskData) {
    if (!taskData || typeof taskData !== "object" || Array.isArray(taskData)) {
        return { error: "Each task must be an object with a title." };
    }

    const { title, description } = taskData;

    if (!title || typeof title !== "string" || !title.trim()) {
        return { error: "Task title is required." };
    }

    if (description !== undefined && description !== null && typeof description !== "string") {
        return { error: "Task description must be a string." };
    }

    return {
        title: title.trim(),
        description: typeof description === "string" ? description.trim() : ""
    };
}

// Add one task or multiple tasks for the currently logged-in student
app.post("/api/tasks", (req, res) => {
    try {
        // 1. Check that the user is logged in using the server session
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Not authenticated. Please log in."
            });
        }

        // 2. Get the task owner's ID only from the session
        const userId = req.session.userId;
        const body = req.body || {};
        const isBatchRequest = body.tasks !== undefined;

        // 3. Validate either a single task or an array of tasks
        let tasksToInsert = [];

        if (isBatchRequest) {
            if (!Array.isArray(body.tasks) || body.tasks.length === 0) {
                return res.status(400).json({
                    message: "Please provide a non-empty array of tasks."
                });
            }

            for (let i = 0; i < body.tasks.length; i++) {
                const validated = validateTaskInput(body.tasks[i]);
                if (validated.error) {
                    return res.status(400).json({
                        message: `Task ${i + 1}: ${validated.error}`
                    });
                }
                tasksToInsert.push(validated);
            }
        } else {
            const validated = validateTaskInput(body);
            if (validated.error) {
                return res.status(400).json({
                    message: validated.error
                });
            }
            tasksToInsert.push(validated);
        }

        // 4. Prepare parameterized SQL queries (status defaults to 'Pending')
        const insertTaskStmt = db.prepare(
            "INSERT INTO Tasks (user_id, title, description) VALUES (?, ?, ?)"
        );
        const selectTaskStmt = db.prepare(
            "SELECT id, user_id, title, description, status, created_at FROM Tasks WHERE id = ?"
        );

        // 5. Insert inside a transaction so multiple tasks succeed or fail together
        const insertTasksTransaction = db.transaction((taskList) => {
            const createdTasks = [];

            for (const task of taskList) {
                const result = insertTaskStmt.run(userId, task.title, task.description);
                const createdTask = selectTaskStmt.get(result.lastInsertRowid);
                createdTasks.push(createdTask);
            }

            return createdTasks;
        });

        const createdTasks = insertTasksTransaction(tasksToInsert);

        // 6. Return HTTP 201 with the created task or tasks
        if (isBatchRequest) {
            return res.status(201).json({
                message: "Tasks added successfully!",
                tasks: createdTasks
            });
        }

        return res.status(201).json({
            message: "Task added successfully!",
            task: createdTasks[0]
        });
    } catch (error) {
        console.error("Error adding task:", error);
        return res.status(500).json({
            message: "Server error while adding task."
        });
    }
});

// Retrieve all tasks belonging to the currently logged-in student
app.get("/api/tasks", (req, res) => {
    try {
        // 1. Check that the user is logged in using the server session
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Not authenticated. Please log in."
            });
        }

        // 2. Fetch only tasks owned by the logged-in user, sorted newest first
        const tasks = db
            .prepare(
                "SELECT id, user_id, title, description, status, created_at FROM Tasks WHERE user_id = ? ORDER BY created_at DESC, id DESC"
            )
            .all(req.session.userId);

        // 3. Return the tasks array (empty array [] if no tasks exist)
        return res.status(200).json(tasks);
    } catch (error) {
        console.error("Error fetching tasks:", error);
        return res.status(500).json({
            message: "Server error while fetching tasks."
        });
    }
});

// Update one task belonging to the currently logged-in student
app.put("/api/tasks/:id", (req, res) => {
    try {
        // 1. Check that the user is logged in using the server session
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Not authenticated. Please log in."
            });
        }

        // 2. Read and validate the task ID from the URL (:id)
        const taskId = Number(req.params.id);
        if (!Number.isInteger(taskId) || taskId <= 0) {
            return res.status(400).json({
                message: "Invalid task ID. Please provide a positive integer."
            });
        }

        // 3. Validate title and description using our helper
        const body = req.body || {};
        const validated = validateTaskInput(body);
        if (validated.error) {
            return res.status(400).json({
                message: validated.error
            });
        }

        // 4. Validate that status is one of the three allowed values
        const allowedStatuses = ["Pending", "In Progress", "Completed"];
        const cleanStatus = typeof body.status === "string" ? body.status.trim() : "";

        if (!allowedStatuses.includes(cleanStatus)) {
            return res.status(400).json({
                message: "Status must be 'Pending', 'In Progress', or 'Completed'."
            });
        }

        // 5. Update the task only if both task ID and user_id match
        const result = db
            .prepare(
                "UPDATE Tasks SET title = ?, description = ?, status = ? WHERE id = ? AND user_id = ?"
            )
            .run(
                validated.title,
                validated.description,
                cleanStatus,
                taskId,
                req.session.userId
            );

        // 6. If no row changed, the task either doesn't exist or belongs to someone else
        if (result.changes === 0) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        // 7. Fetch and return the updated task
        const updatedTask = db
            .prepare(
                "SELECT id, user_id, title, description, status, created_at FROM Tasks WHERE id = ? AND user_id = ?"
            )
            .get(taskId, req.session.userId);

        return res.status(200).json({
            message: "Task updated successfully!",
            task: updatedTask
        });
    } catch (error) {
        console.error("Error updating task:", error);
        return res.status(500).json({
            message: "Server error while updating task."
        });
    }
});

// Delete one task belonging to the currently logged-in student
app.delete("/api/tasks/:id", (req, res) => {
    try {
        // 1. Check that the user is logged in using the server session
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Not authenticated. Please log in."
            });
        }

        // 2. Read and validate the task ID from the URL (:id)
        const taskId = Number(req.params.id);
        if (!Number.isInteger(taskId) || taskId <= 0) {
            return res.status(400).json({
                message: "Invalid task ID. Please provide a positive integer."
            });
        }

        // 3. Delete the task only if both task ID and user_id match
        const result = db
            .prepare("DELETE FROM Tasks WHERE id = ? AND user_id = ?")
            .run(taskId, req.session.userId);

        // 4. If no row was deleted, the task doesn't exist or belongs to another user
        if (result.changes === 0) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        // 5. Confirm successful deletion
        return res.status(200).json({
            message: "Task deleted successfully!"
        });
    } catch (error) {
        console.error("Error deleting task:", error);
        return res.status(500).json({
            message: "Server error while deleting task."
        });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

