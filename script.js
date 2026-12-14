
/* =========================
   ORIGINAL CYBER SAFETY QUIZ
========================= */

const questions = [
    {
        question: "What should you do if you receive a suspicious link?",
        answers: [
            "Click it immediately",
            "Share it with friends",
            "Avoid clicking and verify the sender",
            "Enter your password"
        ],
        correct: 2
    },
    {
        question: "Which is a good password practice?",
        answers: [
            "Use your name",
            "Use the same password everywhere",
            "Use a long, unique password",
            "Share your password"
        ],
        correct: 2
    },
    {
        question: "What is phishing?",
        answers: [
            "A computer game",
            "A trick to steal personal information",
            "A type of computer",
            "A social media platform"
        ],
        correct: 1
    },
    {
        question: "What should you do if someone cyberbullies you?",
        answers: [
            "Respond with insults",
            "Ignore all safety steps",
            "Save evidence, block and report",
            "Share your password"
        ],
        correct: 2
    },
    {
        question: "What is the best way to protect online privacy?",
        answers: [
            "Share personal details publicly",
            "Accept every friend request",
            "Use privacy settings carefully",
            "Share OTPs"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let totalScore = 0;
let quizAnswered = false;

const questionNumber = document.getElementById("questionNumber");
const score = document.getElementById("score");
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");

function loadQuestion() {
    quizAnswered = false;

    const current = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    score.textContent = `Score: ${totalScore}`;

    questionElement.textContent = current.question;

    answersElement.innerHTML = "";
    feedback.textContent = "";

    progressBar.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    nextBtn.disabled = true;
    nextBtn.textContent = "Next";

    current.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer-btn";

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answersElement.appendChild(button);
    });
}

function checkAnswer(selectedIndex, selectedButton) {
    if (quizAnswered) return;

    quizAnswered = true;

    const correctIndex = questions[currentQuestion].correct;
    const buttons = answersElement.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === correctIndex) {
            button.classList.add("correct");
        }
    });

    if (selectedIndex === correctIndex) {
        totalScore++;

        feedback.textContent = "Correct! Great job!";
    } else {
        selectedButton.classList.add("wrong");

        feedback.textContent =
            "Incorrect! The correct answer is highlighted.";
    }

    score.textContent = `Score: ${totalScore}`;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    nextBtn.disabled = false;

    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = "See Result";
    }
}

function showResult() {
    questionNumber.textContent = "Quiz Completed!";

    questionElement.textContent =
        `You scored ${totalScore} out of ${questions.length}!`;

    answersElement.innerHTML = "";

    feedback.textContent =
        "Keep learning and stay safe online!";

    nextBtn.textContent = "Restart Quiz";
    nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {

    if (quizAnswered === false) return;

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else if (currentQuestion === questions.length - 1) {
        currentQuestion++;
        showResult();
    } else {
        currentQuestion = 0;
        totalScore = 0;
        loadQuestion();
    }

});

loadQuestion();


/* =========================
   PHISHING CHALLENGE
========================= */

const challengeQuestions = [
    {
        question: "Your account will be blocked today! Click an unknown link and enter your password immediately.",
        answer: "Suspicious",
        explanation: "Urgent threats and requests for passwords are warning signs."
    },
    {
        question: "Your teacher announces tomorrow's class schedule through your usual school portal.",
        answer: "Safe",
        explanation: "A familiar, verified school portal is a safer source. Still check the announcement."
    },
    {
        question: "An unknown sender says you won a free phone and asks for personal details.",
        answer: "Suspicious",
        explanation: "Unexpected prizes and requests for personal details can be scam signs."
    },
    {
        question: "Your school shares an assignment reminder through its official learning platform.",
        answer: "Safe",
        explanation: "Check that you are using the genuine school platform."
    },
    {
        question: "An unknown person asks for your OTP to verify your account.",
        answer: "Suspicious",
        explanation: "Never share your OTP with another person."
    }
];

let challengeIndex = 0;
let challengeTotalScore = 0;
let challengeAnswered = false;

const challengeNumber =
    document.getElementById("challengeNumber");

const challengeQuestion =
    document.getElementById("challengeQuestion");

const challengeAnswers =
    document.getElementById("challengeAnswers");

