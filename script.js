// script.js
class MentalMathQuiz {
    constructor() {
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.timePerQuestion = 30;
        this.timer = null;
        this.timeRemaining = 0;
        this.userAnswers = [];
        this.questionStartTime = 0;
        
        this.initializeEventListeners();
        this.showScreen('setup-screen');
    }

    initializeEventListeners() {
        document.getElementById('generate-quiz').addEventListener('click', () => this.generateQuiz());
        document.getElementById('submit-answer').addEventListener('click', () => this.submitAnswer());
        document.getElementById('skip-question').addEventListener('click', () => this.skipQuestion());
        document.getElementById('new-quiz').addEventListener('click', () => this.startNewQuiz());
        document.getElementById('review-answers').addEventListener('click', () => this.showReview());
        document.getElementById('back-to-results').addEventListener('click', () => this.showScreen('results-screen'));
        
        document.getElementById('answer-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.submitAnswer();
            }
        });
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

   generateQuiz() {
    const selectedTypes = this.getSelectedProblemTypes();
    const difficulty = document.getElementById('difficulty').value;
    const length = parseInt(document.getElementById('quiz-length').value);
    this.timePerQuestion = parseInt(document.getElementById('time-per-question').value);

    if (selectedTypes.length === 0) {
        alert('Please select at least one problem type!');
        return;
    }

    if (length < 1 || length > 20) {
        alert('Quiz length must be between 1 and 20 questions!');
        return;
    }

    this.questions = [];
    this.userAnswers = [];
    this.currentQuestionIndex = 0;
    this.score = 0;

    const generatedQuestions = new Set();

    let attempts = 0;
    while (this.questions.length < length && attempts < length * 10) {
        const randomType = selectedTypes[Math.floor(Math.random() * selectedTypes.length)];
        const questionObj = this.generateQuestion(randomType, difficulty);
        // Use question string as unique identifier
        if (!generatedQuestions.has(questionObj.question)) {
            this.questions.push(questionObj);
            generatedQuestions.add(questionObj.question);
        }
        attempts++;
    }

    if (this.questions.length < length) {
        alert('Could not generate enough unique questions. Try changing settings.');
        return;
    }

    this.startQuiz();
}
    getSelectedProblemTypes() {
        const types = [];
        const checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
        checkboxes.forEach(checkbox => {
            types.push(checkbox.value);
        });
        return types;
    }

    generateQuestion(type, difficulty) {
        switch (type) {
            case 'addition':
                return this.generateAdditionSubtraction(difficulty);
            case 'multiplication':
                return this.generateMultiplicationDivision(difficulty);
            case 'power':
                return this.generatePower(difficulty);
            case 'factorial':
                return this.generateFactorial(difficulty);
            case 'derivative':
                return this.generateDerivative(difficulty);
            case 'integral':
                return this.generateIntegral(difficulty);
            default:
                return this.generateAdditionSubtraction(difficulty);
        }
    }

    generateAdditionSubtraction(difficulty) {
        let num1, num2, operation, answer, question;
        
        if (difficulty === 'easy') {
            num1 = Math.floor(Math.random() * 50) + 1;
            num2 = Math.floor(Math.random() * 50) + 1;
        } else if (difficulty === 'normal') {
            num1 = Math.floor(Math.random() * 200) + 1;
            num2 = Math.floor(Math.random() * 200) + 1;
        } else {
            num1 = Math.floor(Math.random() * 1000) + 1;
            num2 = Math.floor(Math.random() * 1000) + 1;
        }

        operation = Math.random() < 0.5 ? '+' : '-';
        
        if (operation === '+') {
            answer = num1 + num2;
            question = `${num1} + ${num2}`;
        } else {
            if (num1 < num2) [num1, num2] = [num2, num1]; // Ensure positive result
            answer = num1 - num2;
            question = `${num1} - ${num2}`;
        }

        return { question, answer, type: 'Addition/Subtraction' };
    }

    generateMultiplicationDivision(difficulty) {
        let num1, num2, operation, answer, question;
        
        if (difficulty === 'easy') {
            num1 = Math.floor(Math.random() * 12) + 1;
            num2 = Math.floor(Math.random() * 12) + 1;
        } else if (difficulty === 'normal') {
            num1 = Math.floor(Math.random() * 25) + 1;
            num2 = Math.floor(Math.random() * 25) + 1;
        } else {
            num1 = Math.floor(Math.random() * 50) + 1;
            num2 = Math.floor(Math.random() * 50) + 1;
        }

        operation = Math.random() < 0.7 ? '×' : '÷';
        
        if (operation === '×') {
            answer = num1 * num2;
            question = `${num1} × ${num2}`;
        } else {
            // For division, ensure clean division
            answer = num1;
            num1 = num1 * num2;
            question = `${num1} ÷ ${num2}`;
        }

        return { question, answer, type: 'Multiplication/Division' };
    }

    generatePower(difficulty) {
        let base, exponent, answer, question;
        
        if (difficulty === 'easy') {
            base = Math.floor(Math.random() * 10) + 2;
            exponent = Math.floor(Math.random() * 3) + 2;
        } else if (difficulty === 'normal') {
            base = Math.floor(Math.random() * 15) + 2;
            exponent = Math.floor(Math.random() * 4) + 2;
        } else {
            base = Math.floor(Math.random() * 20) + 2;
            exponent = Math.floor(Math.random() * 5) + 2;
        }

        answer = Math.pow(base, exponent);
        question = `${base}^${exponent}`;

        return { question, answer, type: 'Power' };
    }

    generateFactorial(difficulty) {
        let num, answer, question;
        
        if (difficulty === 'easy') {
            num = Math.floor(Math.random() * 5) + 3; // 3! to 7!
        } else if (difficulty === 'normal') {
            num = Math.floor(Math.random() * 4) + 6; // 6! to 9!
        } else {
            num = Math.floor(Math.random() * 3) + 8; // 8! to 10!
        }

        answer = this.factorial(num);
        question = `${num}!`;

        return { question, answer, type: 'Factorial' };
    }

  

    factorial(n) {
        if (n <= 1) return 1;
        return n * this.factorial(n - 1);
    }

    startQuiz() {
        this.showScreen('quiz-screen');
        this.displayQuestion();
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        document.getElementById('question').textContent = question.question;
        document.getElementById('answer-input').value = '';
        document.getElementById('answer-input').focus();
        
        this.updateProgress();
        this.startTimer();
        this.questionStartTime = Date.now();
    }

    updateProgress() {
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        document.getElementById('progress-fill').style.width = `${progress}%`;
        document.getElementById('question-counter').textContent = 
            `Question ${this.currentQuestionIndex + 1} of ${this.questions.length}`;
    }

    startTimer() {
        this.timeRemaining = this.timePerQuestion;
        this.updateTimerDisplay();
        
        this.timer = setInterval(() => {
            this.timeRemaining--;
            this.updateTimerDisplay();
            
            if (this.timeRemaining <= 0) {
                this.timeUp();
            }
        }, 1000);
    }

    updateTimerDisplay() {
        document.getElementById('timer').textContent = `${this.timeRemaining}s`;
    }

    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }

    timeUp() {
        this.stopTimer();
        this.skipQuestion();
    }

    submitAnswer() {
        this.stopTimer();
        
        const userAnswer = document.getElementById('answer-input').value.trim();
        const currentQuestion = this.questions[this.currentQuestionIndex];
        const timeSpent = (Date.now() - this.questionStartTime) / 1000;
        
        let isCorrect = false;
        
        if (currentQuestion.isText) {
            // For text answers (derivatives, integrals), check if strings match (case insensitive, remove spaces)
            const normalizedUser = userAnswer.toLowerCase().replace(/\s/g, '');
            const normalizedCorrect = currentQuestion.answer.toLowerCase().replace(/\s/g, '');
            isCorrect = normalizedUser === normalizedCorrect;
        } else {
            // For numeric answers
            const numericAnswer = parseFloat(userAnswer);
            isCorrect = !isNaN(numericAnswer) && numericAnswer === currentQuestion.answer;
        }
        
        if (isCorrect) {
            this.score++;
        }
        
        this.userAnswers.push({
            question: currentQuestion.question,
            userAnswer: userAnswer,
            correctAnswer: currentQuestion.answer,
            isCorrect: isCorrect,
            timeSpent: timeSpent,
            type: currentQuestion.type
        });
        
        this.nextQuestion();
    }

    skipQuestion() {
        this.stopTimer();
        
        const currentQuestion = this.questions[this.currentQuestionIndex];
        const timeSpent = (Date.now() - this.questionStartTime) / 1000;
        
        this.userAnswers.push({
            question: currentQuestion.question,
            userAnswer: '',
            correctAnswer: currentQuestion.answer,
            isCorrect: false,
            timeSpent: timeSpent,
            type: currentQuestion.type,
            skipped: true
        });
        
        this.nextQuestion();
    }

    nextQuestion() {
        this.currentQuestionIndex++;
        
        if (this.currentQuestionIndex < this.questions.length) {
            this.displayQuestion();
        } else {
            this.showResults();
        }
    }

    showResults() {
        this.showScreen('results-screen');
        
        const percentage = Math.round((this.score / this.questions.length) * 100);
        const totalTime = this.userAnswers.reduce((sum, answer) => sum + answer.timeSpent, 0);
        const avgTime = Math.round(totalTime / this.questions.length);
        
        document.getElementById('final-score').textContent = `${percentage}%`;
        document.getElementById('correct-count').textContent = this.score;
        document.getElementById('total-count').textContent = this.questions.length;
        document.getElementById('avg-time').textContent = `${avgTime}s`;
    }

    showReview() {
        this.showScreen('review-screen');
        
        const reviewList = document.getElementById('review-list');
        reviewList.innerHTML = '';
        
        this.userAnswers.forEach((answer, index) => {
            const reviewItem = document.createElement('div');
            reviewItem.className = `review-item ${answer.isCorrect ? 'correct' : 'incorrect'}`;
            
            const statusText = answer.skipped ? 'Skipped' : 
                             answer.isCorrect ? 'Correct' : 'Incorrect';
            const statusClass = answer.skipped ? 'review-incorrect' : 
                               answer.isCorrect ? 'review-correct' : 'review-incorrect';
            
            reviewItem.innerHTML = `
                <div class="review-question">Question ${index + 1}: ${answer.question}</div>
                <div class="review-answer">Your answer: ${answer.userAnswer || 'No answer'}</div>
                <div class="review-answer">Correct answer: ${answer.correctAnswer}</div>
                <div class="review-answer">Time spent: ${Math.round(answer.timeSpent)}s</div>
                <div class="review-answer">Type: ${answer.type}</div>
                <div class="review-answer ${statusClass}">Status: ${statusText}</div>
            `;
            
            reviewList.appendChild(reviewItem);
        });
    }

    startNewQuiz() {
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        this.stopTimer();
        this.showScreen('setup-screen');
    }

    // Enhanced random question generators with truly random coefficients
    generateAdditionSubtraction(difficulty) {
        let num1, num2, operation, answer, question;
        
        if (difficulty === 'easy') {
            num1 = Math.floor(Math.random() * 99) + 1;
            num2 = Math.floor(Math.random() * 99) + 1;
        } else if (difficulty === 'normal') {
            num1 = Math.floor(Math.random() * 999) + 1;
            num2 = Math.floor(Math.random() * 999) + 1;
        } else {
            num1 = Math.floor(Math.random() * 9999) + 1;
            num2 = Math.floor(Math.random() * 9999) + 1;
        }

        operation = Math.random() < 0.5 ? '+' : '-';
        
        if (operation === '+') {
            answer = num1 + num2;
            question = `${num1} + ${num2}`;
        } else {
            if (num1 < num2) [num1, num2] = [num2, num1];
            answer = num1 - num2;
            question = `${num1} - ${num2}`;
        }

        return { question, answer, type: 'Addition/Subtraction' };
    }

    generateMultiplicationDivision(difficulty) {
        let num1, num2, operation, answer, question;
        
        if (difficulty === 'easy') {
            num1 = Math.floor(Math.random() * 15) + 1;
            num2 = Math.floor(Math.random() * 15) + 1;
        } else if (difficulty === 'normal') {
            num1 = Math.floor(Math.random() * 50) + 1;
            num2 = Math.floor(Math.random() * 50) + 1;
        } else {
            num1 = Math.floor(Math.random() * 99) + 1;
            num2 = Math.floor(Math.random() * 99) + 1;
        }

        operation = Math.random() < 0.6 ? '×' : '÷';
        
        if (operation === '×') {
            answer = num1 * num2;
            question = `${num1} × ${num2}`;
        } else {
            answer = num1;
            num1 = num1 * num2;
            question = `${num1} ÷ ${num2}`;
        }

        return { question, answer, type: 'Multiplication/Division' };
    }

    generatePower(difficulty) {
        let base, exponent, answer, question;
        
        if (difficulty === 'easy') {
            base = Math.floor(Math.random() * 10) + 2;
            exponent = Math.floor(Math.random() * 4) + 2;
        } else if (difficulty === 'normal') {
            base = Math.floor(Math.random() * 15) + 2;
            exponent = Math.floor(Math.random() * 5) + 2;
        } else {
            base = Math.floor(Math.random() * 25) + 2;
            exponent = Math.floor(Math.random() * 6) + 2;
        }

        answer = Math.pow(base, exponent);
        question = `${base}^${exponent}`;

        return { question, answer, type: 'Power' };
    }

    generateFactorial(difficulty) {
        let num, answer, question;
        
        if (difficulty === 'easy') {
            num = Math.floor(Math.random() * 4) + 3; // 3! to 6!
        } else if (difficulty === 'normal') {
            num = Math.floor(Math.random() * 4) + 5; // 5! to 8!
        } else {
            num = Math.floor(Math.random() * 4) + 7; // 7! to 10!
        }

        answer = this.factorial(num);
        question = `${num}!`;

        return { question, answer, type: 'Factorial' };
    }

    generateDerivative(difficulty) {
        // Randomly choose function type
        const types = ['polynomial', 'trig', 'exp', 'log'];
        const chosenType = types[Math.floor(Math.random() * types.length)];
        let question, answer, isText = true;

        switch (chosenType) {
            case 'polynomial': {
                // ax^n
                const a = Math.floor(Math.random() * 9) + 2;
                const n = difficulty === 'easy' ? 2 : difficulty === 'normal' ? Math.floor(Math.random() * 3) + 2 : Math.floor(Math.random() * 4) + 2;
                question = `d/dx (${a}x^${n})`;
                answer = `${a * n}x^${n - 1}`;
                break;
            }
            case 'trig': {
                // a*sin(bx) or a*cos(bx)
                const a = Math.floor(Math.random() * 5) + 1;
                const b = Math.floor(Math.random() * 4) + 1;
                const func = Math.random() < 0.5 ? 'sin' : 'cos';
                question = `d/dx (${a}${func}(${b}x))`;
                if (func === 'sin') {
                    answer = `${a * b}cos(${b}x)`;
                } else {
                    answer = `-${a * b}sin(${b}x)`;
                }
                break;
            }
            case 'exp': {
                // a*e^(bx)
                const a = Math.floor(Math.random() * 5) + 1;
                const b = Math.floor(Math.random() * 4) + 1;
                question = `d/dx (${a}e^(${b}x))`;
                answer = `${a * b}e^(${b}x)`;
                break;
            }
            case 'log': {
                // a*ln(x)
                const a = Math.floor(Math.random() * 5) + 1;
                question = `d/dx (${a}ln(x))`;
                answer = `${a}/x`;
                break;
            }
        }
        return { question, answer, type: 'Derivative', isText };
    }

    generateIntegral(difficulty) {
        // Randomly choose function type
        const types = ['polynomial', 'trig', 'exp', 'log'];
        const chosenType = types[Math.floor(Math.random() * types.length)];
        let question, answer, isText = true;

        switch (chosenType) {
            case 'polynomial': {
                // ax^n
                const a = Math.floor(Math.random() * 9) + 2;
                const n = difficulty === 'easy' ? 1 : difficulty === 'normal' ? Math.floor(Math.random() * 3) + 1 : Math.floor(Math.random() * 4) + 1;
                question = `∫ ${a}x^${n} dx`;
                answer = `${a / (n + 1)}x^${n + 1} + C`;
                break;
            }
            case 'trig': {
                // a*sin(bx) or a*cos(bx)
                const a = Math.floor(Math.random() * 5) + 1;
                const b = Math.floor(Math.random() * 4) + 1;
                const func = Math.random() < 0.5 ? 'sin' : 'cos';
                question = `∫ ${a}${func}(${b}x) dx`;
                if (func === 'sin') {
                    answer = `-${a / b}cos(${b}x) + C`;
                } else {
                    answer = `${a / b}sin(${b}x) + C`;
                }
                break;
            }
            case 'exp': {
                // a*e^(bx)
                const a = Math.floor(Math.random() * 5) + 1;
                const b = Math.floor(Math.random() * 4) + 1;
                question = `∫ ${a}e^(${b}x) dx`;
                answer = `${a / b}e^(${b}x) + C`;
                break;
            }
            case 'log': {
                // a/x
                const a = Math.floor(Math.random() * 5) + 1;
                question = `∫ ${a}/x dx`;
                answer = `${a}ln|x| + C`;
                break;
            }
        }
        return { question, answer, type: 'Integral', isText };
    }
}

// Initialize the quiz when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new MentalMathQuiz();
});