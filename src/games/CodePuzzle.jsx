
import { useState } from "react";
import {
  ArrowLeft, ArrowUp, ArrowDown, CheckCircle2,
  Code2, RotateCcw, Trophy, Zap, Lock
} from "lucide-react";
import "./CodePuzzle.css";

const puzzles = [
  {
    title: "Build a JavaScript Function",
    description: "Arrange these lines to create a function that adds two numbers.",
    hint: "A function starts with the function keyword and returns a result.",
    lines: [
      "function add(a, b) {",
      "  return a + b;",
      "}"
    ],
    shuffled: [
      "}",
      "function add(a, b) {",
      "  return a + b;"
    ],
    explanation: "A function is declared first, its body contains the return statement, and then it closes."
  },
  {
    title: "Find the Correct Loop",
    description: "Arrange the code to print numbers from 1 to 3.",
    hint: "A for loop has initialization, condition and increment.",
    lines: [
      "for (let i = 1; i <= 3; i++) {",
      "  console.log(i);",
      "}"
    ],
    shuffled: [
      "  console.log(i);",
      "}",
      "for (let i = 1; i <= 3; i++) {"
    ],
    explanation: "The loop starts at 1, runs while i is at most 3, and increases i after each round."
  },
  {
    title: "Create an If Statement",
    description: "Arrange the lines to check whether a number is positive.",
    hint: "The condition goes inside the parentheses after if.",
    lines: [
      "let number = 5;",
      "if (number > 0) {",
      "  console.log('Positive');",
      "}"
    ],
    shuffled: [
      "  console.log('Positive');",
      "let number = 5;",
      "}",
      "if (number > 0) {"
    ],
    explanation: "The variable is created first, then the if condition checks whether it is greater than zero."
  }
];

const STORAGE_KEY = "codeverse-code-puzzles";

export default function CodePuzzles({ onClose }) {
  const [level, setLevel] = useState(0);
  const [order, setOrder] = useState(puzzles[0].shuffled);
  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });
  const [message, setMessage] = useState("");
  const [showHint, setShowHint] = useState(false);

  const puzzle = puzzles[level];
  const isDone = completed.includes(level);
  const xp = completed.length * 100;

  const moveLine = (index, direction) => {
    const next = [...order];
    const target = index + direction;

    if (target < 0 || target >= next.length) return;

    [next[index], next[target]] = [next[target], next[index]];
    setOrder(next);
    setMessage("");
  };

  const checkAnswer = () => {
    const correct = order.every((line, index) => line === puzzle.lines[index]);

    if (!correct) {
      setMessage("Not quite! Check the order and try again.");
      return;
    }

    if (!completed.includes(level)) {
      const updated = [...completed, level];
      setCompleted(updated);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    }

    setMessage("Correct! You solved the coding puzzle. +100 XP");
  };

  const nextPuzzle = () => {
    const next = (level + 1) % puzzles.length;
    setLevel(next);
    setOrder(puzzles[next].shuffled);
    setMessage("");
    setShowHint(false);
  };

  const resetPuzzle = () => {
    setOrder(puzzle.shuffled);
    setMessage("");
  };

  return (
    <div className="cp-page">
      <header className="cp-header">
        <button className="cp-back" onClick={onClose}>
          <ArrowLeft size={17} /> Dashboard
        </button>
        <div className="cp-brand"><Code2 /> CODE <span>PUZZLES</span></div>
        <div className="cp-xp"><Trophy size={17} /> {xp} XP</div>
      </header>

      <main className="cp-main">
        <div className="cp-heading">
          <span className="cp-eyebrow">THE DEVELOPER'S PUZZLE ROOM</span>
          <h1>Think. <span>Arrange.</span> Execute.</h1>
          <p>Put the code in the correct order to solve each programming challenge.</p>
        </div>

        <div className="cp-progress">
          <div>
            <span>PUZZLE PROGRESS</span>
            <strong>{completed.length} / {puzzles.length} COMPLETED</strong>
          </div>
          <div className="cp-progress-track">
            <span style={{ width: `${(completed.length / puzzles.length) * 100}%` }} />
          </div>
        </div>

        <section className="cp-card">
          <div className="cp-card-top">
            <span className="cp-level">PUZZLE 0{level + 1}</span>
            <span className="cp-reward"><Zap size={14} /> +100 XP</span>
          </div>

          <h2>{puzzle.title}</h2>
          <p className="cp-description">{puzzle.description}</p>

          <div className="cp-editor">
            <div className="cp-editor-bar">
              <span><i /> <i /> <i /></span>
              <span>solution.js</span>
              <span>JavaScript</span>
            </div>

            <div className="cp-code-lines">
              {order.map((line, index) => (
                <div className="cp-code-line" key={`${line}-${index}`}>
                  <span className="cp-line-number">{index + 1}</span>
                  <code>{line}</code>
                  <div className="cp-line-controls">
                    <button
                      onClick={() => moveLine(index, -1)}
                      disabled={index === 0}
                      aria-label="Move line up"
                    >
                      <ArrowUp size={15} />
                    </button>
                    <button
                      onClick={() => moveLine(index, 1)}
                      disabled={index === order.length - 1}
                      aria-label="Move line down"
                    >
                      <ArrowDown size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="cp-actions">
            <button className="cp-hint-btn" onClick={() => setShowHint(!showHint)}>
              {showHint ? "Hide hint" : "Need a hint?"}
            </button>
            <button className="cp-reset" onClick={resetPuzzle}>
              <RotateCcw size={15} /> Reset
            </button>
            <button className="cp-check" onClick={checkAnswer}>
              <CheckCircle2 size={17} /> Check Solution
            </button>
          </div>

          {showHint && <div className="cp-hint">{puzzle.hint}</div>}

          {message && (
            <div className={`cp-message ${message.startsWith("Correct") ? "success" : "error"}`}>
              {message}
            </div>
          )}

          {isDone && (
            <div className="cp-explanation">
              <strong><CheckCircle2 size={16} /> Puzzle solved!</strong>
              <p>{puzzle.explanation}</p>
            </div>
          )}

          <div className="cp-footer">
            <span>{isDone ? "COMPLETED" : "IN PROGRESS"}</span>
            <button onClick={nextPuzzle}>
              {level === puzzles.length - 1 ? "Start Again" : "Next Puzzle"} →
            </button>
          </div>
        </section>

        <div className="cp-level-list">
          {puzzles.map((item, index) => (
            <button
              key={item.title}
              className={level === index ? "active" : ""}
              onClick={() => {
                setLevel(index);
                setOrder(item.shuffled);
                setMessage("");
                setShowHint(false);
              }}
            >
              {completed.includes(index)
                ? <CheckCircle2 size={16} />
                : <Lock size={15} />}
              Puzzle {index + 1}
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
