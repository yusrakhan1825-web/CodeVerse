
import { useState } from "react";
import {
  Database, Terminal, ShieldCheck, Zap, Trophy,
  ArrowLeft, Play, RotateCcw, CheckCircle2,
  XCircle, ChevronRight, Cpu, Sparkles, Lock,
  Layers, Code2
} from "lucide-react";
import "./DatabaseWars.css";

const missions = [
  {
    title: "Data Core",
    subtitle: "Discover the database universe",
    level: "BEGINNER",
    color: "cyan",
    icon: Database,
    description: "Learn how databases organize information.",
    questions: [
      {
        question: "Which SQL command is used to retrieve data?",
        code: "_____ * FROM students;",
        options: ["GET", "SELECT", "FETCH ALL", "SHOW"],
        answer: "SELECT",
        explanation: "SELECT retrieves data from a database table."
      },
      {
        question: "What is a row in a database table?",
        code: "students (id, name, age)",
        options: ["A complete record", "A column heading", "A database", "A query"],
        answer: "A complete record",
        explanation: "A row represents one complete record in a table."
      }
    ]
  },
  {
    title: "Query Dimension",
    subtitle: "Master the power of SQL",
    level: "BEGINNER",
    color: "purple",
    icon: Terminal,
    description: "Use SQL commands to find specific information.",
    questions: [
      {
        question: "Which clause filters records?",
        code: "SELECT * FROM users _____ age > 18;",
        options: ["ORDER BY", "WHERE", "GROUP BY", "LIMIT"],
        answer: "WHERE",
        explanation: "WHERE filters records based on a condition."
      },
      {
        question: "Which command sorts results?",
        code: "SELECT * FROM users _____ name ASC;",
        options: ["SORT", "FILTER", "ORDER BY", "ARRANGE"],
        answer: "ORDER BY",
        explanation: "ORDER BY sorts results in ascending or descending order."
      }
    ]
  },
  {
    title: "Relation Rift",
    subtitle: "Connect the data universe",
    level: "INTERMEDIATE",
    color: "blue",
    icon: Layers,
    description: "Discover how multiple tables connect.",
    questions: [
      {
        question: "Which JOIN returns matching records from both tables?",
        code: "SELECT * FROM A _____ JOIN B ON A.id = B.id;",
        options: ["LEFT", "INNER", "FULL", "CROSS"],
        answer: "INNER",
        explanation: "INNER JOIN returns rows where the join condition matches in both tables."
      },
      {
        question: "What uniquely identifies a record in a table?",
        code: "Which key identifies each row?",
        options: ["Foreign Key", "Primary Key", "Duplicate Key", "Sort Key"],
        answer: "Primary Key",
        explanation: "A primary key uniquely identifies each record."
      }
    ]
  },
  {
    title: "Data Defense",
    subtitle: "Protect the database system",
    level: "INTERMEDIATE",
    color: "pink",
    icon: ShieldCheck,
    description: "Understand constraints and data integrity.",
    questions: [
      {
        question: "Which constraint prevents NULL values?",
        code: "name VARCHAR(100) _____",
        options: ["UNIQUE", "NOT NULL", "DEFAULT", "CHECK"],
        answer: "NOT NULL",
        explanation: "NOT NULL ensures a column cannot contain NULL values."
      },
      {
        question: "Which constraint ensures unique values?",
        code: "email VARCHAR(100) _____",
        options: ["UNIQUE", "DEFAULT", "NULL", "INDEX ONLY"],
        answer: "UNIQUE",
        explanation: "UNIQUE prevents duplicate values in a column or column combination."
      }
    ]
  },
  {
    title: "Final Dimension",
    subtitle: "Restore the central database",
    level: "ADVANCED",
    color: "gold",
    icon: Zap,
    description: "Complete your final database challenges.",
    questions: [
      {
        question: "Which function counts records?",
        code: "SELECT _____(*) FROM orders;",
        options: ["SUM", "TOTAL", "COUNT", "NUMBER"],
        answer: "COUNT",
        explanation: "COUNT(*) returns the number of rows."
      },
      {
        question: "Which command changes existing records?",
        code: "_____ users SET active = 1 WHERE id = 5;",
        options: ["CHANGE", "UPDATE", "ALTER", "MODIFY"],
        answer: "UPDATE",
        explanation: "UPDATE modifies existing records in a table."
      }
    ]
  }
];

