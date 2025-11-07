// API Configuration
const API_CONFIG = {
    BASE_URL: 'http://localhost:8000',
    ENDPOINTS: {
        SIGNUP: '/signup.php',
        LOGIN: '/login.php',
        LOGOUT: '/logout.php',
        GENERATE_QUIZ: '/generateQuiz.php',
        SUBMIT_QUIZ: '/submitQuiz.php',
        LEADERBOARD: '/getLeaderboard.php'
    }
};

// Helper function to get full API URL
function getApiUrl(endpoint) {
    return API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS[endpoint];
}

// Export for use in other files
window.API_CONFIG = API_CONFIG;
window.getApiUrl = getApiUrl;