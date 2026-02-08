import React from 'react';
import './App.css';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Memories from './components/Memories/Memories';
import LoveNotes from './components/Lovenotes/LoveNotes';
import Countdown from './components/Countdown/Countdown';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Memories />
      <LoveNotes />
      <Countdown />
      
    </div>
  );
}

export default App;