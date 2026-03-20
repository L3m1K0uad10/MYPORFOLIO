import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import ProfilePage from './pages/ProfilePage';
import ProjectsPage from './pages/ProjectsPage';
import DetailPage from './pages/DetailPage';

import './App.css';



function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<ProfilePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/detail" element={<DetailPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;