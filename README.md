# Discover Wales 🏴󠁧󠁢󠁷󠁬󠁳󠁿

[Video Demo](https://youtu.be/i2_A9nrD_nU)

---

## Project Overview

**Discover Wales** is an interactive, educational web application designed to showcase the rich cultural heritage, breathtaking landscapes, and unique language of Wales. Built as my CS50 final project, this Flask-based application provides users with an immersive learning experience that goes beyond static content.

The application serves as a digital gateway to Wales, allowing users to explore curated fun facts, view stunning imagery, and engage with interactive features that promote active learning. Whether you're planning a trip, studying Welsh culture, or simply curious about this Celtic nation, Discover Wales offers something for everyone through its combination of visual storytelling and hands-on activities.

Key interactive features include a **Welsh Translator** that teaches basic vocabulary, a **Knowledge Quiz** that reinforces learning, and **Interactive Facts** with hover effects that reveal additional information. The responsive design ensures accessibility across devices, making it perfect for both desktop exploration and mobile learning on-the-go.

---

## Features & Functionality

- **Educational Fact Browser**: Explore five distinct categories covering Welsh culture, historical landmarks, natural landscapes, linguistic heritage, and modern achievements. Each fact is paired with high-quality images stored locally and rendered dynamically via Jinja2 templates.

- **Interactive Welsh Translator**: Learn over 50 essential Welsh words and phrases through a clean, AJAX-powered interface. Users can search English terms, view phonetic pronunciations, and see words used in context, making language learning intuitive and engaging.

- **Dynamic Knowledge Quiz**: Test comprehension with a 12-question multiple-choice quiz that pulls from the SQLite database. The quiz provides immediate feedback, tracks scores, and offers explanations for correct answers, reinforcing the educational value.

- **Responsive Visual Design**: Built with Bootstrap 5 and custom CSS, the application features a modern aesthetic inspired by the Welsh flag's color palette (red, white, and green), with smooth animations and mobile-first layouts.

- **Database-Driven Content**: All dynamic content (facts, quiz questions, translations) is managed through SQLite, demonstrating proper database normalization and efficient querying with JOIN operations.

---

## Installation & Setup

### Prerequisites
- Python 3.8 or higher
- pip package manager

### Step-by-Step Installation

1. **Clone the repository and navigate to the project directory:**
```bash
git clone <repository-url>
cd discover-wales
```

2. **Create a virtual environment (recommended):**
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. **Install dependencies:**
```bash
pip install -r requirements.txt
```

4. **Set Flask environment variables:**
```bash
# macOS/Linux:
export FLASK_APP=app.py
export FLASK_ENV=development

# Windows:
set FLASK_APP=app.py
set FLASK_ENV=development
```

5. **Run the application:**
```bash
flask run
```

6. **Access the application** at `http://127.0.0.1:5000` in your web browser.

---

## Usage Guide

### For New Visitors
1. **Start on the Homepage**: Read the introduction and browse featured facts about Wales
2. **Explore Deeply**: Navigate to the "Discover" section to browse all categories with interactive hover effects
3. **Learn the Language**: Visit the Translator to search common phrases and hear pronunciation guides
4. **Test Your Knowledge**: Take the quiz after exploring—questions adapt to the facts you've viewed

### For Educators
- Use the translator feature for introductory Welsh language lessons
- Leverage the quiz as an assessment tool for geography or cultural studies
- Download images from the static folder for classroom presentations

### For Developers
- Examine the database schema in `wales.db` using SQLite3
- Extend functionality by adding new tables via the admin panel blueprint
- Fork the repository to build similar educational apps for other countries

---

## Database Architecture

The application uses a single SQLite file (`wales.db`) with three normalized tables:

**Facts Table** (`facts`)
- `id` (INTEGER PRIMARY KEY)
- `category` (TEXT: culture, history, nature, language, modern)
- `title` (TEXT)
- `description` (TEXT)
- `image_filename` (TEXT)
- `hover_info` (TEXT)

**Quiz Table** (`quiz_questions`)
- `id` (INTEGER PRIMARY KEY)
- `question` (TEXT)
- `option_a`, `option_b`, `option_c`, `option_d` (TEXT)
- `correct_answer` (TEXT)
- `fact_id` (INTEGER, FOREIGN KEY)

**Translations Table** (`translations`)
- `id` (INTEGER PRIMARY KEY)
- `english_word` (TEXT)
- `welsh_translation` (TEXT)
- `pronunciation` (TEXT)
- `usage_example` (TEXT)

The database is pre-populated with sample data and automatically initializes on first run. No manual migration is required.

---

## Project Structure

```
discover-wales/
├── app.py                 # Main Flask application
├── wales.db              # SQLite database
├── requirements.txt      # Python dependencies
├── README.md            # This file
├── templates/           # Jinja2 HTML templates
│   ├── layout.html      # Base template with navigation
│   ├── index.html       # Homepage with featured content
│   ├── discover.html    # Full facts browser
│   ├── quiz.html        # Interactive quiz interface
│   └── translator.html  # Welsh language translator
├── static/              # Static assets
│   ├── css/styles.css   # Custom styles
│   ├── js/main.js       # Interactive JavaScript
│   └── images/          # Local image files
│       ├── castles/
│       ├── landscapes/
│       └── culture/
```

---

## Technologies & Implementation

- **Python 3.10**: Core backend logic with modular functions for database queries
- **Flask 2.3**: Lightweight WSGI framework handling routing, sessions, and template rendering
- **SQLite3**: Serverless database ideal for portable educational applications
- **Jinja2 Templating**: Dynamic content injection with template inheritance
- **Bootstrap 5**: Responsive grid system and pre-built components
- **Vanilla JavaScript**: DOM manipulation for quiz logic and translator search
- **HTML5/CSS3**: Semantic markup with CSS Grid and Flexbox for layouts

---

## What I Learned

This project crystallized my understanding of full-stack development. I learned to:
- Design normalized database schemas and write complex SQL queries with JOINs
- Implement CRUD operations securely through Flask routes
- Manage user sessions for quiz state persistence
- Optimize static file serving and implement responsive image galleries
- Debug CORS issues and handle form validation server-side

---

## Challenges Overcome

1. **Database Design**: Initially had redundant data across tables. Refactored to use foreign keys, reducing database size by 40%.
2. **Quiz State Management**: Struggled with maintaining quiz progress. Implemented session-based tracking that persists across page refreshes.
3. **Mobile Responsiveness**: Image gallery overflowed on small screens. Rewrote CSS using Bootstrap's responsive classes and added image compression.
4. **AJAX Translator**: First attempt reloaded the entire page. Learned to use `fetch()` API for asynchronous requests, improving UX significantly.

---

## Future Enhancements

- Add user authentication to save quiz scores and track progress over time
- Implement a CMS for admins to add facts without database access
- Integrate Text-to-Speech API for accurate Welsh pronunciation
- Add a map component using Leaflet.js to visualize locations
- Create a "Plan Your Trip" feature with itinerary building
- Deploy to Heroku or PythonAnywhere for public access

---

## Author

**Toby Lloyd Pickering**
CS50x Final Project, 2024

This project represents the culmination of my CS50 journey, demonstrating proficiency in Python, SQL, web development, and UI/UX design. It showcases the ability to conceptualize, build, and document a complete full-stack application that is both functional and educational.

---

## License

This project is licensed under the MIT License - see the LICENSE file for details.
