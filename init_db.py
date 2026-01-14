import sqlite3
conn = sqlite3.connect('wales.db')
db = conn.cursor()
db.execute('CREATE TABLE IF NOT EXISTS visitors (id INTEGER PRIMARY KEY, name TEXT, message TEXT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)')
db.execute('CREATE TABLE IF NOT EXISTS quiz_scores (id INTEGER PRIMARY KEY, name TEXT, score INTEGER, total_questions INTEGER, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)')
conn.commit()
conn.close()
print("✅ Database created!")
