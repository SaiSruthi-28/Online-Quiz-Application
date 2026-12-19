

let studentName = "";

let questions = [
    {
        question: "1. What is HTML?",
        options: ["Programming Language", "Markup Language", "Database", "Operating System"],
        answer: "Markup Language"
    },
    {
        question: "2. What does CSS stand for?",
        options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System", "Color Style Sheets"],
        answer: "Cascading Style Sheets"
    },
    {
        question: "3. Which language is used for website interactivity?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: "JavaScript"
    },
    {
        question: "4. Which company developed Java?",
        options: ["Microsoft", "Google", "Sun Microsystems", "Apple"],
        answer: "Sun Microsystems"
    },
    {
        question: "5. Which tag creates a paragraph in HTML?",
        options: ["<h1>", "<p>", "<br>", "<div>"],
        answer: "<p>"
    },
    {
        question: "6. Which symbol is used for comments in JavaScript?",
        options: ["//", "##", "<!-- -->", "**"],
        answer: "//"
    },
    {
        question: "7. Which property changes text color in CSS?",
        options: ["background", "font-size", "color", "margin"],
        answer: "color"
    },
    {
        question: "8. Which keyword declares a variable in JavaScript?",
        options: ["int", "var", "string", "define"],
        answer: "var"
    },
    {
        question: "9. Which HTML tag creates a link?",
        options: ["<img>", "<a>", "<p>", "<table>"],
        answer: "<a>"
    },
    {
        question: "10. Which method displays a message in the browser console?",
        options: ["console.log()", "print()", "display()", "show()"],
        answer: "console.log()"
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";

// TIMER VARIABLES
let timeLeft = 600;
let timerInterval = null;

// START QUIZ
function startQuiz() {

    studentName = document.getElementById("studentName").value.trim();

    if (studentName === "") {
        alert("Please enter your name!");
        return;
    }

    currentQuestion = 0;
    score = 0;
    selectedAnswer = "";

    document.getElementById("name-section").style.display = "none";
    document.getElementById("quiz-container").style.display = "block";
    document.getElementById("quiz").style.display = "block";
    document.getElementById("result").innerHTML = "";

    showQuestion();

    // START TIMER
    startTimer();
}

// START TIMER
function startTimer() {

    clearInterval(timerInterval);

    timeLeft = 600;

    updateTimer();

    timerInterval = setInterval(function() {

        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            alert("Time is up! Your quiz will be submitted.");

            showResult();
        }

    }, 1000);
}

// UPDATE TIMER DISPLAY
function updateTimer() {

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    document.getElementById("timer").innerText =
        "Time Left: " + minutes + ":" + String(seconds).padStart(2, "0");
}

// DISPLAY QUESTION AND OPTIONS
function showQuestion() {

    let q = questions[currentQuestion];

    document.getElementById("question").innerText = q.question;

    document.getElementById("studentDisplay").innerText = studentName;

    document.getElementById("questionNumber").innerText =
        "Question " + (currentQuestion + 1) + " of " + questions.length;

    let optionsDiv = document.getElementById("options");

    optionsDiv.innerHTML = "";

    q.options.forEach(function(option) {

        let button = document.createElement("button");

        button.type = "button";
        button.innerText = option;

        button.style.backgroundColor = "#5945c5";
        button.style.color = "white";
        button.style.margin = "5px";
        button.style.padding = "10px";
        button.style.cursor = "pointer";

        button.addEventListener("click", function() {
            selectAnswer(button, option);
        });

        optionsDiv.appendChild(button);

    });
}

// SELECT ANSWER
function selectAnswer(button, option) {

    selectedAnswer = option;

    let buttons = document.querySelectorAll("#options button");

    buttons.forEach(function(btn) {
        btn.style.backgroundColor = "#5945c5";
        btn.style.color = "white";
    });

    button.style.backgroundColor = "green";
    button.style.color = "white";
}

// NEXT QUESTION
function nextQuestion() {

    if (selectedAnswer === "") {
        alert("Please select an answer!");
        return;
    }

    if (selectedAnswer === questions[currentQuestion].answer) {
        score++;
    }

    selectedAnswer = "";

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        showResult();

    }
}

// SHOW FINAL RESULT
function showResult() {

    clearInterval(timerInterval);

    document.getElementById("quiz").style.display = "none";

    let percentage = (score / questions.length) * 100;

    document.getElementById("result").innerHTML = `
        <h2>Quiz Completed!</h2>
        <h3>Student Name: ${studentName}</h3>
        <h3>Your Score: ${score} / ${questions.length}</h3>
        <h3>Percentage: ${percentage}%</h3>
        <button type="button" onclick="restartQuiz()">Restart Quiz</button>
    `;
}

// RESTART QUIZ
function restartQuiz() {

    clearInterval(timerInterval);

    currentQuestion = 0;
    score = 0;
    selectedAnswer = "";
    timeLeft = 600;

    document.getElementById("timer").innerText = "Time Left: 10:00";

    document.getElementById("result").innerHTML = "";

    document.getElementById("name-section").style.display = "block";

    document.getElementById("quiz-container").style.display = "none";

    document.getElementById("studentName").value = "";
}
