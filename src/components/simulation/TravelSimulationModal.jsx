import React, { useState, useRef, useEffect } from "react";
import { X, MapPin, Calendar, Users, DollarSign, Plane, Sparkles, Clock, Utensils, Hotel, Car, Shield, Sun, Cloud, Wind, ChevronRight, Star, Heart, Camera, Mountain, Waves, Building } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

// Travel destinations data
const destinations = {
  domestic: [
    { id: "goa", name: "Goa", type: "beach", image: "https://images.unsplash.com/photo-1512453979798-5ea266f88897c?w=600&q=80", bestSeason: "Nov - Mar", avgCost: 25000 },
    { id: "kerala", name: "Kerala", type: "nature", image: "https://images.unsplash.com/photo-1602216056056-7084e525845c?w=600&q=80", bestSeason: "Sep - Mar", avgCost: 30000 },
    { id: "rajasthan", name: "Rajasthan", type: "heritage", image: "https://images.unsplash.com/photo-1524492412937-b784a5ba9a2c?w=600&q=80", bestSeason: "Oct - Mar", avgCost: 35000 },
    { id: "himachal", name: "Himachal Pradesh", type: "mountain", image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&q=80", bestSeason: "Apr - Jun, Sep - Nov", avgCost: 40000 },
    { id: "andaman", name: "Andaman Islands", type: "beach", image: "https://images.unsplash.com/photo-1540202404-1b927e27f4de?w=600&q=80", bestSeason: "Oct - May", avgCost: 45000 },
    { id: "kashmir", name: "Kashmir", type: "mountain", image: "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?w=600&q=80", bestSeason: "Apr - Oct", avgCost: 50000 },
    { id: "varanasi", name: "Varanasi", type: "spiritual", image: "https://images.unsplash.com/photo-1524492412937-b784a5ba9a2c?w=600&q=80", bestSeason: "Oct - Mar", avgCost: 20000 },
    { id: "coorg", name: "Coorg", type: "nature", image: "https://images.unsplash.com/photo-1540206395-68808572332f?w=600&q=80", bestSeason: "Sep - May", avgCost: 28000 }
  ],
  international: [
    { id: "dubai", name: "Dubai", type: "luxury", image: "https://images.unsplash.com/photo-1512453979798-5ea266f88897c?w=600&q=80", bestSeason: "Nov - Mar", avgCost: 120000 },
    { id: "bali", name: "Bali", type: "beach", image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=600&q=80", bestSeason: "Apr - Oct", avgCost: 80000 },
    { id: "singapore", name: "Singapore", type: "city", image: "https://images.unsplash.com/photo-1514242406983-b16bfcda9c83?w=600&q=80", bestSeason: "Feb - Apr", avgCost: 100000 },
    { id: "thailand", name: "Thailand", type: "beach", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", bestSeason: "Nov - Feb", avgCost: 70000 },
    { id: "malaysia", name: "Malaysia", type: "mixed", image: "https://images.unsplash.com/photo-1555400030-607b5cda2dac?w=600&q=80", bestSeason: "Dec - Feb", avgCost: 90000 },
    { id: "europe", name: "Europe", type: "heritage", image: "https://images.unsplash.com/photo-1552832230-c019a0424358?w=600&q=80", bestSeason: "May - Sep", avgCost: 200000 },
    { id: "japan", name: "Japan", type: "culture", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80", bestSeason: "Mar - May, Sep - Nov", avgCost: 180000 },
    { id: "usa", name: "USA", type: "adventure", image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&q=80", bestSeason: "May - Sep", avgCost: 250000 }
  ]
};

// Travel styles
const travelStyles = [
  { id: "adventure", name: "Adventure", icon: Mountain, color: "from-green-500 to-emerald-600" },
  { id: "luxury", name: "Luxury", icon: Star, color: "from-yellow-500 to-amber-600" },
  { id: "family", name: "Family", icon: Users, color: "from-blue-500 to-indigo-600" },
  { id: "budget", name: "Budget", icon: DollarSign, color: "from-purple-500 to-pink-600" },
  { id: "romantic", name: "Romantic", icon: Heart, color: "from-pink-500 to-rose-600" },
  { id: "solo", name: "Solo", icon: Plane, color: "from-gray-500 to-slate-600" },
  { id: "beach", name: "Beach", icon: Waves, color: "from-cyan-500 to-blue-600" },
  { id: "nature", name: "Nature", icon: Building, color: "from-emerald-500 to-green-600" }
];

// Activities database
const activities = {
  beach: ["Beach volleyball", "Sunset cruise", "Water sports", "Scuba diving", "Beach yoga", "Fishing"],
  mountain: ["Trekking", "Mountain biking", "Camping", "Rock climbing", "Photography", "Wildlife safari"],
  heritage: ["Palace tours", "Museum visits", "Cultural shows", "Heritage walks", "Art galleries", "Local markets"],
  luxury: ["Spa treatments", "Fine dining", "Yacht tours", "Shopping", "Golf", "Wine tasting"],
  adventure: ["Paragliding", "Rafting", "Bungee jumping", "Zip lining", "Hot air balloon", "Scuba diving"],
  nature: ["Wildlife safari", "Bird watching", "Nature walks", "Photography", "Camping", "Boating"],
  city: ["City tours", "Shopping", "Nightlife", "Museums", "Restaurants", "Shows"],
  spiritual: ["Temple visits", "Meditation", "Yoga", "Spiritual ceremonies", "Ashram visits", "Ganga Aarti"]
};

export default function TravelSimulationModal({ isOpen, onClose }) {
  const { darkMode } = useTheme();
  const [currentStep, setCurrentStep] = useState('input');
  const [simulationData, setSimulationData] = useState({
    destination: '',
    tripType: 'domestic',
    budget: 50000,
    days: 4,
    travelers: 2,
    travelStyle: 'adventure'
  });
  const [generatedItinerary, setGeneratedItinerary] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const bgClass = darkMode ? "bg-[#1E293B] border-[#334155]" : "bg-white border-[#E5E7EB]";
  const cardBg = darkMode ? "bg-[#0F172A]" : "bg-gray-50";
  const inputBg = darkMode ? "bg-[#0F172A] border-[#334155]" : "bg-white border-gray-200";

  // Format currency to INR
  const formatINR = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Generate AI simulation
  const generateSimulation = async () => {
    setIsGenerating(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const selectedDestination = destinations[simulationData.tripType].find(d => d.id === simulationData.destination);
    const selectedStyle = travelStyles.find(s => s.id === simulationData.travelStyle);
    
    if (!selectedDestination) {
      setIsGenerating(false);
      return;
    }

    // Generate day-by-day itinerary
    const days = [];
    const destinationActivities = activities[selectedDestination.type] || activities.adventure;
    
    for (let i = 1; i <= simulationData.days; i++) {
      const dayActivities = [];
      const numActivities = Math.floor(Math.random() * 3) + 2;
      
      for (let j = 0; j < numActivities; j++) {
        const activity = destinationActivities[Math.floor(Math.random() * destinationActivities.length)];
        if (!dayActivities.includes(activity)) {
          dayActivities.push(activity);
        }
      }
      
      days.push({
        day: i,
        title: `Day ${i}: ${i === 1 ? 'Arrival & Exploration' : i === simulationData.days ? 'Departure' : 'Adventure Continues'}`,
        activities: dayActivities,
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        accommodation: selectedDestination.name
      });
    }

    // Calculate budget breakdown
    const baseCost = simulationData.budget;
    const budgetBreakdown = {
      accommodation: Math.round(baseCost * 0.35),
      food: Math.round(baseCost * 0.25),
      transportation: Math.round(baseCost * 0.20),
      activities: Math.round(baseCost * 0.15),
      miscellaneous: Math.round(baseCost * 0.05)
    };

    // Generate recommendations
    const recommendations = [
      `Best time to visit: ${selectedDestination.bestSeason}`,
      `Average daily budget: ${formatINR(Math.round(baseCost / simulationData.days))}`,
      `Must-try local dishes: Based on ${selectedDestination.name} cuisine`,
      `Transportation: ${simulationData.tripType === 'domestic' ? 'Train/Flight' : 'International flights + local transport'}`,
      `Weather: Pack according to ${selectedDestination.type} conditions`
    ];

    setGeneratedItinerary({
      destination: selectedDestination,
      travelStyle: selectedStyle,
      days,
      budgetBreakdown,
      recommendations,
      totalCost: baseCost,
      costPerPerson: Math.round(baseCost / simulationData.travelers)
    });
    
    setCurrentStep('results');
    setIsGenerating(false);
  };

  // Reset simulation
  const resetSimulation = () => {
    setCurrentStep('input');
    setGeneratedItinerary(null);
    setSimulationData({
      destination: '',
      tripType: 'domestic',
      budget: 50000,
      days: 4,
      travelers: 2,
      travelStyle: 'adventure'
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className={`${bgClass} rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col`}>
        {/* Header */}
        <div className={`flex items-center justify-between p-6 border-b ${darkMode ? 'border-[#334155]' : 'border-gray-200'}`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
              <MapPin size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">Travel Simulation</h2>
              <p className="text-sm text-[var(--text-muted)]">Plan your perfect trip with AI assistance</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-[var(--text-muted)] hover:bg-red-50 hover:text-red-500 transition-colors"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {currentStep === 'input' && (
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column - Inputs */}
                <div className="space-y-6">
                  {/* Trip Type */}
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-3">Trip Type</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['domestic', 'international'].map(type => (
                        <button
                          key={type}
                          onClick={() => setSimulationData(prev => ({ ...prev, tripType: type, destination: '' }))}
                          className={`p-4 rounded-xl border-2 transition-all capitalize ${
                            simulationData.tripType === type
                              ? 'border-blue-500 bg-blue-50 text-blue-700'
                              : darkMode 
                                ? 'border-[#334155] text-[#CBD5E1] hover:border-[#475569]'
                                : 'border-gray-200 text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <Plane size={20} className="mx-auto mb-2" />
                          <div className="font-medium">{type}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Destination Selection */}
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-3">Destination</label>
                    <div className="grid grid-cols-2 gap-3 max-h-48 overflow-y-auto">
                      {destinations[simulationData.tripType].map(dest => (
                        <button
                          key={dest.id}
                          onClick={() => setSimulationData(prev => ({ ...prev, destination: dest.id }))}
                          className={`p-3 rounded-lg border transition-all ${
                            simulationData.destination === dest.id
                              ? 'border-blue-500 bg-blue-50'
                              : darkMode
                                ? 'border-[#334155] hover:border-[#475569]'
                                : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="text-sm font-medium text-left">{dest.name}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget and Days */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Budget (INR)</label>
                      <div className="relative">
                        <DollarSign size={16} className="absolute left-3 top-3 text-[var(--text-muted)]" />
                        <input
                          type="number"
                          value={simulationData.budget}
                          onChange={(e) => setSimulationData(prev => ({ ...prev, budget: parseInt(e.target.value) || 0 }))}
                          className={`w-full pl-10 pr-3 py-2.5 rounded-lg border ${inputBg} text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-blue-500`}
                          min="10000"
                          max="500000"
                          step="5000"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Number of Days</label>
                      <div className="relative">
                        <Calendar size={16} className="absolute left-3 top-3 text-[var(--text-muted)]" />
                        <input
                          type="number"
                          value={simulationData.days}
                          onChange={(e) => setSimulationData(prev => ({ ...prev, days: parseInt(e.target.value) || 1 }))}
                          className={`w-full pl-10 pr-3 py-2.5 rounded-lg border ${inputBg} text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-blue-500`}
                          min="1"
                          max="15"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Travelers and Style */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Travelers</label>
                      <div className="relative">
                        <Users size={16} className="absolute left-3 top-3 text-[var(--text-muted)]" />
                        <input
                          type="number"
                          value={simulationData.travelers}
                          onChange={(e) => setSimulationData(prev => ({ ...prev, travelers: parseInt(e.target.value) || 1 }))}
                          className={`w-full pl-10 pr-3 py-2.5 rounded-lg border ${inputBg} text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-blue-500`}
                          min="1"
                          max="10"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Travel Style</label>
                      <select
                        value={simulationData.travelStyle}
                        onChange={(e) => setSimulationData(prev => ({ ...prev, travelStyle: e.target.value }))}
                        className={`w-full px-3 py-2.5 rounded-lg border ${inputBg} text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-blue-500`}
                      >
                        {travelStyles.map(style => (
                          <option key={style.id} value={style.id}>{style.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Right Column - Preview */}
                <div className="space-y-6">
                  {simulationData.destination && (
                    <div className={`${cardBg} rounded-xl p-6`}>
                      <h3 className="text-lg font-bold text-[var(--text-primary)] mb-4">Destination Preview</h3>
                      <div className="relative h-48 rounded-lg overflow-hidden mb-4">
                        <img 
                          src={destinations[simulationData.tripType].find(d => d.id === simulationData.destination)?.image} 
                          alt="Destination"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute bottom-3 left-3 text-white">
                          <div className="text-xl font-bold">
                            {destinations[simulationData.tripType].find(d => d.id === simulationData.destination)?.name}
                          </div>
                          <div className="text-sm opacity-90">
                            Best season: {destinations[simulationData.tripType].find(d => d.id === simulationData.destination)?.bestSeason}
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[var(--text-muted)]">Average Cost</span>
                          <span className="text-sm font-bold text-[var(--text-primary)]">
                            {formatINR(destinations[simulationData.tripType].find(d => d.id === simulationData.destination)?.avgCost || 0)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[var(--text-muted)]">Your Budget</span>
                          <span className="text-sm font-bold text-green-600">
                            {formatINR(simulationData.budget)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[var(--text-muted)]">Per Person</span>
                          <span className="text-sm font-bold text-[var(--text-primary)]">
                            {formatINR(Math.round(simulationData.budget / simulationData.travelers))}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Travel Style Preview */}
                  <div className={`${cardBg} rounded-xl p-6`}>
                    <h3 className="text-lg font-bold text-[var(--text-primary)] mb-4">Travel Style</h3>
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 bg-gradient-to-r ${travelStyles.find(s => s.id === simulationData.travelStyle)?.color} rounded-xl flex items-center justify-center`}>
                        {React.createElement(travelStyles.find(s => s.id === simulationData.travelStyle)?.icon || Sparkles, { size: 20, className: "text-white" })}
                      </div>
                      <div>
                        <div className="font-medium text-[var(--text-primary)]">
                          {travelStyles.find(s => s.id === simulationData.travelStyle)?.name}
                        </div>
                        <div className="text-sm text-[var(--text-muted)]">
                          Personalized experience for your preferences
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Generate Button */}
              <div className="mt-8 flex justify-center">
                <button
                  onClick={generateSimulation}
                  disabled={!simulationData.destination || isGenerating}
                  className={`px-8 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
                    !simulationData.destination || isGenerating
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl'
                  }`}
                >
                  {isGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Generating Simulation...
                    </>
                  ) : (
                    <>
                      <Sparkles size={20} />
                      Generate Travel Simulation
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {currentStep === 'results' && generatedItinerary && (
            <div className="p-6">
              {/* Results Header */}
              <div className={`${cardBg} rounded-xl p-6 mb-6`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                      {generatedItinerary.destination.name} Adventure
                    </h3>
                    <p className="text-[var(--text-muted)]">
                      {generatedItinerary.days.length} days • {generatedItinerary.travelers} travelers • {generatedItinerary.travelStyle.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">
                      {formatINR(generatedItinerary.totalCost)}
                    </div>
                    <div className="text-sm text-[var(--text-muted)]">
                      {formatINR(generatedItinerary.costPerPerson)} per person
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Itinerary Timeline */}
                <div className="lg:col-span-2">
                  <h4 className="text-lg font-bold text-[var(--text-primary)] mb-4">Day-by-Day Itinerary</h4>
                  <div className="space-y-4">
                    {generatedItinerary.days.map((day, index) => (
                      <div key={day.day} className={`${cardBg} rounded-xl p-4 border-l-4 border-blue-500`}>
                        <div className="flex items-center justify-between mb-3">
                          <h5 className="font-bold text-[var(--text-primary)]">{day.title}</h5>
                          <span className="text-sm text-[var(--text-muted)]">Day {day.day}</span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Clock size={14} className="text-blue-500" />
                            <span className="text-sm text-[var(--text-primary)]">Activities:</span>
                          </div>
                          <div className="flex flex-wrap gap-2 ml-6">
                            {day.activities.map((activity, i) => (
                              <span key={i} className={`px-2 py-1 rounded-lg text-xs ${
                                darkMode ? 'bg-[#1E3A5F] text-[#CBD5E1]' : 'bg-blue-50 text-blue-700'
                              }`}>
                                {activity}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-2 mt-2">
                            <Utensils size={14} className="text-green-500" />
                            <span className="text-sm text-[var(--text-primary)]">
                              {day.meals.join(' • ')}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Hotel size={14} className="text-purple-500" />
                            <span className="text-sm text-[var(--text-primary)]">
                              Stay: {day.accommodation}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Budget Breakdown */}
                <div>
                  <h4 className="text-lg font-bold text-[var(--text-primary)] mb-4">Budget Breakdown</h4>
                  <div className={`${cardBg} rounded-xl p-4 space-y-3`}>
                    {Object.entries(generatedItinerary.budgetBreakdown).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between">
                        <span className="text-sm text-[var(--text-muted)] capitalize">
                          {key === 'accommodation' && <Hotel size={14} className="inline mr-2" />}
                          {key === 'food' && <Utensils size={14} className="inline mr-2" />}
                          {key === 'transportation' && <Car size={14} className="inline mr-2" />}
                          {key === 'activities' && <Camera size={14} className="inline mr-2" />}
                          {key === 'miscellaneous' && <Shield size={14} className="inline mr-2" />}
                          {key}
                        </span>
                        <span className="text-sm font-bold text-[var(--text-primary)]">
                          {formatINR(value)}
                        </span>
                      </div>
                    ))}
                    <div className={`pt-3 mt-3 border-t ${darkMode ? 'border-[#334155]' : 'border-gray-200'}`}>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[var(--text-primary)]">Total</span>
                        <span className="font-bold text-green-600 text-lg">
                          {formatINR(generatedItinerary.totalCost)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div className={`${cardBg} rounded-xl p-4 mt-4`}>
                    <h5 className="font-bold text-[var(--text-primary)] mb-3">AI Recommendations</h5>
                    <div className="space-y-2">
                      {generatedItinerary.recommendations.map((rec, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <ChevronRight size={14} className="text-blue-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-[var(--text-secondary)]">{rec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex justify-center gap-4">
                <button
                  onClick={resetSimulation}
                  className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
                    darkMode 
                      ? 'bg-[#334155] text-[#CBD5E1] hover:bg-[#475569]'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  New Simulation
                </button>
                <button
                  className="px-6 py-2.5 rounded-lg font-medium bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 transition-all"
                >
                  Book This Trip
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
