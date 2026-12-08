import { useState, useEffect } from "react";
import "./App.css";

const quizQuestions = [
  { q: "Which language is used to style websites?", a: ["HTML", "CSS", "Python", "Java"], correct: "CSS" },
  { q: "What does React help us build?", a: ["Web interfaces", "Databases", "Operating systems", "Hardware"], correct: "Web interfaces" },
  { q: "Which company developed JavaScript?", a: ["Microsoft", "Netscape", "Google", "Apple"], correct: "Netscape" },
  { q: "What does HTML stand for?", a: ["Hyper Text Markup Language", "High Text Machine Language", "Home Tool Markup Language", "Hyperlinks Text Mode"], correct: "Hyper Text Markup Language" },
  { q: "Which symbol is used for comments in JavaScript?", a: ["//", "##", "<!--", "**"], correct: "//" }
];

const games = [
  { id: "memory", icon: "🧠", name: "Memory Match", description: "Test your memory and match the cards.", color: "#a855f7" },
  { id: "tic", icon: "⭕", name: "Tic Tac Toe", description: "Challenge yourself in this classic game.", color: "#06b6d4" },
  { id: "quiz", icon: "⚡", name: "Quick Quiz", description: "Answer questions and earn points.", color: "#ec4899" }
];

function App() {
  const [game, setGame] = useState("home");
  const [scores, setScores] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("neonScores")) || [];
    } catch {
      return [];
    }
  });

  const [sound, setSound] = useState(true);

  function saveScore(name, points) {
    const updated = [...scores, { name, points, date: Date.now() }]
      .sort((a, b) => b.points - a.points)
      .slice(0, 10);
    setScores(updated);
    localStorage.setItem("neonScores", JSON.stringify(updated));
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">NEON<span>ARCADE</span> 🎮</div>
        <div className="navlinks">
          <button onClick={() => setGame("home")}>Home</button>
          <button onClick={() => document.getElementById("games")?.scrollIntoView({ behavior: "smooth" })}>Games</button>
          <button onClick={() => document.getElementById("leaderboard")?.scrollIntoView({ behavior: "smooth" })}>Leaderboard</button>
        </div>
        <button className="sound" onClick={() => setSound(!sound)}>
          {sound ? "🔊 Sound On" : "🔇 Sound Off"}
        </button>
      </nav>

      {game === "home" ? (
        <>
          <header className="hero">
            <div className="hero-tag">✦ YOUR NEXT GAMING DESTINATION ✦</div>
            <h1>LEVEL UP YOUR<br /><span>GAME WORLD.</span></h1>
            <p>Play. Challenge. Score. Repeat.</p>
            <p className="subtext">Enter the ultimate mini gaming universe. Are you ready?</p>
            <button className="main-button" onClick={() => document.getElementById("games")?.scrollIntoView({ behavior: "smooth" })}>
              EXPLORE GAMES <span>→</span>
            </button>
            <div className="hero-symbol">👾</div>
          </header>

          <section className="stats">
            <div><strong>03</strong><span>MINI GAMES</span></div>
            <div><strong>∞</strong><span>FUN TO PLAY</span></div>
            <div><strong>🏆</strong><span>HIGH SCORES</span></div>
          </section>

          <section className="games-section" id="games">
            <div className="section-heading">
              <span>CHOOSE YOUR CHALLENGE</span>
              <h2>ARCADE <span>GAMES</span></h2>
              <p>Pick a game and show your skills.</p>
            </div>
            <div className="game-grid">
              {games.map((item) => (
                <div className="game-card" key={item.id}>
                  <div className="game-icon" style={{ color: item.color }}>{item.icon}</div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <button style={{ background: item.color }} onClick={() => setGame(item.id)}>
                    PLAY NOW →
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="leaderboard" id="leaderboard">
            <div className="section-heading">
              <span>YOUR BEST PERFORMANCE</span>
              <h2>TOP <span>SCORES</span></h2>
            </div>
            {scores.length === 0 ? (
              <p className="empty">🏆 No scores yet. Play a game to get on the board!</p>
            ) : scores.map((item, i) => (
              <div className="score-row" key={item.date}>
                <span>#{i + 1}</span>
                <span>{item.name}</span>
                <strong>{item.points} points</strong>
              </div>
            ))}
          </section>
        </>
      ) : (
        <main className="game-area">
          <button className="back-button" onClick={() => setGame("home")}>← BACK TO ARCADE</button>
          {game === "memory" && <MemoryGame onScore={saveScore} />}
          {game === "tic" && <TicGame onScore={saveScore} />}
          {game === "quiz" && <QuizGame onScore={saveScore} />}
        </main>
      )}

      <footer>© 2026 NEON ARCADE · MADE FOR GAMERS 💜</footer>
    </div>
  );
}

function MemoryGame({ onScore }) {
  const symbols = ["🚀", "🎮", "👾", "⭐", "💎", "🔥"];
  const [cards, setCards] = useState(() => shuffle([...symbols, ...symbols]));
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [finished, setFinished] = useState(false);

  function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
  }

  function flipCard(index) {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index) || finished) return;
    const next = [...flipped, index];
    setFlipped(next);
    if (next.length === 2) {
      setMoves(m => m + 1);
      if (cards[next[0]] === cards[next[1]]) {
        const updated = [...matched, ...next];
        setMatched(updated);
        setFlipped([]);
        if (updated.length === cards.length) {
          setFinished(true);
          onScore("Memory Match", Math.max(10, 120 - moves * 5));
        }
      } else {
        setTimeout(() => setFlipped([]), 750);
      }
    }
  }

  function restart() {
    setCards(shuffle([...symbols, ...symbols]));
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setFinished(false);
  }

  return (
    <div className="game-box">
      <h2>🧠 MEMORY MATCH</h2>
      <p>Find all matching pairs!</p>
      <h3>Moves: {moves}</h3>
      <div className="memory-grid">
        {cards.map((card, i) => (
          <button className={`memory-card ${flipped.includes(i) || matched.includes(i) ? "revealed" : ""}`} key={i} onClick={() => flipCard(i)}>
            {flipped.includes(i) || matched.includes(i) ? card : "?"}
          </button>
        ))}
      </div>
      {finished && <h3 className="win">🎉 You completed the game!</h3>}
      <button className="main-button" onClick={restart}>RESTART GAME</button>
    </div>
  );
}