const challengeFeedback =
    document.getElementById("challengeFeedback");

const challengeNextBtn =
    document.getElementById("challengeNextBtn");

const challengeScore =
    document.getElementById("challengeScore");


function loadChallenge() {
    challengeAnswered = false;

    const current = challengeQuestions[challengeIndex];

    challengeNumber.textContent =
        `Question ${challengeIndex + 1} of ${challengeQuestions.length}`;

    challengeQuestion.textContent = current.question;

    challengeAnswers.innerHTML = "";

    challengeFeedback.textContent = "";

    challengeNextBtn.disabled = true;

    challengeNextBtn.textContent = "Next Question";

    ["Safe", "Suspicious"].forEach(answer => {

        const button = document.createElement("button");

        button.textContent = answer;

        button.className = "challenge-answer";

        button.addEventListener("click", () => {
            checkChallengeAnswer(answer, button);
        });

        challengeAnswers.appendChild(button);

    });
}


function checkChallengeAnswer(selected, selectedButton) {

    if (challengeAnswered) return;

    challengeAnswered = true;

    const current = challengeQuestions[challengeIndex];

    const buttons =
        challengeAnswers.querySelectorAll("button");

    buttons.forEach(button => {

        button.disabled = true;

        if (button.textContent === current.answer) {
            button.classList.add("correct");
        }

    });

    if (selected === current.answer) {

        challengeTotalScore++;

        challengeFeedback.textContent =
            "Correct! " + current.explanation;

    } else {

        selectedButton.classList.add("wrong");

        challengeFeedback.textContent =
            "Not quite! " + current.explanation;

    }

    challengeScore.textContent =
        `Score: ${challengeTotalScore}`;

    challengeNextBtn.disabled = false;

    if (challengeIndex === challengeQuestions.length - 1) {
        challengeNextBtn.textContent = "See Result";
    }

}


challengeNextBtn.addEventListener("click", () => {

    if (!challengeAnswered) return;

    challengeIndex++;

    if (challengeIndex < challengeQuestions.length) {

        loadChallenge();

    } else {

        challengeNumber.textContent = "Final Result";

        challengeQuestion.textContent =
            `Challenge completed! You scored ${challengeTotalScore} out of ${challengeQuestions.length}.`;

        challengeAnswers.innerHTML = "";

        challengeFeedback.textContent =
            "Keep learning and stay safe online!";

        challengeNextBtn.textContent = "Try Again";

        challengeNextBtn.onclick = () => {

            challengeIndex = 0;
            challengeTotalScore = 0;

            challengeScore.textContent = "Score: 0";

            challengeNextBtn.onclick = null;

            loadChallenge();

        };

    }

});

loadChallenge();


/* =========================
   PASSWORD STRENGTH CHECKER
========================= */

const passwordInput =
    document.getElementById("passwordInput");

const checkPasswordBtn =
    document.getElementById("checkPasswordBtn");

const passwordResult =
    document.getElementById("passwordResult");

const passwordTips =
    document.getElementById("passwordTips");


checkPasswordBtn.addEventListener("click", () => {

    const password = passwordInput.value;

    if (password.length === 0) {

        passwordResult.textContent =
            "Please enter a sample password.";

        passwordTips.textContent = "";

        return;

    }

    let score = 0;

    const tips = [];

    // Check password length
    if (password.length >= 12) {
        score++;
    } else {
        tips.push("Use at least 12 characters.");
    }

    // Check uppercase and lowercase letters
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) {
        score++;
    } else {
        tips.push("Include uppercase and lowercase letters.");
    }

    // Check numbers
    if (/[0-9]/.test(password)) {
        score++;
    } else {
        tips.push("Include a number.");
    }

    // Check special characters
    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    } else {
        tips.push("Include a special character.");
    }

    // Display result
    if (score <= 1) {

        passwordResult.textContent = "Strength: Weak";

    } else if (score <= 3) {

        passwordResult.textContent = "Strength: Medium";

    } else {

        passwordResult.textContent = "Strength: Strong";

    }

    // Display suggestions
    passwordTips.textContent = tips.length > 0
        ? "Suggestions: " + tips.join(" ")
        : "Great! Your sample meets all four checks.";

});


/* =========================
   END OF CYBERSAFE
========================= */
