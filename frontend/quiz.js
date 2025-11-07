const options = document.querySelectorAll('.option-btn');
const nextBtn = document.getElementById('nextBtn');
const timerDisplay = document.getElementById('timerDisplay');
const questionText = document.getElementById('questionText');
const questionNumber = document.getElementById('questionNumber');

let selectedOption = null;
let timer;
let timeLeft = 15;
let currentQuestionIndex = 0;
let score = 0;
let questions = [];
let userAnswers = [];
let currentUser = null;
let fullQuizData = null;
let quizCategory = null;

// Get current user
currentUser = JSON.parse(localStorage.getItem('currentUser'));
if (!currentUser) {
    alert('Please login first!');
    window.location.href = 'Login.html';
}

// Generate quiz from backend
async function generateQuiz(category = 'Science') {
    try {
        const response = await fetch('http://localhost:8000/generateQuiz.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ category: category })
        });
        
        const data = await response.json();
        
        if (data.questions) {
            questions = data.questions.map(q => ({
                text: q.question,
                options: [q.options.A, q.options.B, q.options.C, q.options.D],
                optionKeys: ['A', 'B', 'C', 'D']
            }));
            
            // Store full quiz data and category for submission
            fullQuizData = data.full_quiz_data;
            quizCategory = category;
            
            console.log('✅ Quiz loaded:', questions);
            loadQuestion();
        } else {
            alert('Failed to generate quiz: ' + (data.error || 'Unknown error'));
        }
    } catch (error) {
        console.error('❌ Error generating quiz:', error);
        alert('Failed to connect to server. Please try again.');
    }
}

// Initialize quiz
function loadQuestion() {
  if (questions.length === 0) return;
  
  const q = questions[currentQuestionIndex];
  questionText.textContent = q.text;
  questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  options.forEach((btn, i) => {
    btn.textContent = q.options[i];
    btn.classList.remove('selected', 'correct', 'wrong');
    btn.disabled = false;
  });
  selectedOption = null;
  nextBtn.disabled = true;
  startTimer();
}

// Highlight selected option
options.forEach(option => {
  option.addEventListener('click', () => {
    options.forEach(btn => btn.classList.remove('selected'));
    option.classList.add('selected');
    selectedOption = option;
    nextBtn.disabled = false; // ✅ Allow early submission
  });
});

// Start countdown timer
function startTimer() {
  timeLeft = 15;
  timerDisplay.textContent = `⚡ ${timeLeft} Seconds`;
  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `⚡ ${timeLeft} Seconds`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      lockOptions();
      nextBtn.disabled = false;
    }
  }, 1000);
}

// Lock options after time runs out
function lockOptions() {
  options.forEach(btn => btn.disabled = true);
  showCorrectAnswer();
}

// Show correct answer
function showCorrectAnswer() {
  const correctAnswer = questions[currentQuestionIndex].correct;
  options.forEach(btn => {
    if (btn.textContent === correctAnswer) {
      btn.classList.add('correct');
    } else {
      btn.classList.add('wrong');
    }
  });
}

// Handle next question
nextBtn.addEventListener('click', () => {
  clearInterval(timer);
  recordAnswer();
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    // Show submit button on last question
    nextBtn.style.display = 'none';
    document.getElementById('submitQuizBtn').style.display = 'block';
    recordAnswer(); // Record the last answer
  }
});

// Record user's answer
function recordAnswer() {
  let answer = null;
  if (selectedOption) {
    const selectedIndex = Array.from(options).indexOf(selectedOption);
    answer = questions[currentQuestionIndex].optionKeys[selectedIndex];
  }
  userAnswers.push(answer);
  console.log(`Question ${currentQuestionIndex + 1} answered: ${answer}`);
}

// End quiz and submit to backend
async function endQuiz() {
  try {
    const response = await fetch('http://localhost:8000/submitQuiz.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        user_id: currentUser.id,
        username: currentUser.username,
        answers: userAnswers,
        quiz_data: fullQuizData,
        category: quizCategory
      })
    });
    
    const result = await response.json();
    
    if (result.success) {
      alert(`🎉 Quiz complete! You scored ${result.score} out of ${result.total} (${result.percentage}%)`);
      // Redirect to leaderboard to see performance
      setTimeout(() => {
        window.location.href = "scores.html";
      }, 2000);
    } else {
      alert('Failed to submit quiz: ' + (result.error || 'Unknown error'));
    }
  } catch (error) {
    console.error('❌ Error submitting quiz:', error);
    alert('Failed to submit quiz. Please try again.');
  }
}

// Handle category selection and start quiz
document.addEventListener('DOMContentLoaded', () => {
  const categoryContainer = document.getElementById('categoryContainer');
  const quizContainer = document.getElementById('quizContainer');
  const customCategoryInput = document.getElementById('customCategory');
  const startQuizBtn = document.getElementById('startQuizBtn');
  const suggestionButtons = document.querySelectorAll('.suggestion-btn');
  const submitQuizBtn = document.getElementById('submitQuizBtn');
  
  // Handle suggestion button clicks
  suggestionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      customCategoryInput.value = btn.dataset.category;
    });
  });
  
  // Handle start quiz button
  startQuizBtn.addEventListener('click', () => {
    const category = customCategoryInput.value.trim();
    if (!category) {
      alert('Please enter a category!');
      return;
    }
    
    console.log(`Selected category: ${category}`);
    
    // Hide category selection, show quiz
    categoryContainer.style.display = 'none';
    quizContainer.style.display = 'block';
    
    // Generate quiz for selected category
    generateQuiz(category);
  });
  
  // Handle submit quiz button
  submitQuizBtn.addEventListener('click', () => {
    endQuiz();
  });
});
