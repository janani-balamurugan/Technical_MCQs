import React, { useState } from 'react';
import './App.css';

const quizData = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"],
    correct: 0
  },
  {
    question: "Which CSS property is used to change the text color?",
    options: ["font-color", "text-color", "color", "background-color"],
    correct: 2
  },
  {
    question: "What is the correct way to declare a JavaScript variable?",
    options: ["var myVar;", "variable myVar;", "v myVar;", "declare myVar;"],
    correct: 0
  },
  {
    question: "Which method is used to add an element to the end of an array in JavaScript?",
    options: ["append()", "push()", "add()", "insert()"],
    correct: 1
  },
  {
    question: "What does CSS stand for?",
    options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],
    correct: 2
  }
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === quizData[currentQuestion].correct) {
      setScore(score + 1);
    }
    
    setShowResult(true);
    
    setTimeout(() => {
      if (currentQuestion + 1 < quizData.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setQuizCompleted(true);
      }
    }, 1500);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResult(false);
    setQuizCompleted(false);
  };

  if (quizCompleted) {
    return (
      <div className="App">
        <div className="quiz-container">
          <div className="result-container">
            <h2>Quiz Completed!</h2>
            <div className="score-display">
              <p>Your Score: {score} out of {quizData.length}</p>
              <p className="percentage">{Math.round((score / quizData.length) * 100)}%</p>
            </div>
            <button onClick={restartQuiz} className="restart-btn">
              Take Quiz Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <div className="quiz-container">
        <div className="quiz-header">
          <h1>Coding Quiz</h1>
          <div className="progress">
            <span>Question {currentQuestion + 1} of {quizData.length}</span>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${((currentQuestion + 1) / quizData.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
        
        <div className="question-container">
          <h2>{quizData[currentQuestion].question}</h2>
          
          <div className="options-container">
            {quizData[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                className={`option-btn ${
                  selectedAnswer === index ? 'selected' : ''
                } ${
                  showResult
                    ? index === quizData[currentQuestion].correct
                      ? 'correct'
                      : selectedAnswer === index
                      ? 'incorrect'
                      : ''
                    : ''
                }`}
                onClick={() => handleAnswerSelect(index)}
                disabled={showResult}
              >
                {option}
              </button>
            ))}
          </div>
          
          {selectedAnswer !== null && !showResult && (
            <button onClick={handleNextQuestion} className="next-btn">
              {currentQuestion + 1 === quizData.length ? 'Finish Quiz' : 'Next Question'}
            </button>
          )}
          
          {showResult && (
            <div className="result-feedback">
              {selectedAnswer === quizData[currentQuestion].correct ? (
                <p className="correct-feedback">✓ Correct!</p>
              ) : (
                <p className="incorrect-feedback">✗ Incorrect!</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
