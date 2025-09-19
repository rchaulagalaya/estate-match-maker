import logo from './logo.svg';
import './App.css';


import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Home } from '../src/home'
import SignUp from './authentication/signup';
import Login from './authentication/login';
import Profile from './user/profile';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={Login} />
        <Route path="/signup" element={SignUp} />
        <Route path="/profile" element={Profile} />
        {/* <Route path="/" element={Dashboard} /> */}

      </Routes>
    </Router>



  );
}

export default App;



function Apps() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

// export default Apps;
