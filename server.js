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

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

