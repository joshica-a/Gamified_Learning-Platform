import React, { useState } from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Play, RotateCcw, CheckCircle } from 'lucide-react';

interface RobotLogicGameProps {
  onComplete: (success: boolean) => void;
}

const RobotLogicGame: React.FC<RobotLogicGameProps> = ({ onComplete }) => {
  const [robotPosition, setRobotPosition] = useState({ x: 0, y: 0 });
  const [commands, setCommands] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);
  
  const targetPosition = { x: 4, y: 4 };
  const obstacles = [{ x: 2, y: 1 }, { x: 1, y: 2 }, { x: 3, y: 3 }];
  
  const availableCommands = [
    { name: 'UP', icon: ArrowUp, color: 'bg-blue-500' },
    { name: 'DOWN', icon: ArrowDown, color: 'bg-blue-500' },
    { name: 'LEFT', icon: ArrowLeft, color: 'bg-green-500' },
    { name: 'RIGHT', icon: ArrowRight, color: 'bg-green-500' }
  ];

  const addCommand = (command: string) => {
    if (commands.length < 8 && !isRunning) {
      setCommands([...commands, command]);
    }
  };

  const removeCommand = (index: number) => {
    if (!isRunning) {
      setCommands(commands.filter((_, i) => i !== index));
    }
  };

  const executeCommands = async () => {
    setIsRunning(true);
    let currentPos = { x: 0, y: 0 };
    
    for (let i = 0; i < commands.length; i++) {
      const command = commands[i];
      let newPos = { ...currentPos };
      
      switch (command) {
        case 'UP':
          newPos.y = Math.max(0, currentPos.y - 1);
          break;
        case 'DOWN':
          newPos.y = Math.min(4, currentPos.y + 1);
          break;
        case 'LEFT':
          newPos.x = Math.max(0, currentPos.x - 1);
          break;
        case 'RIGHT':
          newPos.x = Math.min(4, currentPos.x + 1);
          break;
      }
      
      // Check for obstacles
      const hitObstacle = obstacles.some(obs => obs.x === newPos.x && obs.y === newPos.y);
      if (!hitObstacle) {
        currentPos = newPos;
        setRobotPosition(currentPos);
      }
      
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    // Check if reached target
    if (currentPos.x === targetPosition.x && currentPos.y === targetPosition.y) {
      setGameComplete(true);
      onComplete(true);
    }
    
    setIsRunning(false);
  };

  const resetGame = () => {
    setRobotPosition({ x: 0, y: 0 });
    setCommands([]);
    setGameComplete(false);
    setIsRunning(false);
  };

  const renderGrid = () => {
    const grid = [];
    for (let y = 0; y < 5; y++) {
      for (let x = 0; x < 5; x++) {
        const isRobot = robotPosition.x === x && robotPosition.y === y;
        const isTarget = targetPosition.x === x && targetPosition.y === y;
        const isObstacle = obstacles.some(obs => obs.x === x && obs.y === y);
        
        grid.push(
          <div
            key={`${x}-${y}`}
            className={`w-12 h-12 border border-gray-300 flex items-center justify-center text-lg ${
              isRobot ? 'bg-blue-500 text-white' :
              isTarget ? 'bg-green-500 text-white' :
              isObstacle ? 'bg-red-500 text-white' :
              'bg-white'
            }`}
          >
            {isRobot && '🤖'}
            {isTarget && '🎯'}
            {isObstacle && '🚧'}
          </div>
        );
      }
    }
    return grid;
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Robot Navigation Challenge</h3>
        <p className="text-gray-600">Program the robot to reach the target while avoiding obstacles</p>
      </div>

      {/* Game Grid */}
      <div className="flex justify-center mb-6">
        <div className="grid grid-cols-5 gap-1 p-4 bg-white rounded-lg shadow-sm">
          {renderGrid()}
        </div>
      </div>

      {/* Command Palette */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-800 mb-3">Available Commands:</h4>
        <div className="flex justify-center space-x-2 mb-4">
          {availableCommands.map((cmd) => (
            <button
              key={cmd.name}
              onClick={() => addCommand(cmd.name)}
              disabled={isRunning || commands.length >= 8}
              className={`p-3 rounded-lg text-white ${cmd.color} hover:opacity-80 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <cmd.icon className="w-5 h-5" />
            </button>
          ))}
        </div>
      </div>

      {/* Command Sequence */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-800 mb-3">Command Sequence ({commands.length}/8):</h4>
        <div className="flex flex-wrap gap-2 min-h-[60px] p-3 bg-white rounded-lg border-2 border-dashed border-gray-300">
          {commands.map((command, index) => {
            const cmd = availableCommands.find(c => c.name === command);
            return (
              <div
                key={index}
                onClick={() => removeCommand(index)}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-white cursor-pointer hover:opacity-80 ${cmd?.color}`}
              >
                {cmd && <cmd.icon className="w-4 h-4" />}
                <span className="text-sm">{command}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={executeCommands}
          disabled={commands.length === 0 || isRunning || gameComplete}
          className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Play className="w-4 h-4" />
          <span>{isRunning ? 'Running...' : 'Execute'}</span>
        </button>
        
        <button
          onClick={resetGame}
          disabled={isRunning}
          className="flex items-center space-x-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

      {/* Success Message */}
      {gameComplete && (
        <div className="mt-6 text-center p-6 bg-green-100 rounded-lg">
          <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
          <h3 className="text-xl font-bold text-green-800 mb-2">Mission Accomplished!</h3>
          <p className="text-green-700">You successfully programmed the robot to reach its destination!</p>
        </div>
      )}
    </div>
  );
};

export default RobotLogicGame;