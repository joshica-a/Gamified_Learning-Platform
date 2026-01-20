import React, { useState } from 'react';
import { Square, Triangle, Circle, Play, RotateCcw, CheckCircle, XCircle } from 'lucide-react';

interface BridgeBuilderGameProps {
  onComplete: (success: boolean) => void;
}

const BridgeBuilderGame: React.FC<BridgeBuilderGameProps> = ({ onComplete }) => {
  const [bridgeBlocks, setBridgeBlocks] = useState<string[]>(Array(8).fill(''));
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<'none' | 'success' | 'failure'>('none');
  const [isTestingBridge, setIsTestingBridge] = useState(false);

  const blockTypes = [
    { name: 'Wood', icon: Square, color: 'bg-yellow-600', strength: 1 },
    { name: 'Steel', icon: Triangle, color: 'bg-gray-600', strength: 3 },
    { name: 'Concrete', icon: Circle, color: 'bg-gray-800', strength: 2 }
  ];

  const placeBlock = (position: number) => {
    if (selectedBlock && !isTestingBridge) {
      const newBridge = [...bridgeBlocks];
      newBridge[position] = selectedBlock;
      setBridgeBlocks(newBridge);
      setTestResult('none');
    }
  };

  const removeBlock = (position: number) => {
    if (!isTestingBridge) {
      const newBridge = [...bridgeBlocks];
      newBridge[position] = '';
      setBridgeBlocks(newBridge);
      setTestResult('none');
    }
  };

  const calculateBridgeStrength = () => {
    const filledBlocks = bridgeBlocks.filter(block => block !== '');
    if (filledBlocks.length < 6) return 0; // Need at least 6 blocks for a complete bridge
    
    let totalStrength = 0;
    bridgeBlocks.forEach(block => {
      if (block) {
        const blockType = blockTypes.find(b => b.name === block);
        totalStrength += blockType?.strength || 0;
      }
    });
    
    return totalStrength;
  };

  const testBridge = async () => {
    setIsTestingBridge(true);
    
    // Simulate testing animation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const strength = calculateBridgeStrength();
    const requiredStrength = 12; // Minimum strength needed
    
    if (strength >= requiredStrength) {
      setTestResult('success');
      onComplete(true);
    } else {
      setTestResult('failure');
    }
    
    setIsTestingBridge(false);
  };

  const resetBridge = () => {
    setBridgeBlocks(Array(8).fill(''));
    setSelectedBlock(null);
    setTestResult('none');
    setIsTestingBridge(false);
  };

  const getBlockIcon = (blockName: string) => {
    const block = blockTypes.find(b => b.name === blockName);
    if (!block) return null;
    const IconComponent = block.icon;
    return <IconComponent className="w-6 h-6 text-white" />;
  };

  const getBlockColor = (blockName: string) => {
    const block = blockTypes.find(b => b.name === blockName);
    return block?.color || 'bg-gray-300';
  };

  return (
    <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-xl">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Bridge Builder Challenge</h3>
        <p className="text-gray-600">Build a bridge strong enough to support a heavy cart</p>
      </div>

      {/* Block Selection */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-800 mb-3">Select Building Material:</h4>
        <div className="flex justify-center space-x-4">
          {blockTypes.map((block) => (
            <button
              key={block.name}
              onClick={() => setSelectedBlock(block.name)}
              disabled={isTestingBridge}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedBlock === block.name
                  ? 'border-orange-500 bg-orange-100'
                  : 'border-gray-300 bg-white hover:border-orange-300'
              } ${isTestingBridge ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className={`w-8 h-8 ${block.color} rounded flex items-center justify-center mb-2 mx-auto`}>
                <block.icon className="w-5 h-5 text-white" />
              </div>
              <div className="text-sm font-medium">{block.name}</div>
              <div className="text-xs text-gray-500">Strength: {block.strength}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Bridge Construction Area */}
      <div className="mb-6">
        <div className="flex justify-center">
          <div className="relative">
            {/* Left cliff */}
            <div className="absolute left-0 top-8 w-16 h-16 bg-green-600 rounded-l-lg"></div>
            
            {/* Bridge spans */}
            <div className="flex mx-16">
              {bridgeBlocks.map((block, index) => (
                <div
                  key={index}
                  onClick={() => block ? removeBlock(index) : placeBlock(index)}
                  className={`w-12 h-12 border-2 border-dashed border-gray-400 cursor-pointer hover:border-orange-400 transition-colors flex items-center justify-center ${
                    block ? getBlockColor(block) : 'bg-sky-200'
                  } ${isTestingBridge ? 'cursor-not-allowed' : ''}`}
                >
                  {block && getBlockIcon(block)}
                </div>
              ))}
            </div>
            
            {/* Right cliff */}
            <div className="absolute right-0 top-8 w-16 h-16 bg-green-600 rounded-r-lg"></div>
            
            {/* Cart (appears during testing) */}
            {isTestingBridge && (
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-2xl animate-bounce">
                🛒
              </div>
            )}
          </div>
        </div>
        
        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">
            Bridge Strength: {calculateBridgeStrength()}/12 (Required: 12)
          </p>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex justify-center space-x-4 mb-6">
        <button
          onClick={testBridge}
          disabled={bridgeBlocks.filter(b => b !== '').length < 6 || isTestingBridge}
          className="flex items-center space-x-2 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Play className="w-4 h-4" />
          <span>{isTestingBridge ? 'Testing...' : 'Test Bridge'}</span>
        </button>
        
        <button
          onClick={resetBridge}
          disabled={isTestingBridge}
          className="flex items-center space-x-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

      {/* Test Results */}
      {testResult === 'success' && (
        <div className="text-center p-6 bg-green-100 rounded-lg">
          <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
          <h3 className="text-xl font-bold text-green-800 mb-2">Bridge Test Successful!</h3>
          <p className="text-green-700">Your bridge is strong enough to support the cart!</p>
        </div>
      )}

      {testResult === 'failure' && (
        <div className="text-center p-6 bg-red-100 rounded-lg">
          <XCircle className="w-12 h-12 text-red-600 mx-auto mb-3" />
          <h3 className="text-xl font-bold text-red-800 mb-2">Bridge Collapsed!</h3>
          <p className="text-red-700">Your bridge needs stronger materials. Try using more steel blocks!</p>
        </div>
      )}
    </div>
  );
};

export default BridgeBuilderGame;