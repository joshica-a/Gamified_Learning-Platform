import React, { useState, useEffect } from 'react';
import { Droplets, CheckCircle, XCircle, RotateCcw } from 'lucide-react';

interface WaterFilterGameProps {
  onComplete: (success: boolean) => void;
}

const WaterFilterGame: React.FC<WaterFilterGameProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [waterQuality, setWaterQuality] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

  const filterSteps = [
    { name: 'Coarse Filter', removes: 'Large debris', quality: 25 },
    { name: 'Sand Filter', removes: 'Small particles', quality: 50 },
    { name: 'Carbon Filter', removes: 'Chemicals & odors', quality: 75 },
    { name: 'UV Sterilizer', removes: 'Bacteria & viruses', quality: 100 }
  ];

  const availableFilters = ['Coarse Filter', 'Sand Filter', 'Carbon Filter', 'UV Sterilizer', 'Wrong Filter'];

  const handleFilterSelect = (filter: string) => {
    setSelectedFilter(filter);
    
    if (filter === filterSteps[currentStep].name) {
      setWaterQuality(filterSteps[currentStep].quality);
      if (currentStep === filterSteps.length - 1) {
        setGameComplete(true);
        onComplete(true);
      } else {
        setTimeout(() => {
          setCurrentStep(currentStep + 1);
          setSelectedFilter(null);
        }, 1500);
      }
    } else {
      setTimeout(() => {
        setSelectedFilter(null);
      }, 1000);
    }
  };

  const resetGame = () => {
    setCurrentStep(0);
    setWaterQuality(0);
    setGameComplete(false);
    setSelectedFilter(null);
  };

  return (
    <div className="bg-gradient-to-b from-blue-50 to-green-50 p-6 rounded-xl">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Water Filtration Challenge</h3>
        <p className="text-gray-600">Select the correct filters in order to clean the polluted water</p>
      </div>

      {/* Water Tank Visualization */}
      <div className="flex justify-center mb-6">
        <div className="relative">
          <div className="w-32 h-48 border-4 border-gray-400 rounded-lg bg-gradient-to-b from-transparent to-gray-200 relative overflow-hidden">
            <div 
              className={`absolute bottom-0 w-full transition-all duration-1000 ${
                waterQuality === 0 ? 'bg-yellow-600 h-full' :
                waterQuality === 25 ? 'bg-yellow-500 h-3/4' :
                waterQuality === 50 ? 'bg-blue-300 h-3/4' :
                waterQuality === 75 ? 'bg-blue-400 h-3/4' :
                'bg-blue-500 h-3/4'
              }`}
            >
              <Droplets className="w-6 h-6 text-white absolute top-2 left-1/2 transform -translate-x-1/2" />
            </div>
          </div>
          <div className="text-center mt-2">
            <span className="text-sm font-medium">Quality: {waterQuality}%</span>
          </div>
        </div>
      </div>

      {/* Current Step */}
      {!gameComplete && (
        <div className="mb-6 p-4 bg-white rounded-lg shadow-sm">
          <h4 className="font-semibold text-gray-800 mb-2">
            Step {currentStep + 1}: Remove {filterSteps[currentStep].removes}
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {availableFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => handleFilterSelect(filter)}
                disabled={selectedFilter !== null}
                className={`p-3 rounded-lg border-2 transition-all ${
                  selectedFilter === filter
                    ? filter === filterSteps[currentStep].name
                      ? 'border-green-500 bg-green-100 text-green-800'
                      : 'border-red-500 bg-red-100 text-red-800'
                    : 'border-gray-300 bg-white hover:border-blue-400 hover:bg-blue-50'
                } ${selectedFilter !== null ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
              >
                <div className="flex items-center justify-center space-x-2">
                  {selectedFilter === filter && (
                    filter === filterSteps[currentStep].name ? 
                    <CheckCircle className="w-4 h-4" /> : 
                    <XCircle className="w-4 h-4" />
                  )}
                  <span className="text-sm font-medium">{filter}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Game Complete */}
      {gameComplete && (
        <div className="text-center p-6 bg-green-100 rounded-lg">
          <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
          <h3 className="text-xl font-bold text-green-800 mb-2">Water Successfully Cleaned!</h3>
          <p className="text-green-700 mb-4">You've learned the proper sequence for water filtration.</p>
          <button
            onClick={resetGame}
            className="flex items-center space-x-2 mx-auto px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default WaterFilterGame;