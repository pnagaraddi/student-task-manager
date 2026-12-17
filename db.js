const Database = require("better-sqlite3");
const path = require("path");

// Create or open the SQLite database file in the project root
const dbPath = path.join(__dirname, "student_tasks.db");
const db = new Database(dbPath);

console.log("Database connected successfully!");

// Enable foreign key enforcement in SQLite
db.pragma("foreign_keys = ON");

// Create Users and Tasks tables if they do not already exist
db.exec(`
    CREATE TABLE IF NOT EXISTS Users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS Tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        description TEXT,
        status TEXT NOT NULL DEFAULT 'Pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES Users(id)
    );
`);

console.log("Users and Tasks tables are ready!");

// Export the database connection for other files to use
module.exports = db;

