const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const questionBox = document.getElementById('question');
const optionsBox = document.getElementById('options');
const resultBox = document.getElementById('result');
const timerDisplay = document.getElementById('timer');
const scoreDisplay = document.getElementById('score');

let currentQuestion = 0;
let score = 0;
let shuffledQuestions = [];
let timer;
let timeLeft = 15;

// 🎵 Sounds
const bgMusic = new Audio('quiz-background-loop-thinking-news-275636.mp3');
const correctSound = new Audio('mixkit-correct-positive-notification-957.wav');
const wrongSound = new Audio('mixkit-wrong-answer-fail-notification-946.wav');

bgMusic.loop = true;
bgMusic.volume = 0.3;

const questions = [
  { question: "What does FCFS stand for?", options: ["First Come First Served", "Fast CPU First Serve", "First Compute Fast System", "None"], answer: "First Come First Served" },
  { question: "In FCFS scheduling, which process executes first?", options: ["Shortest Job", "Random", "Arrived First", "Priority Based"], answer: "Arrived First" },
  { question: "FCFS is a ____ scheduling algorithm.", options: ["Preemptive", "Non-preemptive", "Hybrid", "Dynamic"], answer: "Non-preemptive" },
  { question: "Which is the main disadvantage of FCFS?", options: ["Starvation", "Convoy Effect", "Deadlock", "Memory Leak"], answer: "Convoy Effect" },
  { question: "In FCFS, processes are executed based on their?", options: ["Arrival Time", "Burst Time", "Priority", "Deadline"], answer: "Arrival Time" },
  { question: "What type of queue is used in FCFS?", options: ["FIFO Queue", "LIFO Queue", "Priority Queue", "Circular Queue"], answer: "FIFO Queue" },
  { question: "Which algorithm is simplest to implement?", options: ["SJF", "FCFS", "Round Robin", "Priority Scheduling"], answer: "FCFS" },
  { question: "FCFS can cause which effect?", options: ["Convoy Effect", "Starvation", "Deadlock", "Thrashing"], answer: "Convoy Effect" },
  { question: "FCFS gives priority to?", options: ["First Process", "Shortest Process", "Random Process", "Highest Priority Process"], answer: "First Process" },
  { question: "FCFS scheduling is also called?", options: ["FIFO", "LIFO", "Priority", "Round Robin"], answer: "FIFO" }
];

startBtn.addEventListener('click', startGame);
nextBtn.addEventListener('click', nextQuestion);

function startGame() {
  startBtn.classList.add('hide');
  nextBtn.classList.remove('hide');
  resultBox.classList.add('hide');
  score = 0;
  scoreDisplay.textContent = `Score: ${score}`;

  bgMusic.play().catch(() => console.log("Music autoplay blocked."));
  shuffledQuestions = shuffleArray([...questions]);
  currentQuestion = 0;
  showQuestion();
}

function showQuestion() {
  clearInterval(timer);
  timeLeft = 15;
  updateTimerDisplay();

  const q = shuffledQuestions[currentQuestion];
  questionBox.textContent = q.question;
  optionsBox.innerHTML = '';

  const shuffledOptions = shuffleArray([...q.options]);
  shuffledOptions.forEach(option => {
    const btn = document.createElement('button');
    btn.textContent = option;
    btn.addEventListener('click', () => selectAnswer(option));
    optionsBox.appendChild(btn);
  });

  timer = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timer);
      timeUp();
    }
  }, 1000);
}

function selectAnswer(selected) {
  clearInterval(timer);
  const correct = shuffledQuestions[currentQuestion].answer;
  if (selected === correct) {
    score++;
    scoreDisplay.textContent = `Score: ${score}`;
    questionBox.textContent = "✅ Correct!";
    correctSound.play();
  } else {
    questionBox.textContent = `❌ Wrong! Correct answer: ${correct}`;
    wrongSound.play();
  }
  disableOptions();
}

function timeUp() {
  questionBox.textContent = "⏰ Time’s up!";
  wrongSound.play();
  disableOptions();
}

function disableOptions() {
  Array.from(optionsBox.children).forEach(btn => btn.disabled = true);
}

function nextQuestion() {
  clearInterval(timer);
  currentQuestion++;
  if (currentQuestion < shuffledQuestions.length) {
    showQuestion();
  } else {
    endGame();
  }
}

function endGame() {
  clearInterval(timer);
  questionBox.textContent = "🎉 Quiz Completed!";
  optionsBox.innerHTML = '';
  resultBox.classList.remove('hide');
  resultBox.textContent = `Your Final Score: ${score} / ${shuffledQuestions.length}`;
  nextBtn.classList.add('hide');
  startBtn.classList.remove('hide');
  startBtn.textContent = "Restart Quiz";
  bgMusic.pause();
  bgMusic.currentTime = 0;
}

function updateTimerDisplay() {
  timerDisplay.textContent = `Time: ${timeLeft}s`;
  if (timeLeft <= 5) {
    timerDisplay.style.color = "#ff4d4d";
  } else {
    timerDisplay.style.color = "#fff";
  }
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
