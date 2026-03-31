const Database = require("better-sqlite3");
require("dotenv").config();

const dbPath = process.env.DB_PATH || "./equispe.db";
const db = new Database(dbPath);

db.pragma("journal_mode = WAL");

db.exec(`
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
`);

const pool = {
  query(sql) {
    const trimmed = sql.trim().toUpperCase();
    if (trimmed.startsWith("SELECT")) {
      const rows = db.prepare(sql).all();
      return { rows };
    } else {
      db.prepare(sql).run();
      return { rows: [] };
    }
  },
};

module.exports = pool;
