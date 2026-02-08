import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-title">
        <h1>My Dear Eury</h1>
      </div>
      <nav className="header-nav">
        <a href="#hero">Home</a>
        <a href="#memories">Our Moments</a>
        <a href="#notes">Why I Love You</a>
        <a href="#countdown">Next Anniversary</a>
      </nav>
    </header>
  );
};

export default Header;