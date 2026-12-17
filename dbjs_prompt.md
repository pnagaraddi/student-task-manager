Act as an experienced Node.js developer.

We are building a beginner-friendly Student Task Manager using Node.js and SQLite.

First, read our README.md to understand the project requirements and database design.

Task

Create the code for `db.js` in the project root.

Requirements

1. Use CommonJS (`require`) syntax.
2. Use the installed `better-sqlite3` package.
3. Create or open a SQLite database named `student_tasks.db` in the project root.
4. Use `path.join(__dirname, ...)` so the database path does not depend on where the terminal command is executed.
5. Create these two tables using `CREATE TABLE IF NOT EXISTS`.

Users table:
- id: INTEGER PRIMARY KEY AUTOINCREMENT
- name: TEXT NOT NULL
- email: TEXT NOT NULL UNIQUE
- password_hash: TEXT NOT NULL

Tasks table:
- id: INTEGER PRIMARY KEY AUTOINCREMENT
- user_id: INTEGER NOT NULL, foreign key referencing Users(id)
- title: TEXT NOT NULL
- description: TEXT
- status: TEXT NOT NULL DEFAULT 'Pending'
- created_at: DATETIME DEFAULT CURRENT_TIMESTAMP

6. Enable foreign key enforcement using SQLite PRAGMA.
7. Export the database connection using `module.exports`.
8. Add simple console messages confirming that the database connection and table setup were successful.

Important instructions

- Modify only `db.js`.
- Do not modify any other project files.
- Do not create APIs, login or registration functionality.
- Do not add extra tables, columns or packages.
- Keep the code simple and beginner-friendly.
- Use the same basic JavaScript concepts we have learned in class.
- Do not use unnecessary advanced patterns or complicated abstractions.

After generating the file, explain the code section by section, including the database connection, SQL table creation, primary key, foreign key, PRAGMA and module.exports.

Stop after completing `db.js`. Do not start the next file.