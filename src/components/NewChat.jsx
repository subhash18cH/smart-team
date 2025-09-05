import { useState } from 'react';
import { 
  MessageCircle, 
  Sparkles, 
  ArrowLeft, 
  Bot
} from 'lucide-react';

// Icebreaker Component
const IcebreakerGenerator = ({ show, participantName }) => {
  if (!show) return null;
  
  return (
    <div className="p-4 bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-lg">
      <div className="flex items-center gap-2 mb-2">
        <Bot className="w-4 h-4 text-purple-600" />
        <span className="font-semibold text-purple-800">AI Icebreaker</span>
      </div>
      <p className="text-sm text-purple-700 italic">
        "Hi {participantName || 'there'}! Hope you're having a great day. I wanted to touch base about the upcoming project milestones. Do you have a few minutes to sync up on our progress?"
      </p>
      <button className="mt-3 text-xs bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded-md transition-colors">
        Use This Message
      </button>
    </div>
  );
};

// New Chat Screen Component
const NewChat = ({ onBack }) => {
  const [newChatName, setNewChatName] = useState('');
  const [showIcebreaker, setShowIcebreaker] = useState(false);

  const handleStartChat = () => {
    // Simulate creating new chat
    onBack();
    setNewChatName('');
    setShowIcebreaker(false);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-blue-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-blue-600" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Start New Chat</h2>
            <p className="text-sm text-gray-500">Create a new team conversation</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6">
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">New Team Chat</h3>
            <p className="text-gray-600">Start collaborating with your team members</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Participant Name
              </label>
              <input 
                type="text" 
                value={newChatName}
                onChange={(e) => setNewChatName(e.target.value)}
                placeholder="Enter team member name..." 
                className="w-full outline-none px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <button 
              onClick={() => setShowIcebreaker(!showIcebreaker)}
              className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700  text-white py-3 rounded-lg transition-all font-medium"
            >
              <Sparkles className="w-4 h-4" />
              Generate Icebreaker
            </button>

            <IcebreakerGenerator 
              show={showIcebreaker} 
              participantName={newChatName}
            />

            <button 
              onClick={handleStartChat}
              disabled={!newChatName.trim()}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 rounded-lg transition-colors font-medium"
            >
              Start Chat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewChat;