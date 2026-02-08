import React, { useState, useEffect, useRef } from 'react';
import './Hero.css';
import heroImg from '../../images/hero.jpg';
import memory1 from '../../images/memory1.jpg';
import our1 from '../../images/our/our1.jpg';
import our2 from '../../images/our/our2.jpg';
import our3 from '../../images/our/our3.jpg';
import our4 from '../../images/our/our4.jpg';

const Hero = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hearts, setHearts] = useState([]);
  const [mainImage, setMainImage] = useState(our1);
  const [pieces, setPieces] = useState([]);
  const [dragging, setDragging] = useState(null);
  const heroRef = useRef(null);

  const openModal = () => {
    const newHearts = Array.from({ length: 7 }).map(() => ({
      left: Math.random() * 80 + 10,
      top: Math.random() * 60 + 20
    }));
    setHearts(newHearts);
    setMainImage(our1);
    setIsOpen(true);
  };

  useEffect(() => {
    // create 4 random positioned heart pieces for memory1..4
    // using provided local paths for pieces (replace these paths as needed)
    const imgs = [our1, our2, our3, our4];
    const p = imgs.map(img => ({
      img,
      left: Math.random() * 70 + 10,
      top: Math.random() * 50 + 15
    }));
    setPieces(p);
  }, []);

  // pointer drag handlers
  const onPointerDown = (e, idx) => {
    e.preventDefault();
    setDragging(idx);
    try {
      e.currentTarget && e.currentTarget.setPointerCapture && e.currentTarget.setPointerCapture(e.pointerId);
    } catch (err) {}

    const onPointerMove = ev => {
      const rect = heroRef.current && heroRef.current.getBoundingClientRect();
      if (!rect) return;
      const x = ev.clientX - rect.left;
      const y = ev.clientY - rect.top;
      const left = Math.max(0, Math.min(100, (x / rect.width) * 100));
      const top = Math.max(0, Math.min(100, (y / rect.height) * 100));
      setPieces(prev => prev.map((p, i) => i === idx ? { ...p, left, top } : p));
    };

    const onPointerUp = ev => {
      try {
        ev.currentTarget && ev.currentTarget.releasePointerCapture && ev.currentTarget.releasePointerCapture(ev.pointerId);
      } catch (err) {}
      setDragging(null);
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerup', onPointerUp);
    };

    document.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerup', onPointerUp);
  };

  const closeModal = () => setIsOpen(false);

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <div className="hero-overlay"></div>
      <img src={heroImg} alt="Us Together" className="hero-img" />
      <div className="hero-content">
        <h2>Every moment with you feels like a beautiful chapter in the story of my life.</h2>
        <p>This little space is all about celebrating how amazing you are – inside and out.</p>
        <div className="song-player">
          <iframe src="https://open.spotify.com/embed/track/1vzxlhQ3dujloZsqeO3Wei" width="300" height="80" frameBorder="0" allowtransparency="true" allow="encrypted-media"></iframe>
        </div>
        {/* four random heart pieces */}
        {pieces.map((pc, idx) => (
          <button
            key={idx}
            className="heart-piece"
            style={{ left: `${pc.left}%`, top: `${pc.top}%`, backgroundImage: `url(${pc.img})`, zIndex: dragging === idx ? 2000 : 1001 }}
            onClick={() => {
              // move this piece to a new random position with animation
              const newLeft = Math.random() * 70 + 10;
              const newTop = Math.random() * 50 + 15;
              setPieces(prev => prev.map((p, i) => i === idx ? { ...p, left: newLeft, top: newTop } : p));
              // open modal and spawn floating hearts
              setMainImage(pc.img);
              const newHearts = Array.from({ length: 7 }).map(() => ({ left: Math.random() * 80 + 10, top: Math.random() * 60 + 20 }));
              setHearts(newHearts);
              setIsOpen(true);
            }}
            onPointerDown={e => onPointerDown(e, idx)}
            aria-label={`Open picture ${idx + 1}`}
          />
        ))}
      </div>

      {isOpen && (
        <div className="modal" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <img src={mainImage} alt="Us" className="modal-image" />
            <div className="thumbs">
              <img src={our1} alt="t1" className="thumb" onClick={() => setMainImage(our1)} />
              <img src={our2} alt="t2" className="thumb" onClick={() => setMainImage(our2)} />
              <img src={our3} alt="t3" className="thumb" onClick={() => setMainImage(our3)} />
              <img src={our4} alt="t4" className="thumb" onClick={() => setMainImage(our4)} />
            </div>
              {hearts.map((h, i) => (
                <span key={i} className="floating-heart" style={{ left: `${h.left}%`, top: `${h.top}%` }}>❤</span>
              ))}
            <button className="close-btn" onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;