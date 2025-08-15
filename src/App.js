import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Mainpage from './components/Mainpage';
import Signup from './components/Signup';
import Login from './components/Login';
import User from './components/User';
import Admin from './components/Admin';
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Mainpage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        {/* <Route path="User" element={<User />} />
        <Route path="Admin" element={<Admin />} /> */}
         <Route path="/Admin" element={<PrivateRoute role="Admin"><Admin /></PrivateRoute>} />
                <Route path="/User" element={<PrivateRoute role="User"><User /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
