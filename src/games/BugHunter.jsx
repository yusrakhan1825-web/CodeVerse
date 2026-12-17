import { useEffect, useRef, useState } from "react";
import { Bug, Zap, Trophy, RotateCcw, Play } from "lucide-react";
import "./BugHunter.css";

const L = (code, fix, why) => ({ code, fix, why, bug: true });
const ok = (code) => ({ code, fix: null, why: "", bug: false });

const waves = [
  {
    name: "Basics",
    fly: 8,
    gap: 1700,
    cards: [
      L("if (age = 18) {", "if (age === 18) {", "= assigns. === compares."),
      L("function add(a, b) { a + b; }", "function add(a, b) { return a + b; }", "The result is never returned."),
      L("for (let i = 0; i <= arr.length; i++) {", "for (let i = 0; i < arr.length; i++) {", "Indexes stop at length - 1."),
      L("console.log(nums.lenght);", "console.log(nums.length);", "Typo in the property name."),
      ok('let name = "Sara";'),
      ok('console.log("Hello");'),
      ok("const total = price * qty;"),
      ok("if (x > 5 && x < 10) {"),
      ok("const nums = [1, 2, 3];"),
      ok("let isOn = true;")
    ]
  },
  {
    name: "Logic",
    fly: 7,
    gap: 1450,
    cards: [
      L("const score = 0; score = score + 10;", "let score = 0; score = score + 10;", "A const can't be reassigned."),
      L("while (count < 5) { console.log(count); }", "while (count < 5) { console.log(count); count++; }", "count never changes: infinite loop."),
      L('if (name == "Ali" || "Sara") {', 'if (name === "Ali" || name === "Sara") {', '"Sara" alone is always true.'),
      L("if (items.length = 0) {", "if (items.length === 0) {", "= assigns. === compares."),
      L("document.getElementById(btn).click();", 'document.getElementById("btn").click();', "The id must be a string."),
      ok('btn.addEventListener("click", go);'),
      ok("let items = [];"),
      ok("const sum = nums.reduce((a, b) => a + b, 0);"),
      ok("fetch(url).then(res => res.json());"),
      ok("if (user && user.name) {"),
      ok('const full = first + " " + last;'),
      ok("const half = total / 2;")
    ]
  },
  {
    name: "Tricky",
    fly: 6,
    gap: 1250,
    cards: [
      L("console.log(user.Name);", "console.log(user.name);", "JavaScript is case-sensitive."),
      L('function greet(name) { console.log("Hi " + nam); }', 'function greet(name) { console.log("Hi " + name); }', "The variable is name, not nam."),
      L('let total = "5" + 3;', 'let total = Number("5") + 3;', '"5" + 3 gives "53". Convert first.'),
      L("setTimeout(show(), 1000);", "setTimeout(show, 1000);", "show() runs immediately."),
      L("nums.push = 4;", "nums.push(4);", "push is a function. Call it."),
      L("const n = JSON.stringify(data).length();", "const n = JSON.stringify(data).length;", "length is a property, not a function."),
      ok('const user = { name: "Ali", age: 20 };'),
      ok("[1, 2, 3].map(n => n * 2);"),
      ok("const copy = [...arr];"),
      ok("export default function App() {"),
      ok("const [count, setCount] = useState(0);"),
      ok("try { run(); } catch (err) { console.log(err); }"),
      ok("const id = Math.floor(Math.random() * 10);"),
      ok('localStorage.setItem("key", "value");')
    ]
  }
];

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

