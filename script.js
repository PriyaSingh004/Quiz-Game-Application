const quizData = [
  {
    question: "Which is the largest planet?",
    type: "single",
    options: ["Earth", "Jupiter", "Mars", "Venus"],
    correct: ["Jupiter"]
  },
  {
    question: "Select all fruits:",
    type: "multi",
    options: ["Apple", "Carrot", "Banana", "Potato"],
    correct: ["Apple", "Banana"]
  },
  {
    question: "Which animal is known as the 'King of Jungle'?",
    type: "single",
    options: ["Elephant", "Lion", "Tiger", "Monkey"],
    correct: ["Lion"]
  }
];

let currentIndex = 0;
let score = 0;

const questionBox = document.getElementById('questionBox');
const optionsForm = document.getElementById('optionsForm');
const submitBtn = document.getElementById('submitBtn');
const resultBox = document.getElementById('resultBox');
const restartBtn = document.getElementById('restartBtn');

const correctSound = new Audio("correct.mp3");
const wrongSound = new Audio("wrong.mp3");

function showQuestion() {
  const current = quizData[currentIndex];
  questionBox.textContent = current.question;
  optionsForm.innerHTML = '';

  current.options.forEach(opt => {
    const id = `q${currentIndex}_${opt}`;
    const input = document.createElement('input');
    input.type = current.type === 'multi' ? 'checkbox' : 'radio';
    input.name = "option";
    input.value = opt;
    input.id = id;

    const label = document.createElement('label');
    label.htmlFor = id;
    label.innerHTML = `<input type="${input.type}" name="option" value="${opt}"> ${opt}`;

    optionsForm.appendChild(label);
  });
}

function checkAnswer() {
  const selected = Array.from(document.querySelectorAll('input[name="option"]:checked')).map(e => e.value);
  const correct = quizData[currentIndex].correct;

  const isCorrect = selected.length === correct.length && selected.every(opt => correct.includes(opt));

  if (isCorrect) {
    score++;
    correctSound.play();
  } else {
    wrongSound.play();
  }

  currentIndex++;
  if (currentIndex < quizData.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  questionBox.textContent = "🎉 Quiz Completed!";
  optionsForm.innerHTML = '';
  resultBox.innerHTML = `You scored ${score} out of ${quizData.length}!`;
  submitBtn.style.display = 'none';
  restartBtn.style.display = 'inline-block';
}

submitBtn.addEventListener("click", checkAnswer);
restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  submitBtn.style.display = 'inline-block';
  restartBtn.style.display = 'none';
  resultBox.innerHTML = '';
  showQuestion();
});

showQuestion();
