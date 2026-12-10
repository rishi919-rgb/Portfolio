import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Research from './components/Research';
import CodeAndCommunity from './components/CodeAndCommunity'; // Merged Section
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import Certificates from './components/Certificates';
import FigmaDesigns from './components/FigmaDesigns';
import Hackathons from './components/Hackathons';
import Achievements from './components/Achievements';
import BackgroundAnimation from './components/BackgroundAnimation';
import ScrollShapes from './components/ScrollShapes';
import Navbar from './components/Navbar';
import SEO from './components/SEO';
import './index.css';

const ProjectOverlay = lazy(() => import('./components/ProjectOverlay'));

function AppContent() {
  return (
    <div className="app-container">
      <SEO />
      <BackgroundAnimation />
      <ScrollShapes />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Certificates />
        <Skills />
        <Projects />
        <Research />
        <FigmaDesigns />
        <Hackathons />
        <Achievements />
        <Education />
        <CodeAndCommunity /> {/* Merged Section */}
        <Contact />
      </main>
      
      {/* Overlay Routings */}
      <Suspense fallback={null}>
        <Routes>
          <Route path="/project/:id" element={<ProjectOverlay />} />
        </Routes>
      </Suspense>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
