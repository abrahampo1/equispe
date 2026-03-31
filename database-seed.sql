-- SQLite schema (auto-created by database.js, this file is kept for reference)

CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userid TEXT NOT NULL,
    xp INTEGER DEFAULT 0,
    last_message INTEGER,
    guild INTEGER
);

CREATE TABLE IF NOT EXISTS roles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    roleid INTEGER NOT NULL UNIQUE,
    xp INTEGER,
    guild INTEGER
);
