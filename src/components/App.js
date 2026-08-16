import React, { useState } from 'react';
import '../styles/App.css';

const getLevelConfig = (level) => {
  switch (level) {
    case 'easy':
      return { numPairs: 4, numTiles: 8 };
    case 'normal':
      return { numPairs: 8, numTiles: 16 };
    case 'hard':
      return { numPairs: 16, numTiles: 32 };
    default:
      return { numPairs: 4, numTiles: 8 };
  }
};

const createCards = (level) => {
  const { numPairs } = getLevelConfig(level);
  const cards = [];
  for (let i = 1; i <= numPairs; i++) {
    cards.push({ id: `c-${i}-a`, value: i, isFlipped: false, isMatched: false });
    cards.push({ id: `c-${i}-b`, value: i, isFlipped: false, isMatched: false });
  }
  // Shuffle cards
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
};

const App = () => {
  const [level, setLevel] = useState('easy');
  const [cards, setCards] = useState(() => createCards('easy'));
  const [flipped, setFlipped] = useState([]);
  const [attempts, setAttempts] = useState(0);

  const resetGame = (newLevel) => {
    setLevel(newLevel);
    setCards(createCards(newLevel));
    setFlipped([]);
    setAttempts(0);
  };

  const handleLevelChange = (e) => {
    const selectedLevel = e.target.value || e.target.id;
    resetGame(selectedLevel);
  };

  const handleCardClick = (index) => {
    if (flipped.length === 2) return;
    if (cards[index].isFlipped || cards[index].isMatched) return;

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setAttempts((prev) => prev + 1);
      const [firstIdx, secondIdx] = newFlipped;
      if (newCards[firstIdx].value === newCards[secondIdx].value) {
        newCards[firstIdx].isMatched = true;
        newCards[secondIdx].isMatched = true;
        setCards([...newCards]);
        setFlipped([]);
      } else {
        setTimeout(() => {
          newCards[firstIdx].isFlipped = false;
          newCards[secondIdx].isFlipped = false;
          setCards([...newCards]);
          setFlipped([]);
        }, 800);
      }
    }
  };

  const isAllSolved = cards.length > 0 && cards.every((c) => c.isMatched);

  return (
    <div id="main">
      <h1>Memory Matching Game</h1>

      {/* Levels Selection Container */}
      <div className="levels_container" style={{ marginBottom: '20px', display: 'flex', gap: '15px', alignItems: 'center' }}>
        <label htmlFor="easy" style={{ cursor: 'pointer', fontWeight: level === 'easy' ? 'bold' : 'normal' }}>
          <input
            type="radio"
            id="easy"
            name="level"
            value="easy"
            checked={level === 'easy'}
            onChange={handleLevelChange}
            onClick={() => resetGame('easy')}
          />
          Easy (8 tiles)
        </label>

        <label htmlFor="normal" style={{ cursor: 'pointer', fontWeight: level === 'normal' ? 'bold' : 'normal' }}>
          <input
            type="radio"
            id="normal"
            name="level"
            value="normal"
            checked={level === 'normal'}
            onChange={handleLevelChange}
            onClick={() => resetGame('normal')}
          />
          Normal (16 tiles)
        </label>

        <label htmlFor="hard" style={{ cursor: 'pointer', fontWeight: level === 'hard' ? 'bold' : 'normal' }}>
          <input
            type="radio"
            id="hard"
            name="level"
            value="hard"
            checked={level === 'hard'}
            onChange={handleLevelChange}
            onClick={() => resetGame('hard')}
          />
          Hard (32 tiles)
        </label>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <span>Attempts: {attempts}</span>
      </div>

      {isAllSolved && (
        <div className="all-solved-msg" style={{ marginBottom: '15px', color: 'green', fontSize: '1.2em', fontWeight: 'bold' }}>
          All Solved! Completed in {attempts} attempts.
        </div>
      )}

      {/* Cells Grid Container */}
      <div
        className="cells_container"
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${level === 'easy' ? 4 : level === 'normal' ? 4 : 8}, 80px)`,
          gap: '10px',
          marginTop: '10px'
        }}
      >
        {cards.map((card, idx) => (
          <div
            key={card.id + idx}
            className={`cell ${card.isFlipped || card.isMatched ? 'flipped' : ''}`}
            onClick={() => handleCardClick(idx)}
            style={{
              width: '80px',
              height: '80px',
              backgroundColor: card.isMatched
                ? '#28a745'
                : card.isFlipped
                ? '#007bff'
                : '#343a40',
              color: '#fff',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontSize: '1.5em',
              fontWeight: 'bold',
              borderRadius: '8px',
              cursor: card.isFlipped || card.isMatched ? 'default' : 'pointer',
              userSelect: 'none'
            }}
          >
            {card.isFlipped || card.isMatched ? card.value : '?'}
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
