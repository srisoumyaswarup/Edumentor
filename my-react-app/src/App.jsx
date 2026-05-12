import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import all our page components
import LandingPage from './LandingPage'; 
import TeacherOnboarding from './TeacherOnboarding';
import TutorListings from './TutorListings';
import HowItWorks from './HowItWorks';
import Careers from './Careers';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/become-a-tutor" element={<TeacherOnboarding />} />
        <Route path="/tutors" element={<TutorListings />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/careers" element={<Careers />} />
      </Routes>
    </Router>
  );
}

export default App;