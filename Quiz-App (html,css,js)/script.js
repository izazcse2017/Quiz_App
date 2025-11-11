// ======== SIMPLE QUIZ APP FOR BEGINNERS ========

// Step 1: Create the quiz questions
let questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "HighText Machine Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Colorful Style Sheets",
      "Computer Style Sheets",
      "Creative Style System"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    question: "Which language is used for web apps?",
    options: ["Python", "Java", "PHP", "JavaScript"],
    answer: "JavaScript"
  }
];

// Step 2: Get all elements from HTML
let questionElement = document.getElementById("question");
let optionButtons = document.querySelectorAll(".btn");
let nextButton = document.getElementById("next-btn");

// Step 3: Create variables to track quiz progress
let currentQuestion = 0;
let score = 0;

// Step 4: Function to show a question
function showQuestion() {
  // Get current question object
  let q = questions[currentQuestion];
  
  // Show question text
  questionElement.textContent = (currentQuestion + 1) + ". " + q.question;

  // Show all options
  for (let i = 0; i < optionButtons.length; i++) {
    optionButtons[i].textContent = q.options[i];
    optionButtons[i].style.backgroundColor = "lightblue"; // reset color
    optionButtons[i].disabled = false; // re-enable buttons
  }
}

// Step 5: Function to check answer when user clicks a button
for (let i = 0; i < optionButtons.length; i++) {
  optionButtons[i].addEventListener("click", function () {
    // Get selected option
    let selected = optionButtons[i].textContent;
    let correctAnswer = questions[currentQuestion].answer;

    // Check if correct
    if (selected === correctAnswer) {
      optionButtons[i].style.backgroundColor = "lightgreen"; // show correct
      score++;
    } else {
      optionButtons[i].style.backgroundColor = "lightcoral"; // show wrong
    }

    // Disable all buttons after choosing
    for (let j = 0; j < optionButtons.length; j++) {
      optionButtons[j].disabled = true;
    }
  });
}

// Step 6: Function to go to next question
nextButton.addEventListener("click", function () {
  currentQuestion++;

  // If more questions left
  if (currentQuestion < questions.length) {
    showQuestion();
  } 
  // If quiz finished
  else {
    showResult();
  }
});

// Step 7: Function to show result
function showResult() {
  questionElement.textContent = "🎉 You scored " + score + " out of " + questions.length + "!";
  document.getElementById("options").style.display = "none";
  nextButton.style.display = "none";
}

// Step 8: Start the quiz
showQuestion();
