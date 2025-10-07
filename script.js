let questions = [
  {
    question: "What is the capital of India?",
    options: ["Delhi", "Mumbai", "Uttar Pradesh", "Bihar"],
    answer: "Delhi"
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Python", "C++", "JavaScript", "Java"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style System", "Colorful Style Sheet"],
    answer: "Cascading Style Sheets"
  },
  {
    question: "Which HTML tag is used for JavaScript?",
    options: ["<js>", "<javascript>", "<script>", "<code>"],
    answer: "<script>"
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "Apple"],
    answer: "Netscape"
  }
];
let index = 0;
let correct = 0, wrong = 0, unanswered = 0;
let time = 10;
let timer;

let startBtn = document.getElementById("start-btn");
let questionArea = document.getElementById("question-area");
let resultArea = document.getElementById("result-area");
let questionText = document.getElementById("question");
let optionsDiv = document.getElementById("options");
let timeSpan = document.getElementById("time");
let progress = document.getElementById("progress");
let score = document.getElementById("score");
let restartBtn = document.getElementById("restart-btn");
startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", restartQuiz);

function showQuestion() {
  if (index >= questions.length) {
    showResult();
    return;
  }

  let q = questions[index];
  progress.textContent = `Question ${index + 1} of ${questions.length}`;
  questionText.textContent = q.question;
  optionsDiv.innerHTML = "";
  q.options.forEach(opt => {
    let btn = document.createElement("div");
    btn.textContent = opt;
    btn.classList.add("option");
    btn.onclick = function() {
      checkAnswer(opt, q.answer);
    };
    optionsDiv.appendChild(btn);
  });

  time = 10;
  timeSpan.textContent = time;
  timer = setInterval(countdown, 1000);
}
function countdown() {
  time--;
  timeSpan.textContent = time;
  if (time <= 0) {
    clearInterval(timer);
    unanswered++;
    markUnanswered();
    setTimeout(nextQuestion, 2000);
  }
}

function checkAnswer(selected, correctAns) {
  clearInterval(timer);
  let allOptions = document.querySelectorAll(".option");
  allOptions.forEach(opt => {
    if (opt.textContent === correctAns) {
      opt.classList.add("correct");
    } else if (opt.textContent === selected) {
      opt.classList.add("wrong");
    }
  });

  if (selected === correctAns){
      correct++;
  } 
  else {
    wrong++;
  }

  setTimeout(nextQuestion, 2000);
}

function startQuiz() {
  startBtn.classList.add("hide");
  questionArea.classList.remove("hide");
  index = 0;
  correct = wrong = unanswered = 0;
  showQuestion();
}

function markUnanswered() {
  document.querySelectorAll(".option").forEach(opt => opt.classList.add("unanswered"));
}

function nextQuestion() {
  index++;
  showQuestion();
}

function showResult() {
  questionArea.classList.add("hide");
  resultArea.classList.remove("hide");
  score.innerHTML = `
     Correct: ${correct}<br>
     Wrong: ${wrong}<br>
     Unanswered: ${unanswered}<br>
    <b>Total Score: ${correct}/${questions.length}</b>
  `;
}

function restartQuiz() {
  resultArea.classList.add("hide");
  startQuiz();
}