export default function DatabaseWars({ onClose }) {
  const [screen, setScreen] = useState("intro");
  const [missionIndex, setMissionIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [feedback, setFeedback] = useState("");
  const [completed, setCompleted] = useState([]);
  const [xp, setXp] = useState(0);
  const [score, setScore] = useState(0);

  const mission = missions[missionIndex];
  const question = mission.questions[questionIndex];
  const totalQuestions = missions.reduce(
    (total, item) => total + item.questions.length, 0
  );

  const progress = Math.round(
    (completed.length / missions.length) * 100
  );

  const startMission = (index) => {
    setMissionIndex(index);
    setQuestionIndex(0);
    setSelected("");
    setFeedback("");
    setScreen("game");
  };

  const checkAnswer = () => {
    if (!selected || feedback) return;

    if (selected === question.answer) {
      setFeedback("correct");
      setXp(value => value + 50);
      setScore(value => value + 100);
    } else {
      setFeedback("wrong");
    }
  };

  const nextQuestion = () => {
    if (feedback !== "correct") return;

    if (questionIndex < mission.questions.length - 1) {
      setQuestionIndex(value => value + 1);
      setSelected("");
      setFeedback("");
    } else {
      const nextCompleted = completed.includes(missionIndex)
        ? completed
        : [...completed, missionIndex];

      setCompleted(nextCompleted);
      setXp(value => value + 100);

      if (nextCompleted.length === missions.length) {
        setScreen("victory");
      } else {
        setScreen("missionComplete");
      }
    }
  };

  const resetGame = () => {
    setScreen("intro");
    setMissionIndex(0);
    setQuestionIndex(0);
    setSelected("");
    setFeedback("");
    setCompleted([]);
    setXp(0);
    setScore(0);
  };

  return (
    <div className="dw-game">
      <div className="dw-background">
        <div className="dw-grid"></div>
        <div className="dw-orb dw-orb-one"></div>
        <div className="dw-orb dw-orb-two"></div>
        <div className="dw-stars"></div>
      </div>

      <header className="dw-header">
        <button className="dw-back" onClick={onClose}>
          <ArrowLeft size={17} />
          EXIT GAME
        </button>

        <div className="dw-brand">
          <div className="dw-brand-icon"><Database size={21} /></div>
          <div>
            <strong>DATABASE <span>WARS</span></strong>
            <small>THE DATA DIMENSION</small>
          </div>
        </div>

        <div className="dw-xp">
          <Zap size={16} />
          {xp} XP
        </div>
      </header>

      <main className="dw-main">

        {screen === "intro" && (
          <section className="dw-intro">
            <div className="dw-intro-copy">
              <div className="dw-eyebrow">
                <Sparkles size={14} /> CODEVERSE ORIGINAL GAME
              </div>

              <h1>
                ENTER THE
                <span> DATA DIMENSION.</span>
              </h1>

              <p>
                A digital universe is collapsing. Restore its database
                systems, solve SQL challenges and become the ultimate
                Data Commander.
              </p>

              <div className="dw-intro-stats">
                <div><strong>05</strong><span>MISSIONS</span></div>
                <div><strong>{totalQuestions}</strong><span>CHALLENGES</span></div>
                <div><strong>750</strong><span>XP AVAILABLE</span></div>
              </div>

              <button
                className="dw-primary"
                onClick={() => setScreen("missions")}
              >
                <Play size={18} fill="currentColor" />
                ENTER THE UNIVERSE
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="dw-reactor-scene">
              <div className="dw-reactor">
                <div className="dw-ring dw-ring-one"></div>
                <div className="dw-ring dw-ring-two"></div>
                <div className="dw-ring dw-ring-three"></div>
                <div className="dw-core">
                  <Database size={58} />
                  <span>DATA</span>
                </div>
                <div className="dw-data-cube cube-one"></div>
                <div className="dw-data-cube cube-two"></div>
                <div className="dw-data-cube cube-three"></div>
              </div>
              <div className="dw-reactor-label">
                <span></span> CENTRAL DATABASE ONLINE
              </div>
            </div>
          </section>
        )}

        {screen === "missions" && (
          <section className="dw-missions">
            <div className="dw-section-top">
              <div>
                <div className="dw-eyebrow">YOUR JOURNEY STARTS HERE</div>
                <h2>Choose your <span>dimension</span></h2>
                <p>Complete each mission to unlock the next one.</p>
              </div>
              <div className="dw-progress-box">
                <strong>{progress}%</strong>
                <span>UNIVERSE RESTORED</span>
                <div className="dw-progress-track">
                  <div style={{ width: `${progress}%` }}></div>
                </div>
              </div>
            </div>

            <div className="dw-mission-grid">
              {missions.map((item, index) => {
                const Icon = item.icon;
                const isDone = completed.includes(index);
                const isLocked =
                  index > 0 && !completed.includes(index - 1);

                return (
                  <article
                    className={`dw-mission-card ${item.color} ${isLocked ? "locked" : ""}`}
                    key={item.title}
                  >
                    <div className="dw-card-top">
                      <span>DIMENSION 0{index + 1}</span>
                      {isDone ? (
                        <CheckCircle2 size={19} />
                      ) : isLocked ? (
                        <Lock size={18} />
                      ) : (
                        <span className="dw-live-dot"></span>
                      )}
                    </div>

                    <div className="dw-mission-icon">
                      <Icon size={31} />
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <span className="dw-level">{item.level}</span>

                    <button
                      disabled={isLocked || isDone}
                      onClick={() => startMission(index)}
                    >
                      {isDone ? "COMPLETED" : isLocked ? "LOCKED" : "ENTER MISSION"}
                      {!isLocked && !isDone && <ChevronRight size={16} />}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {screen === "game" && (
          <section className="dw-game-screen">
            <div className="dw-game-heading">
              <button className="dw-back" onClick={() => setScreen("missions")}>
                <ArrowLeft size={16} /> MISSIONS
              </button>
              <span>DIMENSION 0{missionIndex + 1}</span>
            </div>

            <div className="dw-game-layout">
              <aside className="dw-side-panel">
                <div className="dw-side-icon">
                  <mission.icon size={28} />
                </div>
                <h3>{mission.title}</h3>
                <p>{mission.subtitle}</p>

                <div className="dw-side-status">
                  <span>MISSION PROGRESS</span>
                  <strong>{questionIndex + 1}/{mission.questions.length}</strong>
                  <div className="dw-progress-track">
                    <div style={{
                      width: `${((questionIndex + 1) / mission.questions.length) * 100}%`
                    }}></div>
                  </div>
                </div>

                <div className="dw-side-stat">
                  <Zap size={16} /> +50 XP PER ANSWER
                </div>
              </aside>

              <div className="dw-terminal">
                <div className="dw-terminal-header">
                  <div className="dw-terminal-dots"><i></i><i></i><i></i></div>
                  <span><Terminal size={14} /> SQL COMMAND TERMINAL</span>
                  <span className="dw-terminal-live">● LIVE</span>
                </div>

                <div className="dw-terminal-body">
                  <div className="dw-terminal-label">
                    <Cpu size={15} /> SYSTEM CHALLENGE
                  </div>

                  <h2>{question.question}</h2>

                  <div className="dw-code-window">
                    <div className="dw-code-label">SQL QUERY</div>
                    <code>{question.code}</code>
                    <span className="dw-cursor"></span>
                  </div>

                  <div className="dw-answer-label">SELECT YOUR COMMAND</div>

                  <div className="dw-options">
                    {question.options.map((option, index) => (
                      <button
                        key={option}
                        disabled={!!feedback}
                        className={`
                          dw-option
                          ${selected === option ? "selected" : ""}
                          ${feedback && option === question.answer ? "answer-correct" : ""}
                          ${feedback === "wrong" && selected === option ? "answer-wrong" : ""}
                        `}
                        onClick={() => setSelected(option)}
                      >
                        <span>0{index + 1}</span>
                        {option}
                        {feedback && option === question.answer && (
                          <CheckCircle2 size={17} />
                        )}
                        {feedback === "wrong" && selected === option && (
                          <XCircle size={17} />
                        )}
                      </button>
                    ))}
                  </div>

                  {feedback && (
                    <div className={`dw-feedback ${feedback}`}>
                      {feedback === "correct" ? (
                        <CheckCircle2 size={20} />
                      ) : (
                        <XCircle size={20} />
                      )}
                      <div>
                        <strong>
                          {feedback === "correct" ? "COMMAND ACCEPTED!" : "INCORRECT COMMAND"}
                        </strong>
                        <p>
                          {feedback === "correct"
                            ? question.explanation
                            : "Try again. Review the question and choose another answer."}
                        </p>
                      </div>
                    </div>
                  )}

                  {!feedback ? (
                    <button
                      className="dw-primary dw-check"
                      disabled={!selected}
                      onClick={checkAnswer}
                    >
                      EXECUTE COMMAND <Zap size={17} />
                    </button>
                  ) : feedback === "correct" ? (
                    <button className="dw-primary dw-check" onClick={nextQuestion}>
                      {questionIndex === mission.questions.length - 1
                        ? "COMPLETE MISSION"
                        : "NEXT CHALLENGE"}
                      <ChevronRight size={18} />
                    </button>
                  ) : (
                    <button
                      className="dw-primary dw-check"
                      onClick={() => {
                        setSelected("");
                        setFeedback("");
                      }}
                    >
                      TRY AGAIN <RotateCcw size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {screen === "missionComplete" && (
          <section className="dw-result">
            <div className="dw-result-icon"><Trophy size={54} /></div>
            <div className="dw-eyebrow">DIMENSION RESTORED</div>
            <h1>MISSION <span>COMPLETE!</span></h1>
            <p>{mission.title} has been successfully restored.</p>
            <div className="dw-result-reward">
              <Zap size={25} />
              <strong>+100 BONUS XP</strong>
            </div>
            <button className="dw-primary" onClick={() => setScreen("missions")}>
              RETURN TO UNIVERSE <ChevronRight size={18} />
            </button>
          </section>
        )}

        {screen === "victory" && (
          <section className="dw-result dw-victory">
            <div className="dw-result-icon"><Trophy size={62} /></div>
            <div className="dw-eyebrow">THE UNIVERSE IS SAFE</div>
            <h1>YOU ARE THE <span>DATA COMMANDER!</span></h1>
            <p>All five dimensions restored. Your database journey is complete.</p>
            <div className="dw-final-stats">
              <div><strong>{score}</strong><span>TOTAL SCORE</span></div>
              <div><strong>{xp}</strong><span>TOTAL XP</span></div>
              <div><strong>05/05</strong><span>MISSIONS</span></div>
            </div>
            <button className="dw-primary" onClick={resetGame}>
              <RotateCcw size={17} /> PLAY AGAIN
            </button>
          </section>
        )}

      </main>

      <footer className="dw-footer">
        <span>CODEVERSE // DATABASE WARS</span>
        <span>DATA SYSTEM STATUS: <b>ONLINE</b></span>
      </footer>
    </div>
  );
}
