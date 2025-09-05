import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import ChatList from "./components/ChatList";
import ChatWindow from "./components/ChatWindow";
import NewChat from "./components/NewChat";

const App = () => {
  const [selectedChat, setSelectedChat] = useState(null);

  const handleSelectChat = (chat) => {
    setSelectedChat(chat);
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<ChatList onSelectChat={handleSelectChat} onNewChat={() => { }} />}
        />
        <Route
          path="/chat/:id"
          element={<ChatWindow chat={selectedChat} onBack={() => window.history.back()} />}
        />
        <Route
          path="/new"
          element={<NewChat onBack={() => window.history.back()} />}
        />
      </Routes>
    </Router>
  );
};

export default App;
