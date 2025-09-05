import { Plus, Clock, Users, } from 'lucide-react';
import { chatData } from '../data/dummyChats';
import { useNavigate } from "react-router-dom";
import logo from "/src/assets/images.png"

const ChatListHeader = ({ onNewChat }) => (
  <div className="bg-white border-b border-gray-200 p-4 shadow-sm">
    <div className="flex items-center justify-between">
      <div className='flex items-center gap-2'>
        <img src={logo} className='h-10 rounded-full' alt="logo" />
        <span className='text-blue-700 text-3xl font-bold'>SmarChat</span>
      </div>
      <button
        onClick={onNewChat}
        className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all hover:scale-105"
      >
        <Plus className="w-5 h-5" />
      </button>
    </div>
  </div>
);

// Individual Chat Item Component
const ChatItem = ({ chat, onClick }) => (
  <div
    onClick={() => onClick(chat)}
    className="bg-white rounded-xl p-4 shadow-sm  cursor-pointer transition-all border border-gray-100 hover:border-blue-200"
  >
    <div className="flex items-start justify-between">
      <div className="flex items-start gap-3 flex-1">
        <div className="w-12 h-12 bg-gradient-to-br  rounded-xl flex items-center justify-center text-xl">
          {chat.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-gray-900 truncate">{chat.name}</h3>
            {chat.unread > 0 && (
              <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full min-w-[20px] text-center">
                {chat.unread}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
            <Users className="w-3 h-3" />
            {chat.participants.join(', ')}
          </p>
          <p className="text-gray-600 text-sm mt-2 truncate">{chat.lastMessage}</p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <span className="text-xs text-gray-400 flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {chat.time}
        </span>
      </div>
    </div>
  </div>
);


// Chat List Screen Component
const ChatList = ({ onSelectChat }) => {
  const navigate = useNavigate();

  const handleChatClick = (chat) => {
    onSelectChat(chat);
    navigate(`/chat/${chat.id}`);
  };

  const handleNewChatClick = () => {
    navigate("/new");
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <ChatListHeader onNewChat={handleNewChatClick} />

      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {chatData.map((chat) => (
          <ChatItem
            key={chat.id}
            chat={chat}
            onClick={handleChatClick}
          />
        ))}
      </div>
    </div>
  );
};

export default ChatList;