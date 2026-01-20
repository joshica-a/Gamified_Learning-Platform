import React, { useState, useEffect } from 'react';
import { Globe, Clock, CheckCircle, XCircle, Trophy } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  category: string;
}

interface CulturalQuizGameProps {
  onComplete: (success: boolean) => void;
}

const CulturalQuizGame: React.FC<CulturalQuizGameProps> = ({ onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [gameComplete, setGameComplete] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [isAnswered, setIsAnswered] = useState(false);

  const questions: Question[] = [
    {
      id: 1,
      question: "Which festival is known as the 'Festival of Lights' in India?",
      options: ["Holi", "Diwali", "Eid", "Christmas"],
      correct: 1,
      category: "Indian Culture"
    },
    {
      id: 2,
      question: "What is the traditional greeting in Japan?",
      options: ["Handshake", "Bow", "High-five", "Hug"],
      correct: 1,
      category: "Japanese Culture"
    },
    {
      id: 3,
      question: "Which country is famous for the tango dance?",
      options: ["Spain", "Brazil", "Argentina", "Mexico"],
      correct: 2,
      category: "South American Culture"
    },
    {
      id: 4,
      question: "What is the traditional dress worn by Scottish men?",
      options: ["Kilt", "Toga", "Kimono", "Sari"],
      correct: 0,
      category: "Scottish Culture"
    },
    {
      id: 5,
      question: "Which African country is known for its ancient pyramids?",
      options: ["Nigeria", "Kenya", "Egypt", "South Africa"],
      correct: 2,
      category: "African Culture"
    }
  ];

  useEffect(() => {
    if (timeLeft > 0 && !isAnswered && !gameComplete) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isAnswered) {
      handleTimeUp();
    }
  }, [timeLeft, isAnswered, gameComplete]);

  const handleTimeUp = () => {
    setIsAnswered(true);
    setShowResult(true);
    setTimeout(() => {
      nextQuestion();
    }, 2000);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (isAnswered || gameComplete) return;
    
    setSelectedAnswer(answerIndex);
    setIsAnswered(true);
    setShowResult(true);
    
    if (answerIndex === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
    
    setTimeout(() => {
      nextQuestion();
    }, 2000);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setTimeLeft(15);
      setShowResult(false);
      setIsAnswered(false);
    } else {
      setGameComplete(true);
      onComplete(score >= 3); // Pass if 3 or more correct answers
    }
  };

  const resetGame = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setTimeLeft(15);
    setGameComplete(false);
    setShowResult(false);
    setIsAnswered(false);
  };

  const getScoreColor = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (gameComplete) {
    return (
      <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-xl">
        <div className="text-center">
          <Trophy className={`w-16 h-16 mx-auto mb-4 ${getScoreColor()}`} />
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Quiz Complete!</h3>
          <div className={`text-4xl font-bold mb-4 ${getScoreColor()}`}>
            {score}/{questions.length}
          </div>
          <p className="text-gray-600 mb-6">
            {score >= 4 ? "Excellent! You're a cultural expert!" :
             score >= 3 ? "Good job! You know your cultures well!" :
             "Keep learning about different cultures!"}
          </p>
          <button
            onClick={resetGame}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Play Again
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-xl">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Cultural Quiz Race</h3>
        <p className="text-gray-600">Test your knowledge of world cultures!</p>
      </div>

      {/* Progress and Timer */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2">
          <Globe className="w-5 h-5 text-blue-600" />
          <span className="text-sm font-medium text-gray-700">
            Question {currentQuestion + 1}/{questions.length}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Clock className={`w-5 h-5 ${timeLeft <= 5 ? 'text-red-500' : 'text-blue-600'}`} />
          <span className={`text-sm font-bold ${timeLeft <= 5 ? 'text-red-500' : 'text-gray-700'}`}>
            {timeLeft}s
          </span>
        </div>
        <div className="text-sm font-medium text-gray-700">
          Score: {score}/{questions.length}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
        <div 
          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
        ></div>
      </div>

      {/* Question */}
      <div className="mb-6">
        <div className="text-xs text-blue-600 font-medium mb-2">{question.category}</div>
        <h4 className="text-lg font-semibold text-gray-800 mb-4">{question.question}</h4>
        
        <div className="space-y-3">
          {question.options.map((option, index) => {
            let buttonClass = "w-full p-4 text-left rounded-lg border-2 transition-all ";
            
            if (showResult) {
              if (index === question.correct) {
                buttonClass += "border-green-500 bg-green-100 text-green-800";
              } else if (index === selectedAnswer && index !== question.correct) {
                buttonClass += "border-red-500 bg-red-100 text-red-800";
              } else {
                buttonClass += "border-gray-300 bg-gray-50 text-gray-600";
              }
            } else {
              buttonClass += "border-gray-300 bg-white hover:border-blue-400 hover:bg-blue-50 cursor-pointer";
            }
            
            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={isAnswered}
                className={buttonClass}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {showResult && index === question.correct && (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  )}
                  {showResult && index === selectedAnswer && index !== question.correct && (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Timer Bar */}
      <div className="w-full bg-gray-200 rounded-full h-1">
        <div 
          className={`h-1 rounded-full transition-all duration-1000 ${
            timeLeft <= 5 ? 'bg-red-500' : 'bg-blue-600'
          }`}
          style={{ width: `${(timeLeft / 15) * 100}%` }}
        ></div>
      </div>
    </div>
  );
};

export default CulturalQuizGame;