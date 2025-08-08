import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Mainpage from './components/Mainpage';
import Signup from './components/Signup';
import Login from './components/Login';
import User from './components/User';
import Admin from './components/Admin';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Mainpage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="User" element={<User />} />
        <Route path="Admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;