function TicGame({ onScore }) {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [turn, setTurn] = useState("X");
  const [saved, setSaved] = useState(false);

  const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const winner = lines.find(line => board[line[0]] && board[line[0]] === board[line[1]] && board[line[1]] === board[line[2]]);
  const result = winner ? board[winner[0]] + " WINS!" : board.every(Boolean) ? "IT'S A DRAW!" : "";

  function play(index) {
    if (board[index] || result) return;
    const updated = [...board];
    updated[index] = turn;
    setBoard(updated);
    setTurn(turn === "X" ? "O" : "X");
    if (lines.some(line => line.every(i => updated[i] === "X"))) {
      onScore("Tic Tac Toe", 50);
      setSaved(true);
    } else if (lines.some(line => line.every(i => updated[i] === "O"))) {
      onScore("Tic Tac Toe", 50);
      setSaved(true);
    }
  }

  function restart() {
    setBoard(Array(9).fill(""));
    setTurn("X");
    setSaved(false);
  }

  return (
    <div className="game-box">
      <h2>⭕ TIC TAC TOE</h2>
      <p>Two players · Take turns</p>
      <h3>{result || `Player ${turn}'s turn`}</h3>
      <div className="tic-grid">
        {board.map((cell, i) => <button key={i} onClick={() => play(i)}>{cell}</button>)}
      </div>
      {result && <h3 className="win">{result}</h3>}
      <button className="main-button" onClick={restart}>RESTART GAME</button>
    </div>
  );
}

function QuizGame({ onScore }) {
  const [question, setQuestion] = useState(0);
  const [points, setPoints] = useState(0);
  const [selected, setSelected] = useState("");
  const [finished, setFinished] = useState(false);

  function answer(option) {
    if (selected || finished) return;
    setSelected(option);
    if (option === quizQuestions[question].correct) setPoints(p => p + 10);
  }

  function next() {
    if (question === quizQuestions.length - 1) {
      setFinished(true);
      onScore("Quick Quiz", points);
    } else {
      setQuestion(q => q + 1);
      setSelected("");
    }
  }

  function restart() {
    setQuestion(0);
    setPoints(0);
    setSelected("");
    setFinished(false);
  }

  return (
    <div className="game-box">
      <h2>⚡ QUICK QUIZ</h2>
      {finished ? (
        <>
          <h3 className="win">🎉 Quiz completed!</h3>
          <h2>Your score: {points}/50</h2>
          <button className="main-button" onClick={restart}>PLAY AGAIN</button>
        </>
      ) : (
        <>
          <p>Question {question + 1} of {quizQuestions.length}</p>
          <h3>{quizQuestions[question].q}</h3>
          <div className="answers">
            {quizQuestions[question].a.map(option => (
              <button key={option} className={selected === option ? (option === quizQuestions[question].correct ? "correct" : "wrong") : ""} onClick={() => answer(option)}>{option}</button>
            ))}
          </div>
          {selected && <button className="main-button" onClick={next}>{question === 4 ? "FINISH QUIZ" : "NEXT QUESTION →"}</button>}
          <p>Score: {points}</p>
        </>
      )}
    </div>
  );
}

export default App;