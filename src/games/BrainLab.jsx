
import { useState } from "react";
import {
  ArrowLeft, Brain, CheckCircle2, RotateCcw,
  Trophy, Zap, Lightbulb
} from "lucide-react";
import "./BrainLab.css";

const challenges = [
  {
    title: "Pattern Decoder",
    type: "pattern",
    question: "What number comes next?",
    sequence: "2, 4, 8, 16, ?",
    options: ["18", "24", "32", "30"],
    answer: "32",
    explanation: "Each number is multiplied by 2. 16 × 2 = 32."
  },
  {
    title: "Logic Scanner",
    type: "logic",
    question: "If all developers write code, and Ali is a developer, what is true?",
    sequence: "Developer → Writes Code",
    options: [
      "Ali writes code",
      "Ali is a designer",
      "All code is written by Ali",
      "Nothing can be concluded"
    ],
    answer: "Ali writes code",
    explanation: "Ali belongs to the developer group, so the given rule applies to Ali."
  },
  {
    title: "Algorithm Thinking",
    type: "algorithm",
    question: "Which step should happen first when finding the largest number in a list?",
    sequence: "Find the maximum value",
    options: [
      "Assume the first number is largest",
      "Sort the list alphabetically",
      "Delete the first number",
      "Print a random number"
    ],
    answer: "Assume the first number is largest",
    explanation: "Start with the first value as the current maximum, then compare the remaining values."
  }
];

const memorySequence = ["A", "C", "B", "D"];

export default function BrainLab({ onClose }) {
  const [mode, setMode] = useState("pattern");
  const [answers, setAnswers] = useState({});
  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("codeverse-brain-lab")) || [];
    } catch {
      return [];
    }
  });
  const [memoryInput, setMemoryInput] = useState([]);
  const [memoryDone, setMemoryDone] = useState(false);
  const [feedback, setFeedback] = useState("");

  const xp = completed.length * 100;
  const current = challenges.find((item) => item.type === mode);

  const chooseAnswer = (option) => {
    if (answers[mode]) return;

    if (option === current.answer) {
      const updated = [...new Set([...completed, mode])];
      setCompleted(updated);
      localStorage.setItem("codeverse-brain-lab", JSON.stringify(updated));
      setFeedback("Correct! Your logic is on point. +100 XP");
    } else {
      setFeedback("Not quite! Think it through and try again.");
    }

    setAnswers((prev) => ({ ...prev, [mode]: option }));
  };

  const resetAnswer = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[mode];
      return next;
    });
    setFeedback("");
  };

  const selectMemory = (letter) => {
    if (memoryDone || memoryInput.length >= memorySequence.length) return;

    const next = [...memoryInput, letter];
    setMemoryInput(next);

    if (next.length === memorySequence.length) {
      if (next.every((value, index) => value === memorySequence[index])) {
        const updated = [...new Set([...completed, "memory"])];
        setCompleted(updated);
        localStorage.setItem("codeverse-brain-lab", JSON.stringify(updated));
        setFeedback("Perfect memory! +100 XP");
      } else {
        setFeedback("Sequence doesn't match. Reset and try again.");
      }
      setMemoryDone(true);
    }
  };

  const resetMemory = () => {
    setMemoryInput([]);
    setMemoryDone(false);
    setFeedback("");
  };

  const tabs = [
    { id: "pattern", label: "Pattern Decoder" },
    { id: "logic", label: "Logic Scanner" },
    { id: "algorithm", label: "Algorithm Thinking" },
    { id: "memory", label: "Memory Grid" }
  ];

  return (
    <div className="bl-page">
      <header className="bl-header">
        <button className="bl-back" onClick={onClose}>
          <ArrowLeft size={17} /> Dashboard
        </button>
        <div className="bl-brand"><Brain /> BRAIN <span>LAB</span></div>
        <div className="bl-xp"><Trophy size={16} /> {xp} XP</div>
      </header>

      <main className="bl-main">
        <div className="bl-heading">
          <span className="bl-eyebrow">TRAIN YOUR DEVELOPER MIND</span>
          <h1>Welcome to <span>Brain Lab.</span></h1>
          <p>Think beyond code. Sharpen your logic, memory and problem-solving skills.</p>
        </div>

        <div className="bl-stats">
          <div><strong>{completed.length}/4</strong><span>PUZZLES SOLVED</span></div>
          <div><strong>{xp}</strong><span>XP EARNED</span></div>
          <div><strong>04</strong><span>LAB EXPERIMENTS</span></div>
        </div>

        <div className="bl-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={mode === tab.id ? "active" : ""}
              onClick={() => {
                setMode(tab.id);
                setFeedback("");
              }}
            >
              {tab.label}
              {completed.includes(tab.id === "memory" ? "memory" : tab.id) && (
                <CheckCircle2 size={14} />
              )}
            </button>
          ))}
        </div>

        {mode !== "memory" ? (
          <section className="bl-card">
            <div className="bl-card-top">
              <span><Lightbulb size={15} /> THINKING CHALLENGE</span>
              <span>+100 XP</span>
            </div>

            <div className="bl-visual">{current.sequence}</div>
            <h2>{current.title}</h2>
            <p>{current.question}</p>

            <div className="bl-options">
              {current.options.map((option) => {
                const selected = answers[mode] === option;
                const correct = option === current.answer;

                return (
                  <button
                    key={option}
                    className={[
                      "bl-option",
                      selected && correct ? "correct" : "",
                      selected && !correct ? "wrong" : ""
                    ].join(" ")}
                    onClick={() => chooseAnswer(option)}
                    disabled={Boolean(answers[mode])}
                  >
                    <span>{option}</span>
                    {selected && <CheckCircle2 size={17} />}
                  </button>
                );
              })}
            </div>

            {feedback && (
              <div className={`bl-feedback ${feedback.startsWith("Correct") ? "success" : "error"}`}>
                {feedback}
              </div>
            )}

            {answers[mode] && (
              <div className="bl-explanation">
                <strong>Why?</strong>
                <p>{current.explanation}</p>
                <button onClick={resetAnswer}><RotateCcw size={14} /> Try again</button>
              </div>
            )}
          </section>
        ) : (
          <section className="bl-card">
            <div className="bl-card-top">
              <span><Brain size={15} /> MEMORY EXPERIMENT</span>
              <span>+100 XP</span>
            </div>

            <h2>Memory Grid</h2>
            <p>Remember the sequence <strong>A → C → B → D</strong>, then tap the letters in the same order.</p>

            <div className="bl-memory-sequence">
              {memorySequence.map((letter, index) => (
                <span key={letter}>{letter}</span>
              ))}
            </div>

            <p className="bl-memory-count">
              Your sequence: {memoryInput.length} / {memorySequence.length}
            </p>

            <div className="bl-memory-grid">
              {["A", "B", "C", "D"].map((letter) => (
                <button
                  key={letter}
                  onClick={() => selectMemory(letter)}
                  disabled={memoryDone}
                  className={memoryInput.includes(letter) ? "used" : ""}
                >
                  {letter}
                </button>
              ))}
            </div>

            {feedback && (
              <div className={`bl-feedback ${feedback.startsWith("Perfect") ? "success" : "error"}`}>
                {feedback}
              </div>
            )}

            <button className="bl-reset" onClick={resetMemory}>
              <RotateCcw size={15} /> Reset sequence
            </button>
          </section>
        )}

        <div className="bl-bottom-note">
          <Zap size={17} />
          <span>Every puzzle trains a different part of your problem-solving brain.</span>
        </div>
      </main>
    </div>
  );
}
