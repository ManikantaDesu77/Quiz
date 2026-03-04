const quizData = [
    // HTML Questions
    { question: "What does HTML stand for?", options: ["Hyper Text Preprocessor", "Hyper Text Markup Language", "Hyper Tool Multi Language", "Hyperlink and Text Markup Language"], answer: 1 },
    { question: "Which HTML tag is used to define an internal style sheet?", options: ["<script>", "<style>", "<css>", "<link>"], answer: 1 },
    { question: "Which HTML attribute specifies an alternate text for an image, if the image cannot be displayed?", options: ["title", "src", "alt", "longdesc"], answer: 3 },
    { question: "What is the correct HTML element for inserting a line break?", options: ["<break>", "<lb>", "<br>", "<brk>"], answer: 2 },
    { question: "Which HTML element is used to specify a footer for a document or section?", options: ["<bottom>", "<footer>", "<section>", "<aside>"], answer: 2 },
    // CSS Questions
    { question: "What does CSS stand for?", options: ["Creative Style Sheets", "Computer Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"], answer: 2 },
    { question: "Which HTML attribute is used to define inline styles?", options: ["class", "style", "font", "styles"], answer: 1 },
    { question: "Which property is used to change the background color?", options: ["bgcolor", "color", "background-color", "bg-color"], answer: 3 },
    { question: "Which CSS property controls the text size?", options: ["text-style", "font-size", "text-size", "font-style"], answer: 2 },
    { question: "How do you select an element with id 'demo'?", options: ["#demo", ".demo", "demo", "*demo"], answer: 1 },
    // JS Questions
    { question: "Inside which HTML element do we put the JavaScript?", options: ["<js>", "<scripting>", "<script>", "<javascript>"], answer: 2 },
    { question: "How do you write 'Hello World' in an alert box?", options: ["msg('Hello World');", "alertBox('Hello World');", "msgBox('Hello World');", "alert('Hello World');"], answer: 3 },
    { question: "How do you create a function in JavaScript?", options: ["function myFunction()", "function:myFunction()", "function = myFunction()", "create myFunction()"], answer: 0 },
    { question: "How to write an IF statement in JavaScript?", options: ["if i = 5", "if i == 5 then", "if (i == 5)", "if i = 5 then"], answer: 2 },
    { question: "How does a FOR loop start?", options: ["for (i = 0; i <= 5)", "for (i <= 5; i++)", "for i = 1 to 5", "for (i = 0; i <= 5; i++)"], answer: 3 }
];

let currentQuestionIndex = 0;
let score = 0;
let timeRemaining = 300; 
let timerInterval;

// DOM Elements
const regScreen = document.getElementById('registration-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const errorMsg = document.getElementById('error-msg');
const nextBtn = document.getElementById('next-btn');
const optionsContainer = document.getElementById('options-container');

startBtn.addEventListener('click', () => {
    const name = document.getElementById('userName').value.trim();
    const regNum = document.getElementById('regNum').value.trim();

    if (name === "" || regNum === "") {
        errorMsg.classList.remove('hidden');
        return;
    }

    document.getElementById('display-name').textContent = name;
    document.getElementById('display-reg').textContent = regNum;
    document.getElementById('result-name').textContent = name;
    document.getElementById('result-reg').textContent = regNum;

    regScreen.classList.remove('active');
    quizScreen.classList.add('active');
    startTimer();
    loadQuestion();
});

function startTimer() {
    const timeDisplay = document.getElementById('time-left');
    timerInterval = setInterval(() => {
        timeRemaining--;
        let minutes = Math.floor(timeRemaining / 60);
        let seconds = timeRemaining % 60;
        timeDisplay.textContent = `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            endQuiz();
        }
    }, 1000);
}

function loadQuestion() {
    nextBtn.classList.add('hidden');
    optionsContainer.innerHTML = '';
    
    const currentQuizData = quizData[currentQuestionIndex];
    document.getElementById('question-text').textContent = currentQuizData.question;
    document.getElementById('current-q-num').textContent = currentQuestionIndex + 1;
    
    const progressPercent = ((currentQuestionIndex) / quizData.length) * 100;
    document.getElementById('progress').style.width = `${progressPercent}%`;

    currentQuizData.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectOption(index, button));
        optionsContainer.appendChild(button);
    });
}

let selectedOptionIndex = null;
function selectOption(index, buttonElement) {
    selectedOptionIndex = index;
    
    const allOptions = optionsContainer.querySelectorAll('.option-btn');
    allOptions.forEach(btn => btn.classList.remove('selected'));
    
    buttonElement.classList.add('selected');
    nextBtn.classList.remove('hidden');
}

nextBtn.addEventListener('click', () => {

    if (selectedOptionIndex === quizData[currentQuestionIndex].answer) {
        score++;
    }

    currentQuestionIndex++;
    selectedOptionIndex = null;

    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        endQuiz();
    }
});

function endQuiz() {
    clearInterval(timerInterval);
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    document.getElementById('final-score').textContent = score;
}