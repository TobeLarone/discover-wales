document.addEventListener('DOMContentLoaded', function() {

    // ===== Smooth Scrolling for Navigation Links =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ===== Welsh Translator =====
    const translateForm = document.getElementById('translateForm');
    const translationResult = document.getElementById('translationResult');
    const translatedText = document.getElementById('translatedText');

    if (translateForm) {
        translateForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const text = document.getElementById('translateInput').value.trim();

            if (!text) {
                alert('Please enter a word to translate!');
                return;
            }

            // Send translation request to backend
            fetch('/translate', {
                    method: 'POST',
                    body: new URLSearchParams({
                        text: text
                    })
                })
                .then(response => response.json())
                .then(data => {
                    translatedText.innerHTML = `
                    <strong>"${data.original}"</strong> in Welsh:
                    <span style="color: var(--accent); font-size: 1.5rem; display: block; margin-top: 10px;">
                        ${data.translation}
                    </span>
                `;

                    translationResult.style.display = 'block';
                    translationResult.style.animation = 'fadeIn 0.5s ease';

                    // Scroll to result
                    translationResult.scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest'
                    });
                })
                .catch(error => {
                    translatedText.textContent = `Error: Could not translate "${text}"`;
                    translationResult.style.display = 'block';
                });
        });

        // Word tags - clickable suggestions
        document.querySelectorAll('.word-tag').forEach(tag => {
            tag.addEventListener('click', function() {
                const word = this.dataset.word;
                document.getElementById('translateInput').value = word;
                translateForm.dispatchEvent(new Event('submit'));
            });
        });
    }

    // ===== Quiz Functionality =====
    if (document.getElementById('quiz-container')) {
        initQuiz();
    }

    function initQuiz() {
        const quizData = [{
                question: "How many castles are in Wales?",
                answers: [400, 600, 1000, 200],
                correct: 600
            },
            {
                question: "What is the Welsh word for 'Wales'?",
                answers: ["Alba", "Cymru", "Eire", "Kernow"],
                correct: "Cymru"
            },
            {
                question: "Which mythical creature is on the Welsh flag?",
                answers: ["Lion", "Unicorn", "Dragon", "Eagle"],
                correct: "Dragon"
            },
            {
                question: "What is the highest mountain in Wales?",
                answers: ["Ben Nevis", "Scafell Pike", "Snowdon", "Pen y Fan"],
                correct: "Snowdon"
            },
            {
                question: "Which country borders Wales to the east?",
                answers: ["Scotland", "Ireland", "England", "France"],
                correct: "England"
            },
            {
                question: "What percentage of Welsh people speak Welsh?",
                answers: ["15%", "29%", "45%", "60%"],
                correct: "29%"
            }
        ];

        let currentQuestion = 0;
        let score = 0;

        function loadQuestion() {
            if (currentQuestion >= quizData.length) {
                showFinalScore();
                return;
            }

            const q = quizData[currentQuestion];
            document.getElementById('question-number').textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
            document.getElementById('question').textContent = q.question;

            const answersDiv = document.getElementById('answers');
            answersDiv.innerHTML = '';

            q.answers.forEach(answer => {
                const button = document.createElement('button');
                button.className = 'answer-btn';
                button.textContent = answer;
                button.onclick = () => checkAnswer(answer);
                answersDiv.appendChild(button);
            });

            // Update progress bar
            const progress = ((currentQuestion + 1) / quizData.length) * 100;
            document.getElementById('progress-bar').style.width = progress + '%';

            // Hide feedback from previous question
            document.getElementById('feedback').style.display = 'none';
        }

        function checkAnswer(answer) {
            const q = quizData[currentQuestion];
            const feedback = document.getElementById('feedback');

            if (answer === q.correct) {
                score++;
                feedback.className = 'quiz-feedback correct';
                feedback.textContent = '✅ Correct! Well done!';
            } else {
                feedback.className = 'quiz-feedback wrong';
                feedback.textContent = `❌ Wrong! The correct answer is ${q.correct}`;
            }

            feedback.style.display = 'block';
            currentQuestion++;

            // Disable all answer buttons
            document.querySelectorAll('.answer-btn').forEach(btn => {
                btn.disabled = true;
                btn.style.opacity = '0.6';
                btn.style.cursor = 'not-allowed';
            });

            // Next question after 2 seconds
            setTimeout(() => {
                feedback.style.display = 'none';
                loadQuestion();
            }, 2000);
        }

        function showFinalScore() {
            document.getElementById('question-box').style.display = 'none';
            document.getElementById('score-box').style.display = 'block';
            document.getElementById('final-score').textContent = `${score}/${quizData.length}`;
        }

        // Make saveScore available globally for the button
        window.saveScore = function() {
            const name = document.getElementById('playerName').value.trim();
            if (!name) {
                alert('Please enter your name to save your score!');
                return;
            }

            fetch('/submit-quiz', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        name: name,
                        score: score,
                        total: quizData.length
                    })
                })
                .then(response => response.json())
                .then(data => {
                    if (data.status === 'saved') {
                        alert('Score saved! Thanks for playing!');
                        document.getElementById('playerName').value = '';
                    }
                })
                .catch(error => {
                    alert('Error saving score. Please try again.');
                });
        };

        // Start the quiz
        loadQuestion();
    }

    // ===== Form Validation (Guestbook & Contact) =====
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;

            requiredFields.forEach(field => {
                if (field.value.trim() === '') {
                    isValid = false;
                    field.style.borderColor = 'red';
                } else {
                    field.style.borderColor = '#ddd';
                }
            });

            if (!isValid) {
                e.preventDefault();
                alert('Please fill in all required fields!');
            }
        });
    });

    // ===== Scroll Indicator (Homepage) =====
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const nextSection = document.querySelector('.quick-facts');
            if (nextSection) {
                nextSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // ===== Add fade-in animation for elements when they come into view =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.fact-card, .about-section, .gallery-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
