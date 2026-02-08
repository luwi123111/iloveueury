import React from 'react';
import './LovesNotes.css';

const LoveNotes = () => {
  const notes = [
    "Your smile lights up even my darkest days.",
    "The way you hum when you’re focused is the cutest thing ever.",
    "You make me want to be a better person every single day.",
    "Your kindness to everyone around you is so beautiful to see.",
    "Even on tough days, just being near you makes everything okay.",
    "Your creativity and passion inspire me more than you know."
  ];

  return (
    <section id="notes" className="love-notes">
      <h2>Reasons I Adore You</h2>
      <div className="notes-container">
        {notes.map((note, idx) => (
          <div key={idx} className="note-card">
            <p>{note}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LoveNotes;