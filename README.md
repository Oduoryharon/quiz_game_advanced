# Quiz Game 🎮

An AI-powered quiz application with real-time question generation, user authentication, and leaderboard system.

## 🚀 Features

- **AI-Powered Quiz Generation**: Uses Google Gemini AI to generate questions on any topic
- **User Authentication**: Secure signup/login system with password hashing
- **Custom Categories**: Users can input any category for quiz generation
- **Real-time Scoring**: AI evaluates answers and calculates scores
- **Leaderboard System**: Track performance across different categories
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Glassmorphism design with smooth animations

## 🏗️ Architecture

### Backend (PHP)
- `signup.php` - User registration
- `login.php` - User authentication
- `generateQuiz.php` - Connects to AI service for quiz generation
- `submitQuiz.php` - Processes answers and calculates scores
- `getLeaderboard.php` - Retrieves leaderboard data
- `config.php` - Database configuration

### AI Service (Python FastAPI)
- `app.py` - FastAPI server with Google Gemini integration
- Generates 5 questions per quiz with multiple choice answers
- Handles quiz generation requests from PHP backend

### Frontend (HTML/CSS/JavaScript)
- `home.html` - Landing page
- `Login.html` - User authentication
- `sign-up.html` - User registration
- `quiz.html` - Quiz interface with category selection
- `scores.html` - Leaderboard display

### Database (MariaDB)
- `users` table - User accounts
- `scores` table - Quiz results and leaderboard data

## 🛠️ Installation

### Prerequisites
- PHP 8.0+
- Python 3.8+
- MariaDB/MySQL
- Google Gemini API key

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/vincentkyalomusembi/Quiz_game.git
cd Quiz_game
```

2. **Database Setup**
```sql
CREATE DATABASE quiz_game;
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE scores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    username VARCHAR(100) NOT NULL,
    category VARCHAR(100) NOT NULL,
    score INT NOT NULL,
    total_questions INT DEFAULT 5,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

3. **Backend Configuration**
```bash
cd backend
# Update config.php with your database credentials
```

4. **AI Service Setup**
```bash
cd ai_services
python -m venv env
source env/bin/activate  # On Windows: env\Scripts\activate
pip install -r requirements.txt

# Create .env file with your Google API key
echo "GOOGLE_API_KEY=your_api_key_here" > .env
```

5. **Start Services**

Terminal 1 - PHP Backend:
```bash
cd backend
php -S localhost:8000
```

Terminal 2 - AI Service:
```bash
cd ai_services
uvicorn app:app --host localhost --port 9999 --reload
```

6. **Open Frontend**
Open `frontend/home.html` in your browser

## 🎯 Usage

1. **Register/Login** - Create an account or login
2. **Select Category** - Enter any topic (Science, History, Movies, etc.)
3. **Take Quiz** - Answer 5 AI-generated questions
4. **View Results** - See your score and ranking on the leaderboard
5. **Compete** - Challenge others across different categories

## 🔧 API Endpoints

### Authentication
- `POST /signup.php` - User registration
- `POST /login.php` - User login

### Quiz System
- `POST /generateQuiz.php` - Generate quiz questions
- `POST /submitQuiz.php` - Submit answers and get score
- `GET /getLeaderboard.php` - Get leaderboard data

## 🎨 Technologies Used

- **Backend**: PHP, MariaDB
- **AI Service**: Python, FastAPI, Google Gemini AI
- **Frontend**: HTML5, CSS3, JavaScript
- **Database**: MariaDB/MySQL
- **Styling**: Custom CSS with Glassmorphism effects

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Vincent Kyalo Musembi**
- GitHub: [@vincentkyalomusembi](https://github.com/vincentkyalomusembi)

## 🙏 Acknowledgments

- Google Gemini AI for question generation
- Font Awesome for icons
- Modern CSS techniques for UI design