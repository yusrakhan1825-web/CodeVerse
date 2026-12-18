import { useEffect, useState } from "react";
import { Terminal, Trophy, Zap, RotateCcw, Play } from "lucide-react";
import "./JSDungeon.css";

const COLORS = ["#f87171", "#fb923c", "#facc15", "#4ade80", "#22d3ee", "#a78bfa", "#f472b6"];

const rounds = [
  {
    title: "Data Types",
    prompt: ["Pop the balloons that are", "JavaScript data types"],
    note: "JavaScript has no char, int or float. All numbers share one type: number.",
    correct: [
      ["string", "Text, like \"hello\"."],
      ["number", "Integers and decimals share this one type."],
      ["boolean", "Either true or false."],
      ["undefined", "A variable that has no value yet."],
      ["null", "An intentional empty value."]
    ],
    wrong: ["char", "int", "double", "float"]
  },
  {
    title: "Variables",
    prompt: ["Pop the keywords that", "declare a variable"],
    note: "int, def and dim belong to other languages. JavaScript uses var, let and const.",
    correct: [
      ["var", "The old way. It is function scoped."],
      ["let", "Block scoped. The value can change."],
      ["const", "Block scoped. It can't be reassigned."]
    ],
    wrong: ["int", "def", "dim", "define"]
  },
  {
    title: "Array Methods",
    prompt: ["Pop the real", "array methods"],
    note: "append and insert don't exist on arrays. Use push or splice instead.",
    correct: [
      ["push", "Adds an item to the end."],
      ["pop", "Removes the last item."],
      ["map", "Makes a new array by changing every item."],
      ["filter", "Keeps only the items that pass a test."],
      ["reduce", "Combines all items into one value."]
    ],
    wrong: ["append", "insert", "sortBy", "toList"]
  },
  {
    title: "Modern Features",
    prompt: ["Pop the real", "JavaScript features"],
    note: "Pointers, header files, operator overloading and malloc() belong to C or C++.",
    correct: [
      ["arrow functions", "A short way to write a function: () => {}."],
      ["closures", "A function that remembers variables from outside it."],
      ["promises", "Handle work that finishes later, like fetch."],
      ["destructuring", "Unpack values: const { name } = user."],
      ["template literals", "Strings with `${value}` inside backticks."]
    ],
    wrong: ["pointers", "header files", "operator overloading", "malloc()"]
  },
  {
    title: "Operators",
    prompt: ["Pop the valid", "JavaScript operators"],
    note: ":=, <> and the words equals / AND are not JavaScript operators.",
    correct: [
      ["===", "Strict equal. Compares value and type."],
      ["!==", "Strict not equal."],
      ["&&", "Logical AND. Both sides must be true."],
      ["||", "Logical OR. One side is enough."],
      ["??", "Uses the right side only if the left is null or undefined."]
    ],
    wrong: [":=", "<>", "equals", "AND"]
  },
  {
    title: "The DOM",
    prompt: ["Pop the real", "DOM methods"],
    note: "getElement, selectById, onClickAdd and makeElement don't exist.",
    correct: [
      ["getElementById", "Finds one element by its id."],
      ["querySelector", "Finds the first element matching a CSS selector."],
      ["addEventListener", "Runs a function when an event happens."],
      ["createElement", "Makes a new element in memory."],
      ["appendChild", "Puts an element inside another element."]
    ],
    wrong: ["getElement", "selectById", "onClickAdd", "makeElement"]
  }
];

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
const slotX = (i, n) => ((i + 0.5) / n - 0.5) * 74 + (Math.random() - 0.5) * 4;
const zFor = (i) => (i % 2 ? -260 : -20) + Math.random() * 90;
const durFor = () => 11 + Math.random() * 5;

function build(round) {
  const all = shuffle([
    ...round.correct.map(([label, why]) => ({ label, why, correct: true })),
    ...round.wrong.map((label) => ({ label, why: "", correct: false }))
  ]);
  const n = all.length;
  return all.map((b, i) => ({
    id: i,
    slot: i,
    n,
    ...b,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    x: slotX(i, n),
    z: zFor(i),
    dur: durFor(),
    delay: -Math.random() * 13,
    cycle: 0,
    status: "float"
  }));
}

