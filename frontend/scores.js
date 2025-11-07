document.addEventListener("DOMContentLoaded", () => {
  const scoresBody = document.getElementById("scoresBody");
  const playAgainBtn = document.getElementById("playAgainBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const welcomeText = document.getElementById("welcomeText");
  const filterButtons = document.querySelectorAll('.filter-btn');

  // Set welcome message
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (currentUser) {
    welcomeText.textContent = `Welcome, ${currentUser.username}!`;
  }

  // Load leaderboard from backend
  loadLeaderboard();
  loadStats();

  // Handle filter buttons
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      loadLeaderboard(filter === 'all' ? null : filter);
    });
  });

  // Handle Play Again button
  playAgainBtn.addEventListener("click", () => {
    console.log("🔁 Play Again clicked. Redirecting to quiz...");
    window.location.href = "quiz.html";
  });

  // Handle Logout button
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    console.log("🚪 User logged out.");
    window.location.href = "Login.html";
  });

  async function loadLeaderboard(category = null) {
    try {
      let url = 'http://localhost:8000/getLeaderboard.php';
      if (category) {
        url += `?category=${encodeURIComponent(category)}`;
      }
      
      const response = await fetch(url);
      const leaderboard = await response.json();
      
      if (Array.isArray(leaderboard)) {
        displayLeaderboard(leaderboard);
      } else {
        console.error('Invalid leaderboard data:', leaderboard);
        scoresBody.innerHTML = '<div class="no-data">No scores available</div>';
      }
    } catch (error) {
      console.error('❌ Error loading leaderboard:', error);
      scoresBody.innerHTML = '<div class="no-data">Failed to load scores</div>';
    }
  }

  async function loadStats() {
    try {
      const response = await fetch('http://localhost:8000/getLeaderboard.php');
      const leaderboard = await response.json();
      
      if (Array.isArray(leaderboard)) {
        const totalPlayers = new Set(leaderboard.map(score => score.username)).size;
        const totalGames = leaderboard.length;
        const userScores = currentUser ? leaderboard.filter(score => score.username === currentUser.username) : [];
        const yourBest = userScores.length > 0 ? Math.max(...userScores.map(score => score.score)) : 0;
        
        document.getElementById('totalPlayers').textContent = totalPlayers;
        document.getElementById('totalGames').textContent = totalGames;
        document.getElementById('yourBest').textContent = yourBest;
      }
    } catch (error) {
      console.error('❌ Error loading stats:', error);
    }
  }

  function displayLeaderboard(scores) {
    scoresBody.innerHTML = '';
    
    if (scores.length === 0) {
      scoresBody.innerHTML = '<div class="no-data">No scores available for this category</div>';
      return;
    }
    
    scores.forEach((score, index) => {
      const row = document.createElement('div');
      row.className = 'score-row';
      
      const date = new Date(score.completed_at).toLocaleDateString();
      const rank = index + 1;
      
      // Add rank styling
      let rankClass = '';
      if (rank === 1) rankClass = 'gold';
      else if (rank === 2) rankClass = 'silver';
      else if (rank === 3) rankClass = 'bronze';
      
      // Highlight current user
      if (currentUser && score.username === currentUser.username) {
        row.classList.add('current-user');
      }
      
      row.innerHTML = `
        <div class="rank ${rankClass}">${rank}</div>
        <div class="player-name">${score.username}</div>
        <div class="score">${score.score}/${score.total_questions || 5}</div>
        <div class="category">${score.category || 'General'}</div>
        <div class="date">${date}</div>
      `;
      
      scoresBody.appendChild(row);
    });
    
    console.log("📊 Leaderboard loaded:", scores.length, "entries");
  }
});

const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (currentUser) {
  console.log("🎮 Active user:", currentUser.username);
} else {
  console.log("🎮 Guest player detected.");
}
