import React, { useState, useEffect } from 'react';
import './Countdown.css';

// Compute the next upcoming special date (monthIndex: 0-11, day: 1-31)
const getNextDate = (monthIndex = 5, day = 15) => {
  const now = new Date();
  let target = new Date(now.getFullYear(), monthIndex, day);
  if (target <= now) {
    target = new Date(now.getFullYear() + 1, monthIndex, day);
  }
  return target;
};

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Target anniversary: May 2 (monthIndex 4, day 2)
    const targetDate = getNextDate(4, 2);

    const update = () => {
      const now = new Date();
      const diff = targetDate - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="countdown" className="countdown">
      <h2>Until Our Anniversary</h2>
      <div className="countdown-grid">
        <div className="countdown-card">
          <p className="number">{timeLeft.days}</p>
          <p className="label">Days</p>
        </div>
        <div className="countdown-card">
          <p className="number">{timeLeft.hours}</p>
          <p className="label">Hours</p>
        </div>
        <div className="countdown-card">
          <p className="number">{timeLeft.minutes}</p>
          <p className="label">Minutes</p>
        </div>
        <div className="countdown-card">
          <p className="number">{timeLeft.seconds}</p>
          <p className="label">Seconds</p>
        </div>
      </div>
    </section>
  );
};

export default Countdown;
