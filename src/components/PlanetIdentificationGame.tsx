import React, { useState, useEffect } from 'react';
import { Star, CheckCircle, XCircle, RotateCcw, Telescope } from 'lucide-react';

interface Planet {
  name: string;
  color: string;
  size: string;
  distance: string;
  facts: string[];
}

interface PlanetIdentificationGameProps {
  onComplete: (success: boolean) => void;
}

const PlanetIdentificationGame: React.FC<PlanetIdentificationGameProps> = ({ onComplete }) => {
  const [currentPlanet, setCurrentPlanet] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const planets: Planet[] = [
    {
      name: 'Mars',
      color: 'bg-red-500',
      size: 'w-16 h-16',
      distance: '4th from Sun',
      facts: ['Red planet', 'Has two moons', 'Iron oxide surface']
    },
    {
      name: 'Jupiter',
      color: 'bg-orange-400',
      size: 'w-24 h-24',
      distance: '5th from Sun',
      facts: ['Largest planet', 'Gas giant', 'Great Red Spot']
    },
    {
      name: 'Saturn',
      color: 'bg-yellow-300',
      size: 'w-20 h-20',
      distance: '6th from Sun',
      facts: ['Has rings', 'Gas giant', 'Less dense than water']
    },
    {
      name: 'Venus',
      color: 'bg-yellow-500',
      size: 'w-14 h-14',
      distance: '2nd from Sun',
      facts: ['Hottest planet', 'Thick atmosphere', 'Backwards rotation']
    }
  ];

  const options = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'];

  const handleAnswerSelect = (answer: string) => {
    if (showResult) return;
    
    setSelectedAnswer(answer);
    setShowResult(true);
    
    if (answer === planets[currentPlanet].name) {
      setScore(score + 1);
    }
    
    setTimeout(() => {
      if (currentPlanet < planets.length - 1) {
        setCurrentPlanet(currentPlanet + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setGameComplete(true);
        onComplete(score + (answer === planets[currentPlanet].name ? 1 : 0) >= 3);
      }
    }, 2000);
  };

  const resetGame = () => {
    setCurrentPlanet(0);
    setSelectedAnswer(null);
    setScore(0);
    setGameComplete(false);
    setShowResult(false);
  };

  if (gameComplete) {
    return (
      <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-xl">
        <div className="text-center">
          <Telescope className="w-16 h-16 text-purple-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Observation Complete!</h3>
          <div className="text-4xl font-bold text-purple-600 mb-4">{score}/{planets.length}</div>
          <p className="text-gray-600 mb-6">
            {score >= 3 ? "Excellent astronomical skills!" : "Keep studying the solar system!"}
          </p>
          <button
            onClick={resetGame}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Observe Again
          </button>
        </div>
      </div>
    );
  }

  const planet = planets[currentPlanet];

  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-xl">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Planet Identification</h3>
        <p className="text-gray-600">Use your telescope to identify the planets</p>
      </div>

      {/* Progress */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2">
          <Star className="w-5 h-5 text-purple-600" />
          <span className="text-sm font-medium text-gray-700">
            Planet {currentPlanet + 1}/{planets.length}
          </span>
        </div>
        <div className="text-sm font-medium text-gray-700">
          Score: {score}/{planets.length}
        </div>
      </div>

      {/* Planet Display */}
      <div className="flex justify-center mb-6">
        <div className="relative bg-black rounded-full p-8 w-48 h-48 flex items-center justify-center">
          <div className={`${planet.color} ${planet.size} rounded-full relative`}>
            {planet.name === 'Saturn' && (
              <div className="absolute inset-0 border-4 border-yellow-200 rounded-full scale-150 opacity-60"></div>
            )}
          </div>
          <div className="absolute top-2 left-2">
            <Telescope className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {/* Planet Facts */}
      <div className="mb-6 p-4 bg-white rounded-lg">
        <h4 className="font-semibold text-gray-800 mb-2">Observations:</h4>
        <ul className="space-y-1 text-sm text-gray-600">
          {planet.facts.map((fact, index) => (
            <li key={index} className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span>{fact}</span>
            </li>
          ))}
          <li className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
            <span>Distance: {planet.distance}</span>
          </li>
        </ul>
      </div>

      {/* Answer Options */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {options.map((option) => {
          let buttonClass = "p-3 rounded-lg border-2 transition-all text-center ";
          
          if (showResult) {
            if (option === planet.name) {
              buttonClass += "border-green-500 bg-green-100 text-green-800";
            } else if (option === selectedAnswer && option !== planet.name) {
              buttonClass += "border-red-500 bg-red-100 text-red-800";
            } else {
              buttonClass += "border-gray-300 bg-gray-50 text-gray-600";
            }
          } else {
            buttonClass += "border-gray-300 bg-white hover:border-purple-400 hover:bg-purple-50 cursor-pointer";
          }
          
          return (
            <button
              key={option}
              onClick={() => handleAnswerSelect(option)}
              disabled={showResult}
              className={buttonClass}
            >
              <div className="flex items-center justify-center space-x-2">
                <span className="font-medium">{option}</span>
                {showResult && option === planet.name && (
                  <CheckCircle className="w-4 h-4 text-green-600" />
                )}
                {showResult && option === selectedAnswer && option !== planet.name && (
                  <XCircle className="w-4 h-4 text-red-600" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PlanetIdentificationGame;