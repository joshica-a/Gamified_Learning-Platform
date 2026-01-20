import React, { useState } from 'react';
import { Beaker, Code, Wrench, Calculator, Globe as Globe2, Star, Trophy, User, Home, Play } from 'lucide-react';
import WaterFilterGame from './components/WaterFilterGame';
import RobotLogicGame from './components/RobotLogicGame';
import BridgeBuilderGame from './components/BridgeBuilderGame';
import PrimeNumberGame from './components/PrimeNumberGame';
import CulturalQuizGame from './components/CulturalQuizGame';
import PlanetIdentificationGame from './components/PlanetIdentificationGame';
import AlgorithmSortingGame from './components/AlgorithmSortingGame';
import CircuitBuilderGame from './components/CircuitBuilderGame';
import GeometryArtistGame from './components/GeometryArtistGame';
import HistoricalTimelineGame from './components/HistoricalTimelineGame';

interface Mission {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  xp: number;
  duration: string;
  completed: boolean;
  gameComponent?: React.ComponentType<{ onComplete: (success: boolean) => void }>;
}

interface MissionCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  bgGradient: string;
  missions: Mission[];
  description: string;
}

const missionCategories: MissionCategory[] = [
  {
    id: 'science',
    name: 'Science Missions',
    icon: <Beaker className="w-8 h-8" />,
    color: 'text-green-600',
    bgGradient: 'from-green-400 to-emerald-600',
    description: 'Virtual lab experiments and ecosystem exploration',
    missions: [
      {
        id: 'water-filtration',
        title: 'Clean Polluted Water',
        description: 'Help the town by designing a water filtration system using chemistry principles',
        difficulty: 'Beginner',
        xp: 150,
        duration: '15 min',
        completed: false,
        gameComponent: WaterFilterGame
      },
      {
        id: 'planet-identification',
        title: 'Solar System Explorer',
        description: 'Identify planets and their characteristics through telescopic observations',
        difficulty: 'Intermediate',
        xp: 200,
        duration: '20 min',
        completed: true,
        gameComponent: PlanetIdentificationGame
      },
      {
        id: 'ecosystem-balance',
        title: 'Ecosystem Rescue',
        description: 'Restore balance to a disrupted forest ecosystem by understanding food chains',
        difficulty: 'Advanced',
        xp: 300,
        duration: '25 min',
        completed: false
      }
    ]
  },
  {
    id: 'technology',
    name: 'Technology Missions',
    icon: <Code className="w-8 h-8" />,
    color: 'text-blue-600',
    bgGradient: 'from-blue-400 to-cyan-600',
    description: 'Coding challenges with drag-and-drop programming',
    missions: [
      {
        id: 'robot-movement',
        title: 'Fix the Robot',
        description: 'Arrange code blocks to help the robot navigate through obstacles',
        difficulty: 'Beginner',
        xp: 120,
        duration: '12 min',
        completed: true,
        gameComponent: RobotLogicGame
      },
      {
        id: 'algorithm-sorting',
        title: 'Data Detective',
        description: 'Use sorting algorithms to organize clues and solve the mystery',
        difficulty: 'Intermediate',
        xp: 180,
        duration: '18 min',
        completed: false,
        gameComponent: AlgorithmSortingGame
      },
      {
        id: 'ai-trainer',
        title: 'Train Your AI Pet',
        description: 'Create decision trees to teach an AI pet new behaviors',
        difficulty: 'Advanced',
        xp: 250,
        duration: '22 min',
        completed: false
      }
    ]
  },
  {
    id: 'engineering',
    name: 'Engineering Missions',
    icon: <Wrench className="w-8 h-8" />,
    color: 'text-orange-600',
    bgGradient: 'from-orange-400 to-red-500',
    description: 'Build structures, circuits, and mechanical systems',
    missions: [
      {
        id: 'bridge-builder',
        title: 'Bridge Constructor',
        description: 'Design a bridge strong enough to carry heavy loads using physics principles',
        difficulty: 'Intermediate',
        xp: 220,
        duration: '25 min',
        completed: false,
        gameComponent: BridgeBuilderGame
      },
      {
        id: 'circuit-master',
        title: 'Light Up the City',
        description: 'Create electrical circuits to power different districts of a virtual city',
        difficulty: 'Beginner',
        xp: 140,
        duration: '16 min',
        completed: true,
        gameComponent: CircuitBuilderGame
      },
      {
        id: 'tower-challenge',
        title: 'Earthquake Tower',
        description: 'Build a skyscraper that can withstand seismic activity',
        difficulty: 'Advanced',
        xp: 320,
        duration: '30 min',
        completed: false
      }
    ]
  },
  {
    id: 'math',
    name: 'Math Missions',
    icon: <Calculator className="w-8 h-8" />,
    color: 'text-purple-600',
    bgGradient: 'from-purple-400 to-indigo-600',
    description: 'Number puzzles, geometry challenges, and logic riddles',
    missions: [
      {
        id: 'pyramid-door',
        title: 'Pyramid Escape',
        description: 'Unlock ancient doors using prime number sequences and mathematical patterns',
        difficulty: 'Intermediate',
        xp: 190,
        duration: '20 min',
        completed: false,
        gameComponent: PrimeNumberGame
      },
      {
        id: 'geometry-artist',
        title: 'Shape Symphony',
        description: 'Create beautiful art patterns using geometric transformations',
        difficulty: 'Beginner',
        xp: 130,
        duration: '14 min',
        completed: true,
        gameComponent: GeometryArtistGame
      },
      {
        id: 'treasure-coordinates',
        title: 'Coordinate Treasure Hunt',
        description: 'Use coordinate geometry to navigate and find hidden treasure',
        difficulty: 'Advanced',
        xp: 280,
        duration: '28 min',
        completed: false
      }
    ]
  },
  {
    id: 'social',
    name: 'Social Studies',
    icon: <Globe2 className="w-8 h-8" />,
    color: 'text-teal-600',
    bgGradient: 'from-teal-400 to-cyan-600',
    description: 'Cultural exploration and historical adventures',
    missions: [
      {
        id: 'cultural-quiz',
        title: 'World Cultures Quiz',
        description: 'Race against time to answer questions about different cultures around the world',
        difficulty: 'Beginner',
        xp: 160,
        duration: '10 min',
        completed: false,
        gameComponent: CulturalQuizGame
      },
      {
        id: 'historical-timeline',
        title: 'Timeline Detective',
        description: 'Arrange historical events in chronological order to solve mysteries',
        difficulty: 'Intermediate',
        xp: 210,
        duration: '18 min',
        completed: false,
        gameComponent: HistoricalTimelineGame
      },
      {
        id: 'geography-explorer',
        title: 'Geography Challenge',
        description: 'Navigate the world map and identify countries, capitals, and landmarks',
        difficulty: 'Advanced',
        xp: 290,
        duration: '25 min',
        completed: false
      }
    ]
  }
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);
  const [userXP, setUserXP] = useState(890);
  const [userLevel, setUserLevel] = useState(7);

  const getTotalMissions = () => {
    return missionCategories.reduce((total, category) => total + category.missions.length, 0);
  };

  const getCompletedMissions = () => {
    return missionCategories.reduce(
      (total, category) => total + category.missions.filter(m => m.completed).length,
      0
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleMissionComplete = (mission: Mission, success: boolean) => {
    if (success) {
      setUserXP(userXP + mission.xp);
      // Mark mission as completed
      const updatedCategories = missionCategories.map(category => ({
        ...category,
        missions: category.missions.map(m => 
          m.id === mission.id ? { ...m, completed: true } : m
        )
      }));
      // Update the mission data (in a real app, this would be saved to a database)
    }
    setSelectedMission(null);
  };

  // Mission Game View
  if (selectedMission) {
    const GameComponent = selectedMission.gameComponent;
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setSelectedMission(null)}
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Home className="w-5 h-5" />
                  <span>Back to Missions</span>
                </button>
                <div className="h-6 border-l border-gray-300"></div>
                <h1 className="text-2xl font-bold text-gray-900">{selectedMission.title}</h1>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span>{userXP} XP</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Trophy className="w-4 h-4 text-blue-500" />
                  <span>Level {userLevel}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6">
            <p className="text-lg text-gray-600 mb-2">{selectedMission.description}</p>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(selectedMission.difficulty)}`}>
                {selectedMission.difficulty}
              </span>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4" />
                <span>{selectedMission.xp} XP</span>
              </div>
              <span>{selectedMission.duration}</span>
            </div>
          </div>

          {GameComponent && (
            <GameComponent onComplete={(success) => handleMissionComplete(selectedMission, success)} />
          )}
        </div>
      </div>
    );
  }

  // Category Mission List View
  if (selectedCategory) {
    const category = missionCategories.find(c => c.id === selectedCategory)!;
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Home className="w-5 h-5" />
                  <span>Back to Dashboard</span>
                </button>
                <div className="h-6 border-l border-gray-300"></div>
                <div className="flex items-center space-x-2">
                  <div className={category.color}>{category.icon}</div>
                  <h1 className="text-2xl font-bold text-gray-900">{category.name}</h1>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span>{userXP} XP</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Trophy className="w-4 h-4 text-blue-500" />
                  <span>Level {userLevel}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <p className="text-lg text-gray-600">{category.description}</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {category.missions.map((mission) => (
              <div
                key={mission.id}
                className={`bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-l-4 ${
                  mission.completed ? 'border-green-500' : 'border-gray-300'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">{mission.title}</h3>
                  {mission.completed && (
                    <div className="flex items-center space-x-1 text-green-600">
                      <Trophy className="w-4 h-4" />
                      <span className="text-xs font-medium">Complete</span>
                    </div>
                  )}
                </div>
                
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{mission.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(mission.difficulty)}`}>
                    {mission.difficulty}
                  </span>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4" />
                      <span>{mission.xp} XP</span>
                    </div>
                    <span>{mission.duration}</span>
                  </div>
                </div>
                
                <button
                  onClick={() => mission.gameComponent ? setSelectedMission(mission) : null}
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
                    mission.completed
                      ? 'bg-gray-100 text-gray-500 cursor-default'
                      : mission.gameComponent
                      ? `bg-gradient-to-r ${category.bgGradient} text-white hover:shadow-lg transform hover:scale-[1.02] cursor-pointer`
                      : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                  }`}
                  disabled={mission.completed || !mission.gameComponent}
                >
                  {mission.completed ? (
                    <>
                      <Trophy className="w-4 h-4" />
                      <span>Completed</span>
                    </>
                  ) : mission.gameComponent ? (
                    <>
                      <Play className="w-4 h-4" />
                      <span>Start Mission</span>
                    </>
                  ) : (
                    <span>Coming Soon</span>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">STEM Learning Portal</h1>
              <p className="text-gray-600 mt-1">Interactive missions to master Science, Technology, Engineering & Math</p>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-right">
                <div className="flex items-center space-x-2">
                  <User className="w-5 h-5 text-gray-400" />
                  <span className="font-medium text-gray-900">Explorer</span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span>{userXP} XP</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Trophy className="w-4 h-4 text-blue-500" />
                    <span>Level {userLevel}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold">{getCompletedMissions()}/{getTotalMissions()}</div>
              <div className="text-purple-100">Missions Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold">5</div>
              <div className="text-purple-100">STEM Categories</div>
            </div>
            <div>
              <div className="text-3xl font-bold">{userXP}</div>
              <div className="text-purple-100">Experience Points</div>
            </div>
          </div>
        </div>
      </div>

      {/* Mission Categories */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Adventure</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Embark on interactive missions designed to make learning fun and engaging. 
            Each category offers hands-on experiences that build real understanding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {missionCategories.map((category) => {
            const completedMissions = category.missions.filter(m => m.completed).length;
            const totalMissions = category.missions.length;
            const completionRate = (completedMissions / totalMissions) * 100;

            return (
              <div
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2">
                  <div className={`h-32 bg-gradient-to-r ${category.bgGradient} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                    <div className="absolute top-6 left-6 text-white">
                      {category.icon}
                    </div>
                    <div className="absolute bottom-4 right-4 text-white">
                      <div className="text-2xl font-bold">{totalMissions}</div>
                      <div className="text-sm opacity-90">Missions</div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{category.name}</h3>
                    <p className="text-gray-600 mb-4">{category.description}</p>
                    
                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                        <span>Progress</span>
                        <span>{completedMissions}/{totalMissions} completed</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full bg-gradient-to-r ${category.bgGradient} transition-all duration-500`}
                          style={{ width: `${completionRate}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    {/* Mission Preview */}
                    <div className="space-y-2">
                      {category.missions.slice(0, 2).map((mission) => (
                        <div key={mission.id} className="flex items-center justify-between text-sm">
                          <span className={mission.completed ? 'text-green-600 line-through' : 'text-gray-700'}>
                            {mission.title}
                          </span>
                          <span className="text-gray-500">{mission.xp} XP</span>
                        </div>
                      ))}
                      {totalMissions > 2 && (
                        <div className="text-sm text-gray-500">
                          +{totalMissions - 2} more missions
                        </div>
                      )}
                    </div>
                    
                    <button className={`w-full mt-6 py-3 px-4 rounded-lg font-medium text-white bg-gradient-to-r ${category.bgGradient} hover:shadow-lg transform hover:scale-105 transition-all duration-200`}>
                      Explore Missions
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Educational Value Section */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Learning Outcomes by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="text-center">
              <div className="text-green-600 mb-3">
                <Beaker className="w-8 h-8 mx-auto" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Science Skills</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Scientific method</li>
                <li>Hypothesis testing</li>
                <li>Environmental awareness</li>
                <li>Chemical processes</li>
              </ul>
            </div>
            <div className="text-center">
              <div className="text-blue-600 mb-3">
                <Code className="w-8 h-8 mx-auto" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Technology Skills</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Logical thinking</li>
                <li>Problem decomposition</li>
                <li>Algorithm design</li>
                <li>Debugging techniques</li>
              </ul>
            </div>
            <div className="text-center">
              <div className="text-orange-600 mb-3">
                <Wrench className="w-8 h-8 mx-auto" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Engineering Skills</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Design thinking</li>
                <li>Structural analysis</li>
                <li>Systems integration</li>
                <li>Innovation mindset</li>
              </ul>
            </div>
            <div className="text-center">
              <div className="text-purple-600 mb-3">
                <Calculator className="w-8 h-8 mx-auto" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Math Skills</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Pattern recognition</li>
                <li>Spatial reasoning</li>
                <li>Number theory</li>
                <li>Geometric concepts</li>
              </ul>
            </div>
            <div className="text-center">
              <div className="text-teal-600 mb-3">
                <Globe2 className="w-8 h-8 mx-auto" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Social Skills</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Cultural awareness</li>
                <li>Historical thinking</li>
                <li>Global citizenship</li>
                <li>Critical analysis</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;