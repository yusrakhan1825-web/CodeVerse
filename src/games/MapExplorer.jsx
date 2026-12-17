
import { useState, useEffect, useCallback } from "react";
import "./MapExplorer.css";

const LEVEL = [
  "#############",
  "#S....#.....#",
  "#.#...#..C..#",
  "#.#.........#",
  "#...##...#..#",
  "#C......#...#",
  "#..#....#C..#",
  "#...........#",
  "#.....G.....#",
  "#############",
];

const START = { x: 1, y: 1 };

export default function MapExplorer({ onClose }) {
  const [player, setPlayer] = useState(START);
  const [collected, setCollected] = useState([]);
  const [won, setWon] = useState(false);
  const [message, setMessage] = useState("Find all 3 crystals and reach the portal!");

  const move = useCallback((dx, dy) => {
    if (won) return;

    const x = player.x + dx;
    const y = player.y + dy;
    const tile = LEVEL[y]?.[x];

    if (!tile || tile === "#") return;

    if (tile === "G" && collected.length < 3) {
      setMessage(`You need ${3 - collected.length} more crystals!`);
      return;
    }

    setPlayer({ x, y });

    if (tile === "C" && !collected.includes(`${x}-${y}`)) {
      setCollected(prev => [...prev, `${x}-${y}`]);
      setMessage("Crystal collected! ✨");
    } else if (tile === "G") {
      setWon(true);
      setMessage("You escaped the Mystic Forest! 🎉");
    } else {
      setMessage("Keep exploring...");
    }
  }, [player, collected, won]);

  useEffect(() => {
    const handleKey = (e) => {
      const keys = {
        ArrowUp: [0, -1],
        w: [0, -1],
        ArrowDown: [0, 1],
        s: [0, 1],
        ArrowLeft: [-1, 0],
        a: [-1, 0],
        ArrowRight: [1, 0],
        d: [1, 0],
      };

      const direction = keys[e.key];
      if (direction) {
        e.preventDefault();
        move(direction[0], direction[1]);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [move]);

  const reset = () => {
    setPlayer(START);
    setCollected([]);
    setWon(false);
    setMessage("Find all 3 crystals and reach the portal!");
  };

  return (
    <div className="map-game">
      <div className="map-topbar">
        <button onClick={onClose} className="map-back">← Back</button>
        <div className="map-brand">CODEVERSE <span>MAP EXPLORER</span></div>
        <button onClick={reset} className="map-reset">↻ Restart</button>
      </div>

      <div className="map-heading">
        <span className="map-level">WORLD 01 / LEVEL 01</span>
        <h1>MYSTIC <span>FOREST</span></h1>
        <p>Explore the lost forest. Find the crystals. Unlock the portal.</p>
      </div>

      <div className="map-stats">
        <div>💎 CRYSTALS <strong>{collected.length}/3</strong></div>
        <div>📍 LOCATION <strong>{player.x}, {player.y}</strong></div>
        <div>🏆 REWARD <strong>300 XP</strong></div>
      </div>

      <div className="map-board">
        {LEVEL.map((row, y) =>
          [...row].map((tile, x) => {
            const isPlayer = player.x === x && player.y === y;
            const isCollected = collected.includes(`${x}-${y}`);

            let content = "";
            let className = "map-tile";

            if (tile === "#") {
              content = "🌲";
              className += " map-wall";
            } else if (tile === "C" && !isCollected) {
              content = "💎";
              className += " map-crystal";
            } else if (tile === "G") {
              content = "🌀";
              className += " map-portal";
            } else {
              content = "·";
              className += " map-path";
            }

            if (isPlayer) {
              content = "🧙";
              className += " map-player";
            }

            return (
              <div className={className} key={`${x}-${y}`}>
                {content}
              </div>
            );
          })
        )}
      </div>

      <div className="map-message">{won ? "🏆 " : "⚡ "}{message}</div>

      <div className="map-controls">
        <span>MOVE YOUR CHARACTER</span>
        <div className="map-dpad">
          <button onClick={() => move(0, -1)}>↑</button>
          <div>
            <button onClick={() => move(-1, 0)}>←</button>
            <button onClick={() => move(0, 1)}>↓</button>
            <button onClick={() => move(1, 0)}>→</button>
          </div>
        </div>
        <small>Use WASD or Arrow Keys</small>
      </div>

      {won && (
        <div className="map-win">
          <div className="map-win-card">
            <div>🏆</div>
            <h2>LEVEL COMPLETE!</h2>
            <p>You discovered the Mystic Forest.</p>
            <strong>+300 XP</strong>
            <button onClick={reset}>PLAY AGAIN</button>
            <button onClick={onClose}>BACK TO CODEVERSE</button>
          </div>
        </div>
      )}
    </div>
  );
}
