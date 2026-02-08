import React from 'react';
import './Memories.css';
import memory1 from '../../images/memory1.jpg';
import memory2 from '../../images/memory2.jpg';
import memory3 from '../../images/memory3.jpg';
import memory4 from '../../images/memory4.jpg';

const Memories = () => {
  const memories = [
    {
      id: 1,
      img: memory1,
      title: "It completes my day to see this girl happy. I want to keep snapping pictures of her to express how much I like this sweet girl after seeing her eyes and smiles. I love you, my sweet pretty princess.",
      desc: "",
      highlight: true
    },
    {
      id: 2,
      img: memory2,
      title: "“nahanap din kita” hits different when finally found your person, when you finally found your person that you can express who you are. gaya ng kantang to kung pano kita pillin nung una, ganon din sa dulo gitna’t simula, “bawat kanan at kaliwa, kung timog o hilaga ang bawat daan ay patungo sayo” i love you lods",
      desc: ""
    },
    {
      id: 3,
      img: memory3,
      title: "Years may pass, but my love for you only grows stronger. Happy monthsary, mylove. Thank you for making me feel loved and letting me feel I’m already enough, It feels surreal because you are the first girl that made me feel this way. I remember when the first time we’ve met it so unexpected, Thank you for choosing me as well. Sorry if we’ve had tampuhan before our monthsary and didn’t celebrate our monthsary in this very special date. Sana alam mo na mas minamahal kita sa kada araw na magkaaway tayo.",
      desc: ""
    },
    {
      id: 4,
      img: memory4,
      title: "To my favorite person and future wife. Although five months isn’t long, I’ve never been happier to be fortunate enough to have someone as kind and considerate as you. Even in difficult times, you will always be my first choice. Your grin is my favorite thing about you, so I can assure you that I will make you smile every day no matter what. I cherish you.",
      desc: ""
    }
  ];

  return (
    <section id="memories" className="memories">
      <h2>Our Precious Moments</h2>
      <div className="memories-grid">
        {memories.map(mem => (
          <div key={mem.id} className={`memory-card ${mem.highlight ? 'highlight-pink' : ''}`}>
            <img src={mem.img} alt={mem.title} className="memory-img" />
            <div className="memory-details">
              <h3>{mem.title}</h3>
              {mem.date && <p className="memory-date">{mem.date}</p>}
              {mem.desc && <p className="memory-desc">{mem.desc}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Memories;