import React, { useState, useEffect } from 'react';
import { Key, CheckCircle, XCircle, RotateCcw } from 'lucide-react';

interface PrimeNumberGameProps {
  onComplete: (success: boolean) => void;
}

const PrimeNumberGame: React.FC<PrimeNumberGameProps> = ({ onComplete }) => {
  const [currentSequence, setCurrentSequence] = useState<number[]>([]);
  const [availableNumbers, setAvailableNumbers] = useState<number[]>([]);
  const [targetSequence] = useState<number[]>([2, 3, 5, 7, 11]);
  const [gameComplete, setGameComplete] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    // Generate available numbers (mix of primes and non-primes)
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
    setAvailableNumbers(numbers.sort(() => Math.random() - 0.5));
  }, []);

  const isPrime = (num: number): boolean => {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false;
    }
    return true;
  };

  const addToSequence = (number: number) => {
    if (currentSequence.length < 5 && !gameComplete) {
      const newSequence = [...currentSequence, number];
      setCurrentSequence(newSequence);
      
      // Check if sequence is correct so far
      const isCorrectSoFar = newSequence.every((num, index) => num === targetSequence[index]);
      
      if (newSequence.length === 5) {
        if (isCorrectSoFar) {
          setGameComplete(true);
          onComplete(true);
        } else {
          setAttempts(attempts + 1);
          setTimeout(() => {
            setCurrentSequence([]);
          }, 2000);
        }
      }
    }
  };

  const removeFromSequence = (index: number) => {
    if (!gameComplete) {
      const newSequence = currentSequence.filter((_, i) => i !== index);
      setCurrentSequence(newSequence);
    }
  };

  const resetGame = () => {
    setCurrentSequence([]);
    setGameComplete(false);
    setShowHint(false);
    setAttempts(0);
  };

  const isSequenceCorrect = () => {
    return currentSequence.length === 5 && 
           currentSequence.every((num, index) => num === targetSequence[index]);
  };

  const isSequenceWrong = () => {
    return currentSequence.length === 5 && !isSequenceCorrect();
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-xl">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Pyramid Lock Challenge</h3>
        <p className="text-gray-600">Enter the first 5 prime numbers to unlock the ancient pyramid</p>
      </div>

      {/* Pyramid Visualization */}
      <div className="flex justify-center mb-6">
        <div className="relative">
          <div className="text-6xl mb-4">🏛️</div>
          <div className="flex justify-center space-x-2">
            {Array.from({ length: 5 }, (_, index) => (
              <div
                key={index}
                onClick={() => currentSequence[index] && removeFromSequence(index)}
                className={`w-12 h-12 border-2 rounded-lg flex items-center justify-center cursor-pointer transition-all ${
                  currentSequence[index]
                    ? gameComplete
                      ? 'border-green-500 bg-green-100 text-green-800'
                      : isSequenceWrong()
                      ? 'border-red-500 bg-red-100 text-red-800'
                      : 'border-purple-500 bg-purple-100 text-purple-800'
                    : 'border-gray-300 bg-white border-dashed'
                }`}
              >
                {currentSequence[index] && (
                  <span className="font-bold">{currentSequence[index]}</span>
                )}
              </div>
            ))}
          </div>
          {gameComplete && (
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <Key className="w-8 h-8 text-yellow-500 animate-bounce" />
            </div>
          )}
        </div>
      </div>

      {/* Available Numbers */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-800 mb-3 text-center">Select Numbers:</h4>
        <div className="grid grid-cols-5 gap-2 max-w-md mx-auto">
          {availableNumbers.map((number) => (
            <button
              key={number}
              onClick={() => addToSequence(number)}
              disabled={currentSequence.length >= 5 || gameComplete}
              className={`w-12 h-12 rounded-lg border-2 font-bold transition-all ${
                isPrime(number)
                  ? 'border-purple-400 bg-purple-100 text-purple-800 hover:bg-purple-200'
                  : 'border-gray-300 bg-gray-100 text-gray-600 hover:bg-gray-200'
              } ${
                currentSequence.length >= 5 || gameComplete
                  ? 'opacity-50 cursor-not-allowed'
                  : 'cursor-pointer'
              }`}
            >
              {number}
            </button>
          ))}
        </div>
      </div>

      {/* Hint Button */}
      {attempts > 1 && !gameComplete && (
        <div className="text-center mb-4">
          <button
            onClick={() => setShowHint(!showHint)}
            className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
          >
            {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>
        </div>
      )}

      {/* Hint */}
      {showHint && (
        <div className="mb-6 p-4 bg-yellow-100 rounded-lg">
          <p className="text-yellow-800 text-sm">
            <strong>Hint:</strong> Prime numbers are numbers greater than 1 that can only be divided by 1 and themselves. 
            The sequence starts with the smallest prime number.
          </p>
        </div>
      )}

      {/* Control Buttons */}
      <div className="flex justify-center space-x-4 mb-6">
        <button
          onClick={resetGame}
          className="flex items-center space-x-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

      {/* Results */}
      {gameComplete && (
        <div className="text-center p-6 bg-green-100 rounded-lg">
          <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
          <h3 className="text-xl font-bold text-green-800 mb-2">Pyramid Unlocked!</h3>
          <p className="text-green-700">You've mastered prime number sequences!</p>
        </div>
      )}

      {isSequenceWrong() && (
        <div className="text-center p-4 bg-red-100 rounded-lg">
          <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
          <h4 className="font-bold text-red-800">Incorrect Sequence</h4>
          <p className="text-red-700 text-sm">Try again! Remember: prime numbers can only be divided by 1 and themselves.</p>
        </div>
      )}

      {attempts > 0 && !gameComplete && currentSequence.length === 0 && (
        <div className="text-center text-gray-600">
          <p>Attempts: {attempts}</p>
        </div>
      )}
    </div>
  );
};

export default PrimeNumberGame;