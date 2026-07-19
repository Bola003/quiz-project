const questions = [
  {
    question: "What is the primary function of an operating system?",
    options: ["To create and manage files", "To manage hardware and software resources", "To design computer hardware", "To write application programs"],
    answer: "To manage hardware and software resources"
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Cars SUVs Sailboats"],
    answer: "Cascading Style Sheets"
  },
  {
    question: " What is a process?",
    options: ["A file stored on disk", "A type of software", "A program in execution", "A hardware"],
    answer: "A program in execution"
  },
  {
    question: "What is the kernel?",
    options: ["A user interface", "The central component of an os", "A storage", "A application software"],
    answer: "The central component of an os"
  },
  
  {
    question: "Which CSS property is used to change text color?",
    options: ["font-color", "text-color", "color", "foreground-color"],
    answer: "color"
  },
  
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "Hyper Trainer Marking Language", "Highly Typed Markup Language", "Hyper Text Making Language"],
    answer: "Hyper Text Markup Language"
  },
  
];


let currentQuestionIndex = 0;
let score = 0;
 
const questionCountEl = document.getElementById("question-count");
const questionTextEl = document.getElementById("question-text");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-button");
 
const quizContainer = document.getElementById("quiz-container");
const resultContainer = document.getElementById("result-container");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart-button");
 
function loadQuestion() {
  feedbackEl.textContent = "";
  nextBtn.style.display = "none";
  optionsEl.innerHTML = "";
 
  const currentQuestion = questions[currentQuestionIndex];
  questionCountEl.textContent = "Question " + (currentQuestionIndex + 1) + " of " + questions.length;
  questionTextEl.textContent = currentQuestion.question;
 
  currentQuestion.options.forEach(function (optionText) {
    const btn = document.createElement("button");
    btn.textContent = optionText;
    btn.classList.add("option-btn");
    btn.addEventListener("click", function () {
      selectAnswer(btn, optionText);
    });
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(selectedBtn, selectedText) {
  const correctAnswer = questions[currentQuestionIndex].answer;
  const allButtons = optionsEl.querySelectorAll(".option-btn");
 
  allButtons.forEach(function (btn) {
    btn.disabled = true;
  });
 
  if (selectedText === correctAnswer) {
    selectedBtn.classList.add("correct");
    feedbackEl.textContent = "Correct!";
    score++;
  } else {
    selectedBtn.classList.add("wrong");
    feedbackEl.textContent = "Wrong! The correct answer is: " + correctAnswer;
    allButtons.forEach(function (btn) {
      if (btn.textContent === correctAnswer) {
        btn.classList.add("correct");
      }
    });
  }
 
  nextBtn.style.display = "block";
}
 
function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showFinalScore();
  }
}
 
function showFinalScore() {
  quizContainer.style.display = "none";
  resultContainer.style.display = "block";
  scoreEl.textContent = "You scored " + score + " out of " + questions.length + ".";
}
 
function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultContainer.style.display = "none";
  quizContainer.style.display = "block";
  loadQuestion();
}
 
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);
 
loadQuestion();