import { useNavigate } from "react-router-dom";
import { Brain, Globe, Users, DollarSign } from "lucide-react";

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Travel Smarter
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              with AI
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Experience the future of travel planning with intelligent itineraries, 
            smart budget management, and personalized recommendations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/auth')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-2xl hover:shadow-xl transition-all duration-300"
            >
              Get Started
            </button>
            
            <button
              onClick={() => navigate('/auth')}
              className="px-8 py-4 bg-white border border-gray-300 text-gray-900 font-semibold rounded-2xl hover:shadow-xl transition-all duration-300"
            >
              Sign In
            </button>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
            <Brain className="w-12 h-12 mx-auto mb-4 text-blue-500" />
            <h3 className="text-xl font-bold mb-2">AI Travel Assistant</h3>
            <p className="text-gray-600">Intelligent travel planning with personalized recommendations</p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
            <DollarSign className="w-12 h-12 mx-auto mb-4 text-green-500" />
            <h3 className="text-xl font-bold mb-2">Smart Budget</h3>
            <p className="text-gray-600">AI-powered expense tracking and budget optimization</p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
            <Users className="w-12 h-12 mx-auto mb-4 text-purple-500" />
            <h3 className="text-xl font-bold mb-2">Community</h3>
            <p className="text-gray-600">Connect with travelers and share experiences</p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
            <Globe className="w-12 h-12 mx-auto mb-4 text-orange-500" />
            <h3 className="text-xl font-bold mb-2">Global Destinations</h3>
            <p className="text-gray-600">Explore amazing destinations around the world</p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="p-6 bg-white rounded-2xl shadow-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">50K+</div>
            <div className="text-gray-600">Active Travelers</div>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">200+</div>
            <div className="text-gray-600">Destinations</div>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">1M+</div>
            <div className="text-gray-600">Trips Planned</div>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg">
            <div className="text-3xl font-bold text-orange-600 mb-2">98%</div>
            <div className="text-gray-600">Satisfaction</div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-3xl p-12 shadow-xl max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              Start Your Journey Today
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join thousands of travelers experiencing the future of travel planning
            </p>
            
            <button
              onClick={() => navigate('/auth')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-2xl hover:shadow-xl transition-all duration-300"
            >
              Create Free Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
