from flask import Flask, render_template, request, redirect, jsonify
import sqlite3

app = Flask(__name__)

WELSH_DICT = {
    "hello": "Helo", "welcome": "Croeso", "thank you": "Diolch", "goodbye": "Hwyl fawr",
    "good morning": "Bore da", "castle": "castell", "mountain": "mynydd",
    "dragon": "draig", "sheep": "dafad", "love": "caru", "beautiful": "prydferth"
}

def get_db():
    conn = sqlite3.connect('wales.db')
    conn.row_factory = sqlite3.Row
    return conn

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/interactive')
def interactive():
    return render_template('interactive.html')

@app.route('/translate', methods=['POST'])
def translate():
    text = request.form['text'].lower().strip()
    translation = WELSH_DICT.get(text, f"Sorry, '{text}' not found. Try: hello, castle, dragon, mountain")
    return jsonify({'original': text, 'translation': translation})

@app.route('/gallery')
def gallery():
    return render_template('gallery.html')

@app.route('/quiz')
def quiz():
    return render_template('quiz.html')

@app.route('/submit-quiz', methods=['POST'])
def submit_quiz():
    data = request.get_json()
    conn = get_db()
    conn.execute('INSERT INTO quiz_scores (name, score, total_questions) VALUES (?, ?, ?)',
                 (data['name'], data['score'], data['total']))
    conn.commit()
    conn.close()
    return jsonify({'status': 'saved'})

@app.route('/guestbook', methods=['GET', 'POST'])
def guestbook():
    if request.method == 'POST':
        conn = get_db()
        conn.execute('INSERT INTO visitors (name, message) VALUES (?, ?)',
                     (request.form['name'], request.form['message']))
        conn.commit()
        conn.close()
        return redirect('/guestbook')
    
    conn = get_db()
    entries = conn.execute('SELECT * FROM visitors ORDER BY created_at DESC LIMIT 20').fetchall()
    conn.close()
    return render_template('guestbook.html', entries=entries)

@app.route('/admin')
def admin():
    conn = get_db()
    visitors = conn.execute('SELECT * FROM visitors ORDER BY created_at DESC LIMIT 20').fetchall()
    scores = conn.execute('SELECT * FROM quiz_scores ORDER BY created_at DESC LIMIT 20').fetchall()
    conn.close()
    return render_template('admin.html', visitors=visitors, scores=scores)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=8080)