export default function JSDungeon({ onClose }) {
  const [phase, setPhase] = useState("ready");
  const [roundIdx, setRoundIdx] = useState(0);
  const [balloons, setBalloons] = useState([]);
  const [found, setFound] = useState([]);
  const [lives, setLives] = useState(3);
  const [xp, setXp] = useState(0);
  const [msg, setMsg] = useState(null);
  const [shake, setShake] = useState(false);

  const round = rounds[roundIdx];
  const need = round.correct.length;

  const startRound = (i) => {
    setRoundIdx(i);
    setBalloons(build(rounds[i]));
    setFound([]);
    setLives(3);
    setMsg(null);
    setPhase("playing");
  };

  useEffect(() => {
    if (phase !== "playing") return;
    if (lives <= 0) {
      setBalloons([]);
      setPhase("lose");
      return;
    }
    if (found.length >= need) {
      const t = setTimeout(() => {
        setXp((x) => x + lives * 50);
        setBalloons([]);
        setPhase(roundIdx === rounds.length - 1 ? "done" : "clear");
      }, 1000);
      return () => clearTimeout(t);
    }
  }, [found, lives, phase]); // eslint-disable-line react-hooks/exhaustive-deps

  const pop = (b) => {
    if (phase !== "playing" || b.status !== "float" || found.length >= need) return;
    setBalloons((bs) => bs.map((x) => (x.id === b.id ? { ...x, status: b.correct ? "popped" : "wrong" } : x)));
    setTimeout(() => setBalloons((bs) => bs.filter((x) => x.id !== b.id)), 900);
    if (b.correct) {
      setFound((f) => [...f, { label: b.label, why: b.why }]);
      setXp((x) => x + 100);
      setMsg({ type: "good", text: `${b.label}: ${b.why}` });
    } else {
      setLives((l) => l - 1);
      setShake(true);
      setTimeout(() => setShake(false), 350);
      setMsg({ type: "bad", text: `"${b.label}" is not one of them. ${round.note}` });
    }
  };

  const onEnd = (e, b) => {
    if (e.animationName !== "jsd-rise" || b.status !== "float") return;
    setBalloons((bs) =>
      bs.map((x) =>
        x.id === b.id
          ? { ...x, cycle: x.cycle + 1, x: slotX(x.slot, x.n), z: zFor(x.slot), dur: durFor(), delay: 0 }
          : x
      )
    );
  };

  return (
    <div className="jsd-game">
      <header className="jsd-header">
        <button className="jsd-back" onClick={onClose}>← Dashboard</button>
        <div className="jsd-brand"><Terminal size={20} /> JS <span>DUNGEON</span></div>
        <div className="jsd-xp"><Zap size={16} /> {xp} XP</div>
      </header>

      <div className="jsd-hud">
        <div>
          <small>ROUND {roundIdx + 1} / {rounds.length} · {round.title}</small>
          <h2>{round.prompt[0]} <b>{round.prompt[1]}</b></h2>
        </div>
        <div className="jsd-stats">
          <span className="jsd-lives" aria-label={`${lives} lives left`}>
            {[0, 1, 2].map((i) => (i < lives ? "❤️" : "🖤"))}
          </span>
          <span className="jsd-count">🎈 {found.length} / {need}</span>
        </div>
      </div>

      <div className="jsd-body">
        <main>
          <div className="jsd-chips">
            {Array.from({ length: need }, (_, i) => (
              <span key={i} className={found[i] ? "on" : ""}>{found[i] ? found[i].label : "?"}</span>
            ))}
          </div>

          <div className={`jsd-scene ${shake ? "shake" : ""}`}>
            <span className="jsd-torch l">🔥</span>
            <span className="jsd-torch r">🔥</span>

            <div className="jsd-space">
              {balloons.map((b) => (
                <button
                  key={`${b.id}-${b.cycle}`}
                  className={`jsd-balloon ${b.status}`}
                  style={{ "--x": `${b.x}cqw`, "--z": `${b.z}px`, "--dur": `${b.dur}s`, "--delay": `${b.delay}s`, "--c": b.color }}
                  onClick={() => pop(b)}
                  onAnimationEnd={(e) => onEnd(e, b)}
                  aria-label={`Balloon ${b.label}`}
                >
                  <span className="jsd-b-body"><span className={b.label.length > 11 ? "long" : ""}>{b.label}</span></span>
                  <i className="jsd-knot" />
                  <i className="jsd-string" />
                  {b.status !== "float" && (
                    <>
                      {[0, 1, 2, 3, 4, 5].map((k) => <i key={k} className="jsd-spark" style={{ "--a": `${k * 60}deg` }} />)}
                      <em className={`jsd-tag ${b.status === "wrong" ? "bad" : ""}`}>{b.status === "wrong" ? "✕" : "+100"}</em>
                    </>
                  )}
                </button>
              ))}
            </div>

            <div className="jsd-floor" />

            {phase !== "playing" && (
              <div className="jsd-cover">
                <div>
                  {phase === "ready" && (
                    <>
                      <h2>Round {roundIdx + 1}: {round.title}</h2>
                      <p>{round.prompt[0]} <b>{round.prompt[1]}</b>. Wrong balloons cost a life, so read each one before you click.</p>
                      <button onClick={() => startRound(roundIdx)}><Play size={15} /> Start round</button>
                    </>
                  )}
                  {phase === "clear" && (
                    <>
                      <div className="jsd-icon"><Trophy size={38} /></div>
                      <h2>Round cleared!</h2>
                      <p>You popped all {need} balloons. Bonus XP for every life left.</p>
                      <button onClick={() => startRound(roundIdx + 1)}>Next round <Play size={15} /></button>
                    </>
                  )}
                  {phase === "lose" && (
                    <>
                      <div className="jsd-icon">💥</div>
                      <h2>Out of lives!</h2>
                      <p>{round.note}</p>
                      <button onClick={() => startRound(roundIdx)}><RotateCcw size={15} /> Retry round</button>
                    </>
                  )}
                  {phase === "done" && (
                    <>
                      <div className="jsd-icon"><Trophy size={38} /></div>
                      <h2>Dungeon cleared!</h2>
                      <p>All {rounds.length} rounds done. You earned {xp} XP.</p>
                      <button onClick={() => { setXp(0); startRound(0); }}><RotateCcw size={15} /> Play again</button>
                    </>
                  )}
                  {phase !== "ready" && <button className="alt" onClick={onClose}>Back to Dashboard</button>}
                </div>
              </div>
            )}
          </div>

          {msg && <div className={`jsd-msg ${msg.type}`}>{msg.text}</div>}
        </main>

        <aside className="jsd-notes">
          <div className="jsd-notes-head"><span>Dungeon notes</span><span>{found.length} learned</span></div>
          {found.length === 0 && <p className="jsd-empty">Every balloon you pop adds a note here, so you remember what it means.</p>}
          {found.map((f) => (
            <div key={f.label} className="jsd-note">
              <code>{f.label}</code>
              <small>{f.why}</small>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
