import { useState } from "react";
import Login from "./components/Login";
import TransactionList from "./components/TransactionList";
import './App.css';

function App() {
  const [username, setUsername] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem("username");
    setUsername(null);
  };

  if (!username) return <Login onLogin={setUsername} />;
  return <TransactionList username={username} onLogout={handleLogout} />;
}

export default App;