export default function BugHunter({ onClose }) {
  const [phase, setPhase] = useState("ready");
  const [waveIdx, setWaveIdx] = useState(0);
  const [cards, setCards] = useState([]);
  const [lives, setLives] = useState(3);
  const [xp, setXp] = useState(0);
  const [combo, setCombo] = useState(0);
  const [zapped, setZapped] = useState(0);
  const [resolved, setResolved] = useState(0);
  const [log, setLog] = useState([]);
  const [flash, setFlash] = useState(false);

  const queueRef = useRef([]);
  const spawnedRef = useRef(0);
  const slotsRef = useRef([]);
  const idRef = useRef(0);

  const wave = waves[waveIdx];
  const total = wave.cards.length;
  const bugTotal = wave.cards.filter((c) => c.bug).length;

  const startWave = (i) => {
    queueRef.current = shuffle(waves[i].cards);
    spawnedRef.current = 0;
    slotsRef.current = [];
    setWaveIdx(i);
    setCards([]);
    setLives(3);
    setCombo(0);
    setZapped(0);
    setResolved(0);
    setPhase("playing");
  };

  // spawn cards one by one
  useEffect(() => {
    if (phase !== "playing") return;
    const spawn = () => {
      if (spawnedRef.current >= queueRef.current.length) return;
      const item = queueRef.current[spawnedRef.current++];
      let slot;
      do { slot = Math.floor(Math.random() * 6); } while (slotsRef.current.includes(slot));
      slotsRef.current = [...slotsRef.current.slice(-2), slot];
      const card = { id: ++idRef.current, ...item, lane: (slot % 3) - 1, row: Math.floor(slot / 3), status: "fly" };
      setCards((c) => [...c, card]);
    };
    const first = setTimeout(spawn, 400);
    const timer = setInterval(spawn, wave.gap);
    return () => { clearTimeout(first); clearInterval(timer); };
  }, [phase, waveIdx]); // eslint-disable-line react-hooks/exhaustive-deps

  // lose / wave clear
  useEffect(() => {
    if (phase !== "playing") return;
    if (lives <= 0) {
      setCards([]);
      setPhase("lose");
      return;
    }
    if (resolved >= total) {
      const t = setTimeout(() => {
        setXp((x) => x + lives * 50);
        setCards([]);
        setPhase(waveIdx === waves.length - 1 ? "done" : "clear");
      }, 900);
      return () => clearTimeout(t);
    }
  }, [resolved, lives, phase]); // eslint-disable-line react-hooks/exhaustive-deps

  const addLog = (entry) => setLog((l) => [entry, ...l].slice(0, 4));

  const loseLife = () => {
    setLives((l) => l - 1);
    setCombo(0);
    setFlash(true);
    setTimeout(() => setFlash(false), 350);
  };

  const resolve = (id, status) => {
    setCards((cs) => cs.map((c) => (c.id === id ? { ...c, status } : c)));
    setResolved((r) => r + 1);
    setTimeout(() => setCards((cs) => cs.filter((c) => c.id !== id)), 800);
  };

  const zap = (card) => {
    if (phase !== "playing" || card.status !== "fly") return;
    if (card.bug) {
      const n = combo + 1;
      resolve(card.id, "zapped");
      setZapped((z) => z + 1);
      setCombo(n);
      setXp((x) => x + 100 * Math.min(n, 3));
      addLog({ type: "good", code: card.code, fix: card.fix, why: card.why });
    } else {
      resolve(card.id, "false");
      loseLife();
      addLog({ type: "bad", code: card.code, why: "That line was already correct." });
    }
  };

  const onEnd = (e, card) => {
    if (e.animationName !== "bb-fly" || card.status !== "fly") return;
    if (card.bug) {
      resolve(card.id, "missed");
      loseLife();
      addLog({ type: "miss", code: card.code, fix: card.fix, why: card.why });
    } else {
      resolve(card.id, "passed");
    }
  };

  return (
    <div className="bb-game">
      <header className="bb-header">
        <button className="bb-back" onClick={onClose}>← Dashboard</button>
        <div className="bb-brand"><Bug size={20} /> BUG <span>HUNTER</span></div>
        <div className="bb-xp"><Zap size={16} /> {xp} XP</div>
      </header>

      <div className="bb-hud">
        <div>
          <small>WAVE {waveIdx + 1} / {waves.length}</small>
          <h2>{wave.name}</h2>
        </div>
        <div className="bb-stats">
          {combo >= 2 && <span className="bb-combo">COMBO x{Math.min(combo, 3)}</span>}
          <span className="bb-lives" aria-label={`${lives} lives left`}>
            {[0, 1, 2].map((i) => (i < lives ? "❤️" : "🖤"))}
          </span>
          <span className="bb-count"><Bug size={15} /> {zapped} / {bugTotal}</span>
        </div>
      </div>

      <div className="bb-body">
        <main>
          <div className={`bb-scene ${flash ? "flash" : ""}`}>
            {Array.from({ length: 8 }, (_, i) => <i key={i} className="bb-ring" style={{ "--i": i }} />)}
            <i className="bb-core" />

            <div className="bb-space">
              {cards.map((c) => (
                <button
                  key={c.id}
                  className={`bb-card ${c.status}`}
                  style={{ "--lane": c.lane, "--row": c.row, "--dur": `${wave.fly}s` }}
                  onClick={() => zap(c)}
                  onAnimationEnd={(e) => onEnd(e, c)}
                >
                  <span>{c.code}</span>
                  {c.status === "zapped" && <em className="bb-burst">BUG ZAPPED!</em>}
                  {c.status === "false" && <em className="bb-burst bad">CORRECT LINE!</em>}
                  {c.status === "missed" && <em className="bb-burst bad">IT ESCAPED!</em>}
                </button>
              ))}
            </div>

            <div className="bb-progress"><span style={{ width: `${(resolved / total) * 100}%` }} /></div>

            {phase !== "playing" && (
              <div className="bb-cover">
                <div>
                  {phase === "ready" && (
                    <>
                      <h2>Wave {waveIdx + 1}: {wave.name}</h2>
                      <p>Code lines are flying at you. Click the <b>broken</b> ones before they hit you. Let the correct lines pass.</p>
                      <button onClick={() => startWave(waveIdx)}><Play size={15} /> Start wave</button>
                    </>
                  )}
                  {phase === "clear" && (
                    <>
                      <div className="bb-icon"><Trophy size={38} /></div>
                      <h2>Wave cleared!</h2>
                      <p>You zapped {zapped} of {bugTotal} bugs. Bonus XP for every life left.</p>
                      <button onClick={() => startWave(waveIdx + 1)}>Next wave <Play size={15} /></button>
                    </>
                  )}
                  {phase === "lose" && (
                    <>
                      <div className="bb-icon">💥</div>
                      <h2>The bugs got through!</h2>
                      <p>Read each line carefully. Missed bugs and false alarms both cost a life.</p>
                      <button onClick={() => startWave(waveIdx)}><RotateCcw size={15} /> Retry wave</button>
                    </>
                  )}
                  {phase === "done" && (
                    <>
                      <div className="bb-icon"><Trophy size={38} /></div>
                      <h2>Tunnel cleared!</h2>
                      <p>All {waves.length} waves done. You earned {xp} XP.</p>
                      <button onClick={() => { setXp(0); setLog([]); startWave(0); }}><RotateCcw size={15} /> Play again</button>
                    </>
                  )}
                  {phase !== "ready" && <button className="alt" onClick={onClose}>Back to Dashboard</button>}
                </div>
              </div>
            )}
          </div>
        </main>

        <aside className="bb-report">
          <div className="bb-report-head"><span>Bug report</span><span>last 4</span></div>
          {log.length === 0 && <p className="bb-empty">Zapped bugs and their fixes show up here.</p>}
          {log.map((l, i) => (
            <div key={i} className={`bb-entry ${l.type}`}>
              <code className="old">{l.code}</code>
              {l.fix && <code className="new">{l.fix}</code>}
              <small>
                {l.type === "miss" && "Escaped! "}
                {l.type === "bad" && "False alarm. "}
                {l.why}
              </small>
            </div>
          ))}
          <ul className="bb-tips">
            <li>= or ===?</li>
            <li>missing return?</li>
            <li>&lt; or &lt;=?</li>
            <li>typo or wrong case?</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}