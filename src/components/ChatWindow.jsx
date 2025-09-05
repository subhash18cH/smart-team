import { useState, useRef, useEffect } from 'react';
import {
  Send,
  Bot,
  Sparkles,
  ArrowLeft,
  Users
} from 'lucide-react';
import { messagesData } from '../data/dummyMessages';
import { useNavigate } from 'react-router-dom';

// Chat Window Header Component
const ChatWindowHeader = ({ chat }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white border-b border-gray-200 p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-blue-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-blue-600" />
        </button>
        <div className="w-10 h-10 bg-gradient-to-br  rounded-lg flex items-center justify-center text-lg">
          {chat?.avatar}
        </div>
        <div className="flex-1">
          <h2 className="font-semibold text-gray-900">{chat?.name}</h2>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            <Users className="w-3 h-3" />
            {chat?.participants.join(', ')}
          </p>
        </div>
      </div>
    </div>

  );


};

// Individual Message Component
const MessageBubble = ({ message }) => (
  <div className={`flex gap-3 ${message.isMe ? 'justify-end' : 'justify-start'}`}>
    {!message.isMe && (
      <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-xs font-semibold text-gray-600">
        {message.avatar}
      </div>
    )}
    <div className={`max-w-xs lg:max-w-md ${message.isMe ? 'order-1' : 'order-2'}`}>
      {!message.isMe && (
        <p className="text-xs text-gray-500 mb-1">{message.sender}</p>
      )}
      <div className={`rounded-2xl px-4 py-3 ${message.isMe
        ? 'bg-blue-600 text-white'
        : 'bg-white text-gray-900 shadow-sm border border-gray-100'
        }`}>
        <p className="text-sm">{message.message}</p>
      </div>
      <p className="text-xs text-gray-400 mt-1 text-right">{message.time}</p>
    </div>
    {message.isMe && (
      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-xs font-semibold text-white order-2">
        {message.avatar}
      </div>
    )}
  </div>
);

// AI Summary Component
const AISummary = ({ show }) => {
  if (!show) return null;

  return (
    <div className="mb-4 p-4 bg-purple-50 border border-purple-200 rounded-lg">
      <div className="flex items-center gap-2 mb-2">
        <Bot className="w-4 h-4 text-purple-600" />
        <span className="font-semibold text-purple-800">Thread Summary</span>
      </div>
      <p className="text-sm text-purple-700">
        The team discussed mockup reviews for Project Alpha. Sarah shared designs, Mike and Alex provided positive feedback, and the team agreed to present to the client today. All technical requirements are confirmed as feasible.
      </p>
    </div>
  );
};

// Smart Reply Component
const SmartReply = ({ show }) => {
  if (!show) return null;

  return (
    <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="w-4 h-4 text-blue-600" />
        <span className="font-semibold text-blue-800">Smart Reply Suggestions</span>
      </div>
      <div className="space-y-2">
        <button className="w-full text-left p-2 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors text-sm">
          "Excellent! Should I schedule the client presentation for this afternoon?"
        </button>
        <button className="w-full text-left p-2 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors text-sm">
          "Thanks for the update! Let me know if you need any additional resources."
        </button>
      </div>
    </div>
  );
};

// AI Features Panel Component
const AIFeaturesPanel = ({
  showSummary,
  setShowSummary,
  showSmartReply,
  setShowSmartReply
}) => (
  <div className="border-t border-gray-200 bg-white p-4">
    <div className="flex gap-2 mb-4 flex-wrap">
      <button
        onClick={() => setShowSummary(!showSummary)}
        className="flex items-center gap-2 bg-purple-100 hover:bg-purple-200 text-purple-700 px-4 py-2 rounded-lg transition-colors text-sm font-medium"
      >
        <Bot className="w-4 h-4" />
        Summarize Thread
      </button>
      <button
        onClick={() => setShowSmartReply(!showSmartReply)}
        className="flex items-center gap-2 bg-blue-100 hover:bg-blue-200 text-blue-700 px-4 py-2 rounded-lg transition-colors text-sm font-medium"
      >
        <Sparkles className="w-4 h-4" />
        Smart Reply
      </button>
    </div>

    <AISummary show={showSummary} />
    <SmartReply show={showSmartReply} />

    {/* Message Input */}
    <div className="flex gap-2">
      <input
        type="text"
        placeholder="Type your message..."
        className="flex-1 px-4 py-3 border outline-none border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      <button className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg transition-colors">
        <Send className="w-5 h-5" />
      </button>
    </div>
  </div>
);

// Chat Window Screen Component
const ChatWindow = ({ chat, onBack }) => {
  const [showSummary, setShowSummary] = useState(false);
  const [showSmartReply, setShowSmartReply] = useState(false);
  const messagesEndRef = useRef(null);

  const messages = messagesData[chat?.id] || [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [chat]);

  return (
    <div className="flex flex-col h-screen bg-white">
      <ChatWindowHeader chat={chat} onBack={onBack} />

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map(message => (
          <MessageBubble key={message.id} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      <AIFeaturesPanel
        showSummary={showSummary}
        setShowSummary={setShowSummary}
        showSmartReply={showSmartReply}
        setShowSmartReply={setShowSmartReply}
      />
    </div>
  );
};

export default ChatWindow;