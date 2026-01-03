🧠 Quiz Creation Platform

A full-stack web application that allows users to create, manage, and take quizzes with secure authentication. Built using React, Supabase, and modern UI practices, this project demonstrates complete CRUD functionality, authentication, and real-time data handling.

🚀 Features

🔐 User authentication (Email & Password)

📝 Create quizzes with title and description

➕ Add multiple-choice questions

✏️ Edit and delete quiz questions

📊 Take quizzes with instant scoring

🧾 View quiz results

🧑‍💻 User-specific quiz management

🎨 Clean, modern, responsive UI

🌙 Dark mode support (optional)

🛠️ Tech Stack

Frontend

React (Vite)

React Router

Framer Motion (page animations)

CSS (custom, no UI framework)

Backend

Supabase (PostgreSQL + Auth)

Supabase JavaScript Client

Deployment

GitHub (source control)

Vercel (planned)

📂 Project Structure
src/
│── components/
│   └── Navbar.jsx
│
│── context/
│   └── AuthContext.jsx
│
│── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── CreateQuiz.jsx
│   ├── AddQuestions.jsx
│   ├── EditQuiz.jsx
│   ├── TakeQuiz.jsx
│   ├── Result.jsx
│   ├── ForgotPassword.jsx
│   ├── ResetPassword.jsx
│   └── Verified.jsx
│
│── supabase.js
│── App.jsx
│── index.css
│── main.jsx

⚙️ Environment Variables

Create a .env file in the root directory and add:

VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key


⚠️ Never commit your .env file to GitHub.

▶️ Getting Started (Local Setup)

Clone the repository

git clone https://github.com/your-username/quiz-creation-platform.git
cd quiz-creation-platform


Install dependencies

npm install


Start the development server

npm run dev


Open in browser:

http://localhost:5173

🌐 Live Demo

🚧 Live demo is deployed on Vercel
## 🚀 Live Demo
https://quiz-creation-platform-h4o0tzsvf-rahul-hgs-projects.vercel.app


🔐 Authentication Flow

Users register using email & password

Login session is persisted using Supabase Auth

Protected routes prevent unauthorized access

Users can only manage their own quizzes

🧪 Quiz Flow

User creates a quiz

Adds questions with multiple options

Marks the correct answer

Takes the quiz

Score is calculated and displayed

Results are stored in the database

📄 Database Tables (Supabase)

users (managed by Supabase Auth)

quizzes

questions

quiz_attempts

📈 Future Improvements

Quiz sharing via public links

Timer-based quizzes

Leaderboard system

Category-based quizzes

Analytics dashboard

Admin moderation panel

📄 Project Submission Note

This project was developed as part of an academic submission to demonstrate
full-stack web application development using React and Supabase, including authentication, database integration, and UI design.

👨‍💻 Author

Rahul HG
Full-Stack / AI & Data Enthusiast

🔗 GitHub: https://github.com/rahulhg76

⭐ Acknowledgements

Supabase Documentation

React & Vite Community

Open-source UI inspiration
