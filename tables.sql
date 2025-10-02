CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username VARCHAR(35) UNIQUE,
  email VARCHAR(255) UNIQUE,
  password VARCHAR(80),
  loyalty TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS news (
  post_id INTEGER PRIMARY KEY AUTOINCREMENT,
  post_image VARCHAR(100) UNIQUE,
  title VARCHAR(100) UNIQUE,
  post_content VARCHAR(550),
  post_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS diary (
  diary_id INTEGER PRIMARY KEY AUTOINCREMENT,       -- PK de la tabla diary
  user_id INTEGER NOT NULL,                         -- FK hacia users.id
  diary_post_title VARCHAR(100),
  content VARCHAR(550),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (user_id) REFERENCES users(id)        -- Relación con users
    ON DELETE CASCADE                               -- si borras un user, borras sus diarios
    ON UPDATE CASCADE
);
