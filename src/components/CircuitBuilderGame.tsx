import React, { useState } from 'react';
import { Zap, Lightbulb, Battery, CheckCircle, XCircle, RotateCcw } from 'lucide-react';

interface CircuitBuilderGameProps {
  onComplete: (success: boolean) => void;
}

const CircuitBuilderGame: React.FC<CircuitBuilderGameProps> = ({ onComplete }) => {
  const [circuitComponents, setCircuitComponents] = useState<string[]>(Array(12).fill(''));
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<'none' | 'success' | 'failure'>('none');
  const [isTestingCircuit, setIsTestingCircuit] = useState(false);
  const [lightsOn, setLightsOn] = useState<boolean[]>([false, false, false]);

  const components = [
    { name: 'Battery', icon: Battery, color: 'bg-yellow-500', required: 1 },
    { name: 'Wire', icon: Zap, color: 'bg-gray-600', required: 6 },
    { name: 'Bulb', icon: Lightbulb, color: 'bg-orange-400', required: 3 }
  ];

  const districts = ['Residential', 'Commercial', 'Industrial'];

  const placeComponent = (position: number) => {
    if (selectedComponent && !isTestingCircuit) {
      const newCircuit = [...circuitComponents];
      newCircuit[position] = selectedComponent;
      setCircuitComponents(newCircuit);
      setTestResult('none');
      setLightsOn([false, false, false]);
    }
  };

  const removeComponent = (position: number) => {
    if (!isTestingCircuit) {
      const newCircuit = [...circuitComponents];
      newCircuit[position] = '';
      setCircuitComponents(newCircuit);
      setTestResult('none');
      setLightsOn([false, false, false]);
    }
  };

  const validateCircuit = () => {
    const componentCounts = {
      Battery: circuitComponents.filter(c => c === 'Battery').length,
      Wire: circuitComponents.filter(c => c === 'Wire').length,
      Bulb: circuitComponents.filter(c => c === 'Bulb').length
    };

    // Check if we have the right components
    if (componentCounts.Battery !== 1) return false;
    if (componentCounts.Bulb !== 3) return false;
    if (componentCounts.Wire < 6) return false;

    // Check circuit continuity (simplified)
    const batteryPos = circuitComponents.findIndex(c => c === 'Battery');
    const bulbPositions = circuitComponents.map((c, i) => c === 'Bulb' ? i : -1).filter(i => i !== -1);
    
    // Simple validation: battery should be connected to bulbs via wires
    return batteryPos !== -1 && bulbPositions.length === 3;
  };

  const testCircuit = async () => {
    setIsTestingCircuit(true);
    
    // Simulate testing animation
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (validateCircuit()) {
      // Light up bulbs one by one
      for (let i = 0; i < 3; i++) {
        await new Promise(resolve => setTimeout(resolve, 500));
        setLightsOn(prev => {
          const newLights = [...prev];
          newLights[i] = true;
          return newLights;
        });
      }
      
      setTestResult('success');
      onComplete(true);
    } else {
      setTestResult('failure');
    }
    
    setIsTestingCircuit(false);
  };

  const resetCircuit = () => {
    setCircuitComponents(Array(12).fill(''));
    setSelectedComponent(null);
    setTestResult('none');
    setIsTestingCircuit(false);
    setLightsOn([false, false, false]);
  };

  const getComponentIcon = (componentName: string) => {
    const component = components.find(c => c.name === componentName);
    if (!component) return null;
    const IconComponent = component.icon;
    return <IconComponent className="w-5 h-5 text-white" />;
  };

  const getComponentColor = (componentName: string) => {
    const component = components.find(c => c.name === componentName);
    return component?.color || 'bg-gray-300';
  };

  return (
    <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-xl">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">City Power Grid</h3>
        <p className="text-gray-600">Build circuits to power all three districts of the city</p>
      </div>

      {/* Component Selection */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-800 mb-3">Select Components:</h4>
        <div className="flex justify-center space-x-4">
          {components.map((component) => (
            <button
              key={component.name}
              onClick={() => setSelectedComponent(component.name)}
              disabled={isTestingCircuit}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedComponent === component.name
                  ? 'border-orange-500 bg-orange-100'
                  : 'border-gray-300 bg-white hover:border-orange-300'
              } ${isTestingCircuit ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className={`w-8 h-8 ${component.color} rounded flex items-center justify-center mb-2 mx-auto`}>
                <component.icon className="w-5 h-5 text-white" />
              </div>
              <div className="text-sm font-medium">{component.name}</div>
              <div className="text-xs text-gray-500">Need: {component.required}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Circuit Grid */}
      <div className="mb-6">
        <div className="grid grid-cols-4 gap-2 max-w-md mx-auto p-4 bg-white rounded-lg shadow-sm">
          {circuitComponents.map((component, index) => (
            <div
              key={index}
              onClick={() => component ? removeComponent(index) : placeComponent(index)}
              className={`w-16 h-16 border-2 border-dashed border-gray-400 cursor-pointer hover:border-orange-400 transition-colors flex items-center justify-center ${
                component ? getComponentColor(component) : 'bg-gray-100'
              } ${isTestingCircuit ? 'cursor-not-allowed' : ''}`}
            >
              {component && getComponentIcon(component)}
            </div>
          ))}
        </div>
      </div>

      {/* City Districts */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-800 mb-3 text-center">City Districts</h4>
        <div className="flex justify-center space-x-6">
          {districts.map((district, index) => (
            <div key={district} className="text-center">
              <div className={`w-16 h-16 rounded-lg flex items-center justify-center mb-2 transition-all ${
                lightsOn[index] ? 'bg-yellow-400 shadow-lg' : 'bg-gray-300'
              }`}>
                <Lightbulb className={`w-8 h-8 ${lightsOn[index] ? 'text-white' : 'text-gray-500'}`} />
              </div>
              <div className="text-sm font-medium">{district}</div>
              <div className={`text-xs ${lightsOn[index] ? 'text-green-600' : 'text-gray-500'}`}>
                {lightsOn[index] ? 'Powered' : 'No Power'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex justify-center space-x-4 mb-6">
        <button
          onClick={testCircuit}
          disabled={circuitComponents.filter(c => c !== '').length < 8 || isTestingCircuit}
          className="flex items-center space-x-2 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Zap className="w-4 h-4" />
          <span>{isTestingCircuit ? 'Testing...' : 'Test Circuit'}</span>
        </button>
        
        <button
          onClick={resetCircuit}
          disabled={isTestingCircuit}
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
          <h3 className="text-xl font-bold text-green-800 mb-2">City Powered Successfully!</h3>
          <p className="text-green-700">All districts now have electricity!</p>
        </div>
      )}

      {testResult === 'failure' && (
        <div className="text-center p-6 bg-red-100 rounded-lg">
          <XCircle className="w-12 h-12 text-red-600 mx-auto mb-3" />
          <h3 className="text-xl font-bold text-red-800 mb-2">Circuit Failed!</h3>
          <p className="text-red-700">Check your connections. You need 1 battery, 3 bulbs, and enough wires!</p>
        </div>
      )}
    </div>
  );
};

export default CircuitBuilderGame;