import React, { useState } from 'react';
import './App.css';

// Dastlabki 10 ta tayyor savol
const defaultQuestions = [
  { question: "O'zbekistonning poytaxti qaysi shahar?", answers: ["Samarqand", "Buxoro", "Toshkent", "Xiva"], correct: "Toshkent" },
  { question: "React qaysi tilga asoslangan?", answers: ["Java", "JavaScript", "Python", "C++"], correct: "JavaScript" },
  { question: "HTMLda sarlavha uchun eng katta teg qaysi?", answers: ["<h6>", "<head>", "<h1>", "<header>"], correct: "<h1>" },
  { question: "Dunyodagi eng katta okean?", answers: ["Atlantika", "Hind", "Tinch", "Shimaliy Muz"], correct: "Tinch" },
  { question: "O'zbekiston mustaqillikka erishgan yil?", answers: ["1990", "1991", "1992", "1993"], correct: "1991" },
  { question: "CSS nima uchun ishlatiladi?", answers: ["Mantiq", "Ma'lumotlar bazasi", "Dizayn (stil)", "Server"], correct: "Dizayn (stil)" },
  { question: "Vatikan davlati qaysi shahar ichida joylashgan?", answers: ["Parij", "Rim", "London", "Nyu-York"], correct: "Rim" },
  { question: "JavaScriptda o'zgaruvchi e'lon qilish kalit so'zi?", answers: ["var", "let", "const", "Hammasi"], correct: "Hammasi" },
  { question: "Eng mashhur versiyalarni boshqarish tizimi?", answers: ["Git", "SVN", "Mercurial", "Perforce"], correct: "Git" },
  { question: "Quyosh tizimidagi eng katta planeta?", answers: ["Yer", "Mars", "Yupiter", "Saturn"], correct: "Yupiter" }
];

function App() {
  // State-lar
  const [questions, setQuestions] = useState(defaultQuestions);
  const [currentPage, setCurrentPage] = useState('welcome'); // welcome, quiz, add, result
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);

  // Yangi savol qo'shish state-lari
  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswers, setNewAnswers] = useState(["", "", "", ""]);
  const [correctAnswerIndex, setCorrectAnswerIndex] = useState(0);

  // O'yinni boshlash funksiyasi
  const startQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setCurrentPage('quiz');
  };

  // Javobni tekshirish va keyingi savolga o'tish
  const handleAnswerClick = (selectedAnswer) => {
    if (selectedAnswer === questions[currentQuestionIndex].correct) {
      setScore(score + 1);
    }

    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < questions.length) {
      setCurrentQuestionIndex(nextIndex);
    } else {
      setCurrentPage('result');
    }
  };

  // Yangi savolni qo'shish funksiyasi
  const addNewQuestion = (e) => {
    e.preventDefault();
    if (newQuestion.trim() === "" || newAnswers.some(a => a.trim() === "")) {
      alert("Iltimos, barcha maydonlarni to'ldiring!");
      return;
    }

    const createdQuestion = {
      question: newQuestion,
      answers: newAnswers,
      correct: newAnswers[correctAnswerIndex]
    };

    setQuestions([...questions, createdQuestion]);
    
    // Formani tozalash
    setNewQuestion("");
    setNewAnswers(["", "", "", ""]);
    setCorrectAnswerIndex(0);
    
    alert("Yangi savol muvaffaqiyatli qo'shildi!");
    setCurrentPage('welcome');
  };

  const updateAnswerField = (index, value) => {
    const updatedAnswers = [...newAnswers];
    updatedAnswers[index] = value;
    setNewAnswers(updatedAnswers);
  };

  return (
    <div className="App">
      <div className="quiz-container shadow">
        
        {/* Xush kelibsiz sahifasi */}
        {currentPage === 'welcome' && (
          <div className="welcome-screen fade-in">
            <h1>Yorqin Viktorina 🌟</h1>
            <p>Umumiy savollar soni: {questions.length}</p>
            <div className="button-group">
              <button className="start-btn" onClick={startQuiz}>Boshlash</button>
              <button className="add-mode-btn" onClick={() => setCurrentPage('add')}>Savol Qo'shish Rejimi</button>
            </div>
          </div>
        )}

        {/* Viktorina o'yin sahifasi */}
        {currentPage === 'quiz' && (
          <div className="quiz-screen fade-in">
            <div className="quiz-header">
              <span className="question-counter">Savol {currentQuestionIndex + 1}/{questions.length}</span>
              <span className="score-display">Ochko: {score}</span>
            </div>
            <h2 className="question-text">{questions[currentQuestionIndex].question}</h2>
            <div className="answers-grid">
              {questions[currentQuestionIndex].answers.map((answer, index) => (
                <button 
                  key={index} 
                  className="answer-btn shadow-sm"
                  onClick={() => handleAnswerClick(answer)}
                >
                  {answer}
                </button>
              ))}
            </div>
            <button className="back-btn" onClick={() => setCurrentPage('welcome')}>Chiqish</button>
          </div>
        )}

        {/* Natija sahifasi */}
        {currentPage === 'result' && (
          <div className="result-screen fade-in">
            <h1>Natijangiz!</h1>
            <div className="final-score shadow-lg">
              {score} / {questions.length}
            </div>
            <p className="result-message">
              {score >= questions.length * 0.8 ? "Ajoyib natija! 🎉" : 
               score >= questions.length * 0.5 ? "Yaxshi urinish! 👍" : 
               "Yana harakat qilib ko'ring! 💪"}
            </p>
            <button className="restart-btn shadow" onClick={() => setCurrentPage('welcome')}>Bosh sahifaga qaytish</button>
          </div>
        )}

        {/* Savol Qo'shish sahifasi */}
        {currentPage === 'add' && (
          <div className="add-question-screen fade-in">
            <h1>Yangi Savol Qo'shish</h1>
            <form onSubmit={addNewQuestion}>
              <input 
                type="text" 
                className="input-field shadow-sm"
                placeholder="Savol matnini kiriting..." 
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
              />
              <div className="answers-inputs">
                {newAnswers.map((answer, index) => (
                  <div key={index} className="answer-input-group shadow-sm">
                    <input 
                      type="text" 
                      placeholder={`Javob varianti ${index + 1}`} 
                      value={answer}
                      onChange={(e) => updateAnswerField(index, e.target.value)}
                    />
                    <label className="radio-container">
                      To'g'ri
                      <input 
                        type="radio" 
                        name="correctAnswer" 
                        checked={correctAnswerIndex === index}
                        onChange={() => setCorrectAnswerIndex(index)}
                      />
                      <span className="checkmark"></span>
                    </label>
                  </div>
                ))}
              </div>
              <div className="button-group">
                <button type="submit" className="save-btn shadow">Saqlash</button>
                <button type="button" className="cancel-btn shadow" onClick={() => setCurrentPage('welcome')}>Bekor qilish</button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;