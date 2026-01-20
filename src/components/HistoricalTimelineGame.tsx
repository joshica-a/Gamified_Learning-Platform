import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle, XCircle, RotateCcw, Calendar } from 'lucide-react';

interface HistoricalEvent {
  id: number;
  event: string;
  year: number;
  era: string;
  description: string;
}

interface HistoricalTimelineGameProps {
  onComplete: (success: boolean) => void;
}

const HistoricalTimelineGame: React.FC<HistoricalTimelineGameProps> = ({ onComplete }) => {
  const [events, setEvents] = useState<HistoricalEvent[]>([]);
  const [timeline, setTimeline] = useState<HistoricalEvent[]>([]);
  const [gameComplete, setGameComplete] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const historicalEvents: HistoricalEvent[] = [
    {
      id: 1,
      event: "Great Wall of China Construction Begins",
      year: 220,
      era: "Ancient",
      description: "Emperor Qin Shi Huang orders the construction of the Great Wall"
    },
    {
      id: 2,
      event: "Fall of the Roman Empire",
      year: 476,
      era: "Ancient",
      description: "The Western Roman Empire officially ends"
    },
    {
      id: 3,
      event: "Columbus Reaches the Americas",
      year: 1492,
      era: "Medieval",
      description: "Christopher Columbus lands in the New World"
    },
    {
      id: 4,
      event: "Printing Press Invented",
      year: 1440,
      era: "Medieval",
      description: "Johannes Gutenberg invents the printing press"
    },
    {
      id: 5,
      event: "American Declaration of Independence",
      year: 1776,
      era: "Modern",
      description: "The United States declares independence from Britain"
    },
    {
      id: 6,
      event: "World War II Ends",
      year: 1945,
      era: "Modern",
      description: "World War II officially ends with Japan's surrender"
    }
  ];

  useEffect(() => {
    // Shuffle events initially
    const shuffled = [...historicalEvents].sort(() => Math.random() - 0.5);
    setEvents(shuffled);
    setTimeline([]);
  }, []);

  const addToTimeline = (event: HistoricalEvent) => {
    if (!timeline.find(e => e.id === event.id)) {
      setTimeline([...timeline, event]);
      setEvents(events.filter(e => e.id !== event.id));
    }
  };

  const removeFromTimeline = (event: HistoricalEvent) => {
    setTimeline(timeline.filter(e => e.id !== event.id));
    setEvents([...events, event]);
  };

  const checkTimeline = () => {
    if (timeline.length !== historicalEvents.length) return;

    const sortedTimeline = [...timeline].sort((a, b) => a.year - b.year);
    const isCorrect = timeline.every((event, index) => event.id === sortedTimeline[index].id);
    
    if (isCorrect) {
      setGameComplete(true);
      onComplete(true);
    } else {
      setAttempts(attempts + 1);
      if (attempts >= 2) {
        setShowHint(true);
      }
    }
  };

  const resetGame = () => {
    const shuffled = [...historicalEvents].sort(() => Math.random() - 0.5);
    setEvents(shuffled);
    setTimeline([]);
    setGameComplete(false);
    setAttempts(0);
    setShowHint(false);
  };

  const getEraColor = (era: string) => {
    switch (era) {
      case 'Ancient': return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Medieval': return 'bg-green-100 text-green-800 border-green-300';
      case 'Modern': return 'bg-blue-100 text-blue-800 border-blue-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-xl">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Timeline Detective</h3>
        <p className="text-gray-600">Arrange historical events in chronological order</p>
      </div>

      {gameComplete ? (
        <div className="text-center p-6 bg-green-100 rounded-lg">
          <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-green-800 mb-2">Mystery Solved!</h3>
          <p className="text-green-700 mb-4">You've successfully arranged the historical timeline!</p>
          <button
            onClick={resetGame}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Solve Another Timeline
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Available Events */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>Historical Events</span>
            </h4>
            <div className="space-y-2 min-h-[400px] p-3 bg-white rounded-lg border-2 border-dashed border-gray-300">
              {events.map((event) => (
                <div
                  key={event.id}
                  onClick={() => addToTimeline(event)}
                  className={`p-3 rounded-lg border cursor-pointer hover:shadow-md transition-all ${getEraColor(event.era)}`}
                >
                  <div className="font-medium mb-1">{event.event}</div>
                  <div className="text-sm opacity-75 mb-1">{event.description}</div>
                  <div className="text-xs font-medium">{event.era} Era</div>
                  {showHint && (
                    <div className="text-xs mt-1 font-bold">Year: {event.year}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Your Timeline (Earliest to Latest)</span>
            </h4>
            <div className="space-y-2 min-h-[400px] p-3 bg-white rounded-lg border-2 border-dashed border-amber-300">
              {timeline.map((event, index) => (
                <div
                  key={event.id}
                  onClick={() => removeFromTimeline(event)}
                  className={`p-3 rounded-lg border cursor-pointer hover:shadow-md transition-all ${getEraColor(event.era)} relative`}
                >
                  <div className="absolute top-2 left-2 w-6 h-6 bg-amber-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </div>
                  <div className="ml-8">
                    <div className="font-medium mb-1">{event.event}</div>
                    <div className="text-sm opacity-75 mb-1">{event.description}</div>
                    <div className="text-xs font-medium">{event.era} Era</div>
                    {showHint && (
                      <div className="text-xs mt-1 font-bold">Year: {event.year}</div>
                    )}
                  </div>
                </div>
              ))}
              {timeline.length === 0 && (
                <div className="flex items-center justify-center h-32 text-gray-400">
                  Drag events here to build your timeline
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {!gameComplete && (
        <div className="flex justify-center space-x-4 mt-6">
          <button
            onClick={checkTimeline}
            disabled={timeline.length !== historicalEvents.length}
            className="px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Check Timeline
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
        <div className="text-center mt-4">
          <p className="text-gray-600">Attempts: {attempts}</p>
          {attempts >= 2 && !showHint && (
            <button
              onClick={() => setShowHint(true)}
              className="mt-2 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
            >
              Show Years (Hint)
            </button>
          )}
          {showHint && (
            <p className="text-sm text-yellow-700 mt-2">
              Hint: The years are now visible to help you arrange the events chronologically!
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default HistoricalTimelineGame;