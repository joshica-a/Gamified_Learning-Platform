import React, { useState, useEffect } from 'react';
import { Palette, RotateCcw, CheckCircle, Shapes } from 'lucide-react';

interface GeometryArtistGameProps {
  onComplete: (success: boolean) => void;
}

const GeometryArtistGame: React.FC<GeometryArtistGameProps> = ({ onComplete }) => {
  const [selectedShape, setSelectedShape] = useState<string>('triangle');
  const [selectedColor, setSelectedColor] = useState<string>('blue');
  const [canvas, setCanvas] = useState<Array<{shape: string, color: string, x: number, y: number, rotation: number}>>([]);
  const [currentPattern, setCurrentPattern] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);

  const shapes = [
    { name: 'triangle', display: '△' },
    { name: 'square', display: '□' },
    { name: 'circle', display: '○' },
    { name: 'hexagon', display: '⬡' }
  ];

  const colors = [
    { name: 'blue', value: 'text-blue-500' },
    { name: 'red', value: 'text-red-500' },
    { name: 'green', value: 'text-green-500' },
    { name: 'purple', value: 'text-purple-500' },
    { name: 'yellow', value: 'text-yellow-500' },
    { name: 'pink', value: 'text-pink-500' }
  ];

  const patterns = [
    {
      name: 'Rainbow Circle',
      description: 'Create a circle pattern using different colored shapes',
      target: 8,
      check: (canvas: any[]) => canvas.length >= 8 && new Set(canvas.map(s => s.color)).size >= 4
    },
    {
      name: 'Symmetric Design',
      description: 'Create a symmetric pattern with at least 6 shapes',
      target: 6,
      check: (canvas: any[]) => canvas.length >= 6 && new Set(canvas.map(s => s.shape)).size >= 2
    },
    {
      name: 'Geometric Mandala',
      description: 'Use all 4 shape types in your artistic creation',
      target: 12,
      check: (canvas: any[]) => canvas.length >= 8 && new Set(canvas.map(s => s.shape)).size === 4
    }
  ];

  const addShapeToCanvas = (x: number, y: number) => {
    if (gameComplete) return;
    
    const newShape = {
      shape: selectedShape,
      color: selectedColor,
      x: x,
      y: y,
      rotation: Math.random() * 360
    };
    
    const newCanvas = [...canvas, newShape];
    setCanvas(newCanvas);
    
    // Check if pattern is complete
    if (patterns[currentPattern].check(newCanvas)) {
      if (currentPattern < patterns.length - 1) {
        setTimeout(() => {
          setCurrentPattern(currentPattern + 1);
          setCanvas([]);
        }, 2000);
      } else {
        setGameComplete(true);
        onComplete(true);
      }
    }
  };

  const clearCanvas = () => {
    setCanvas([]);
  };

  const resetGame = () => {
    setCanvas([]);
    setCurrentPattern(0);
    setGameComplete(false);
  };

  const getShapeDisplay = (shapeName: string) => {
    const shape = shapes.find(s => s.name === shapeName);
    return shape?.display || '○';
  };

  const getColorClass = (colorName: string) => {
    const color = colors.find(c => c.name === colorName);
    return color?.value || 'text-gray-500';
  };

  if (gameComplete) {
    return (
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl">
        <div className="text-center">
          <Palette className="w-16 h-16 text-purple-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Artistic Masterpiece!</h3>
          <p className="text-gray-600 mb-6">You've mastered geometric transformations and created beautiful art!</p>
          <button
            onClick={resetGame}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Create New Art
          </button>
        </div>
      </div>
    );
  }

  const currentPatternInfo = patterns[currentPattern];

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Geometry Artist</h3>
        <p className="text-gray-600">Create beautiful patterns using geometric shapes</p>
      </div>

      {/* Current Pattern Challenge */}
      <div className="mb-6 p-4 bg-white rounded-lg">
        <h4 className="font-semibold text-gray-800 mb-2 flex items-center space-x-2">
          <Shapes className="w-5 h-5" />
          <span>Pattern {currentPattern + 1}: {currentPatternInfo.name}</span>
        </h4>
        <p className="text-sm text-gray-600 mb-2">{currentPatternInfo.description}</p>
        <div className="text-sm text-purple-600">
          Progress: {canvas.length}/{currentPatternInfo.target} shapes
        </div>
      </div>

      {/* Shape Selection */}
      <div className="mb-4">
        <h4 className="font-semibold text-gray-800 mb-2">Select Shape:</h4>
        <div className="flex justify-center space-x-2">
          {shapes.map((shape) => (
            <button
              key={shape.name}
              onClick={() => setSelectedShape(shape.name)}
              className={`w-12 h-12 rounded-lg border-2 transition-all flex items-center justify-center text-2xl ${
                selectedShape === shape.name
                  ? 'border-purple-500 bg-purple-100'
                  : 'border-gray-300 bg-white hover:border-purple-300'
              }`}
            >
              {shape.display}
            </button>
          ))}
        </div>
      </div>

      {/* Color Selection */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-800 mb-2">Select Color:</h4>
        <div className="flex justify-center space-x-2">
          {colors.map((color) => (
            <button
              key={color.name}
              onClick={() => setSelectedColor(color.name)}
              className={`w-8 h-8 rounded-full border-2 transition-all ${
                selectedColor === color.name
                  ? 'border-gray-800 scale-110'
                  : 'border-gray-300 hover:scale-105'
              } ${color.value.replace('text-', 'bg-')}`}
            >
            </button>
          ))}
        </div>
      </div>

      {/* Canvas */}
      <div className="mb-6">
        <div 
          className="relative w-full h-64 bg-white rounded-lg border-2 border-dashed border-gray-300 cursor-crosshair overflow-hidden"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            addShapeToCanvas(x, y);
          }}
        >
          {canvas.map((shape, index) => (
            <div
              key={index}
              className={`absolute text-2xl ${getColorClass(shape.color)} transition-all duration-300`}
              style={{
                left: `${shape.x}%`,
                top: `${shape.y}%`,
                transform: `translate(-50%, -50%) rotate(${shape.rotation}deg)`,
                animation: `fadeIn 0.5s ease-in-out`
              }}
            >
              {getShapeDisplay(shape.shape)}
            </div>
          ))}
          {canvas.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
              Click anywhere to place shapes
            </div>
          )}
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={clearCanvas}
          className="flex items-center space-x-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Clear Canvas</span>
        </button>
      </div>

      {/* Pattern Complete Notification */}
      {patterns[currentPattern].check(canvas) && !gameComplete && (
        <div className="mt-6 text-center p-4 bg-green-100 rounded-lg">
          <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <h4 className="font-bold text-green-800">Pattern Complete!</h4>
          <p className="text-green-700 text-sm">Moving to next challenge...</p>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translate(-50%, -50%) scale(0) rotate(0deg); }
          to { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(var(--rotation)); }
        }
      `}</style>
    </div>
  );
};

export default GeometryArtistGame;