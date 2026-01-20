import React, { useState, useEffect } from 'react';
import { Search, CheckCircle, RotateCcw, ArrowUp, ArrowDown } from 'lucide-react';

interface Clue {
  id: number;
  text: string;
  priority: number;
  category: string;
}

interface AlgorithmSortingGameProps {
  onComplete: (success: boolean) => void;
}

const AlgorithmSortingGame: React.FC<AlgorithmSortingGameProps> = ({ onComplete }) => {
  const [clues, setClues] = useState<Clue[]>([]);
  const [sortedClues, setSortedClues] = useState<Clue[]>([]);
  const [gameComplete, setGameComplete] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const mysteryClues: Clue[] = [
    { id: 1, text: "Footprints found at the scene", priority: 1, category: "Physical Evidence" },
    { id: 2, text: "Witness saw suspicious person at 9 PM", priority: 2, category: "Witness Account" },
    { id: 3, text: "Security camera footage from 8:45 PM", priority: 3, category: "Digital Evidence" },
    { id: 4, text: "Fingerprints on the door handle", priority: 4, category: "Physical Evidence" },
    { id: 5, text: "Missing item: Golden statue", priority: 5, category: "Crime Details" },
    { id: 6, text: "Alarm system disabled at 8:30 PM", priority: 6, category: "Digital Evidence" }
  ];

  useEffect(() => {
    // Shuffle clues initially
    const shuffled = [...mysteryClues].sort(() => Math.random() - 0.5);
    setClues(shuffled);
    setSortedClues([]);
  }, []);

  const moveClue = (clue: Clue, direction: 'up' | 'down') => {
    const currentIndex = sortedClues.findIndex(c => c.id === clue.id);
    if (currentIndex === -1) return;

    const newSorted = [...sortedClues];
    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    
    if (newIndex >= 0 && newIndex < sortedClues.length) {
      [newSorted[currentIndex], newSorted[newIndex]] = [newSorted[newIndex], newSorted[currentIndex]];
      setSortedClues(newSorted);
    }
  };

  const addClueToSorted = (clue: Clue) => {
    if (!sortedClues.find(c => c.id === clue.id)) {
      setSortedClues([...sortedClues, clue]);
      setClues(clues.filter(c => c.id !== clue.id));
    }
  };

  const removeClueFromSorted = (clue: Clue) => {
    setSortedClues(sortedClues.filter(c => c.id !== clue.id));
    setClues([...clues, clue]);
  };

  const checkSolution = () => {
    if (sortedClues.length !== mysteryClues.length) return;

    const isCorrect = sortedClues.every((clue, index) => clue.priority === index + 1);
    
    if (isCorrect) {
      setGameComplete(true);
      onComplete(true);
    } else {
      setAttempts(attempts + 1);
    }
  };

  const resetGame = () => {
    const shuffled = [...mysteryClues].sort(() => Math.random() - 0.5);
    setClues(shuffled);
    setSortedClues([]);
    setGameComplete(false);
    setAttempts(0);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Physical Evidence': return 'bg-red-100 text-red-800 border-red-300';
      case 'Witness Account': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Digital Evidence': return 'bg-green-100 text-green-800 border-green-300';
      case 'Crime Details': return 'bg-purple-100 text-purple-800 border-purple-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Mystery Detective</h3>
        <p className="text-gray-600">Sort the clues in chronological order to solve the case</p>
      </div>

      {gameComplete ? (
        <div className="text-center p-6 bg-green-100 rounded-lg">
          <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-green-800 mb-2">Case Solved!</h3>
          <p className="text-green-700 mb-4">You've successfully organized the evidence chronologically!</p>
          <button
            onClick={resetGame}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Solve Another Case
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Available Clues */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center space-x-2">
              <Search className="w-5 h-5" />
              <span>Available Clues</span>
            </h4>
            <div className="space-y-2 min-h-[300px] p-3 bg-white rounded-lg border-2 border-dashed border-gray-300">
              {clues.map((clue) => (
                <div
                  key={clue.id}
                  onClick={() => addClueToSorted(clue)}
                  className={`p-3 rounded-lg border cursor-pointer hover:shadow-md transition-all ${getCategoryColor(clue.category)}`}
                >
                  <div className="text-sm font-medium mb-1">{clue.category}</div>
                  <div className="text-sm">{clue.text}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Sorted Timeline */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Timeline (Chronological Order)</h4>
            <div className="space-y-2 min-h-[300px] p-3 bg-white rounded-lg border-2 border-dashed border-blue-300">
              {sortedClues.map((clue, index) => (
                <div
                  key={clue.id}
                  className={`p-3 rounded-lg border ${getCategoryColor(clue.category)} relative`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="text-xs font-medium mb-1">#{index + 1} - {clue.category}</div>
                      <div className="text-sm">{clue.text}</div>
                    </div>
                    <div className="flex flex-col space-y-1 ml-2">
                      <button
                        onClick={() => moveClue(clue, 'up')}
                        disabled={index === 0}
                        className="p-1 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => moveClue(clue, 'down')}
                        disabled={index === sortedClues.length - 1}
                        className="p-1 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => removeClueFromSorted(clue)}
                        className="p-1 bg-red-500 text-white rounded hover:bg-red-600 text-xs"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {!gameComplete && (
        <div className="flex justify-center space-x-4 mt-6">
          <button
            onClick={checkSolution}
            disabled={sortedClues.length !== mysteryClues.length}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Solve Case
          </button>
          <button
            onClick={resetGame}
            className="flex items-center space-x-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>
      )}

      {attempts > 0 && !gameComplete && (
        <div className="text-center mt-4 text-gray-600">
          <p>Attempts: {attempts}</p>
          <p className="text-sm">Hint: Think about the timeline - what happened first?</p>
        </div>
      )}
    </div>
  );
};

export default AlgorithmSortingGame;