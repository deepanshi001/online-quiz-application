const questions = [
  {
    question: "Which language is used to structure a web page?",
    options: ["CSS", "HTML", "Python", "Java"],
    answer: "HTML"
  },
  {
    question: "Which language is mainly used to style a web page?",
    options: ["CSS", "C++", "SQL", "Java"],
    answer: "CSS"
  },
  {
    question: "Which language adds interactivity to a website?",
    options: ["HTML", "CSS", "JavaScript", "XML"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Creative Style System",
      "Cascading Style Sheets",
      "Colorful Sheet Syntax"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<p>"],
    answer: "<a>"
  }
];

let currentQuestion = 0;
let userAnswers = Array(questions.length).fill(null);

const questionCount = document.getElementById("question-count");
const scoreLabel = document.getElementById("score-label");
const progressBar = document.getElementById("progress-bar");
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const feedbackElement = document.getElementById("feedback");
const previousButton = document.getElementById("previous-btn");
const nextButton = document.getElementById("next-btn");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

function calculateScore() {
  return userAnswers.reduce((score, answer, index) => {
    return score + (answer === questions[index].answer ? 1 : 0);
  }, 0);
}

function showQuestion() {
  const item = questions[currentQuestion];
  questionCount.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  scoreLabel.textContent = `Score: ${calculateScore()}`;
  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  questionElement.textContent = item.question;
  optionsElement.innerHTML = "";
  feedbackElement.textContent = "";
  feedbackElement.className = "feedback";

  item.options.forEach(optionText => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.textContent = optionText;

    if (userAnswers[currentQuestion] !== null) {
      button.disabled = true;
      if (optionText === item.answer) button.classList.add("correct");
      if (optionText === userAnswers[currentQuestion] && optionText !== item.answer) {
        button.classList.add("wrong");
      }
      if (optionText === userAnswers[currentQuestion]) button.classList.add("selected");
    }

    button.addEventListener("click", () => selectAnswer(optionText));
    optionsElement.appendChild(button);
  });

  if (userAnswers[currentQuestion] !== null) {
    const isCorrect = userAnswers[currentQuestion] === item.answer;
    feedbackElement.textContent = isCorrect ? "Correct answer!" : `Not quite. Correct answer: ${item.answer}`;
    feedbackElement.classList.add(isCorrect ? "good" : "bad");
  }

  previousButton.disabled = currentQuestion === 0;
  nextButton.textContent = currentQuestion === questions.length - 1 ? "See Result" : "Next";
}

function selectAnswer(selectedOption) {
  if (userAnswers[currentQuestion] !== null) return;
  userAnswers[currentQuestion] = selectedOption;
  showQuestion();
}

previousButton.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    showQuestion();
  }
});

nextButton.addEventListener("click", () => {
  if (userAnswers[currentQuestion] === null) {
    feedbackElement.textContent = "Please select an option first.";
    feedbackElement.className = "feedback bad";
    return;
  }

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  const score = calculateScore();
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  document.getElementById("final-score").textContent = `${score} / ${questions.length}`;

  let message = "Good effort! Keep practising.";
  if (score === questions.length) message = "Excellent! You got every question right.";
  else if (score >= 3) message = "Well done! You have a good understanding.";
  document.getElementById("result-message").textContent = message;
}

document.getElementById("restart-btn").addEventListener("click", () => {
  currentQuestion = 0;
  userAnswers = Array(questions.length).fill(null);
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
});

showQuestion();
