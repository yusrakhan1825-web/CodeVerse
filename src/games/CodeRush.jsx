import { useEffect, useRef, useState } from "react";
import { Zap, Trophy, RotateCcw, Play, ChevronLeft, ChevronRight } from "lucide-react";
import "./CodeRush.css";

const LEN = 2400;          // road length (px) - keep in sync with --len in CSS
const END = LEN + 120;     // where objects stop
const PY = LEN - 110;      // player position on the road
const LANE_COLORS = ["#22d3ee", "#f472b6", "#facc15"];

// [question, [correct, wrong, wrong], explanation]
const QUESTIONS = [
  ["typeof 42", ["number", "int", "string"], "All numbers in JavaScript have the type number."],
  ["[1, 2, 3].length", ["3", "2", "4"], "length counts the items."],
  ['"5" + 3', ['"53"', "8", "NaN"], "+ joins text when one side is a string."],
  ['3 === "3"', ["false", "true", "NaN"], "=== also compares the type."],
  ["Biggest heading tag", ["<h1>", "<head>", "<big>"], "<h1> is the main heading."],
  ["Make text bold in CSS", ["font-weight", "text-bold", "font-style"], "font-weight controls how bold text is."],
  ["Can't be reassigned", ["const", "let", "var"], "const locks the variable name."],
  ["[1, 2, 3].map(n => n * 2)", ["[2, 4, 6]", "[1, 2, 3]", "6"], "map returns a new, changed array."],
  ["typeof null", ['"object"', '"null"', '"undefined"'], "A famous JavaScript quirk."],
  ["Flex: center on main axis", ["justify-content", "align-content", "align-self"], "justify-content works along the main axis."],
  ["Math.max(2, 9, 4)", ["9", "2", "15"], "max returns the biggest number."],
  ["!true", ["false", "true", "0"], "! flips a boolean."],
  ["HTML link tag", ["<a>", "<link>", "<href>"], "<a href> makes a clickable link."],
  ["10 % 3", ["1", "3", "0"], "% gives the remainder."],
  ['parseInt("42px")', ["42", "NaN", '"42px"'], "parseInt reads digits until a non-digit."],
  ["CSS selector for an id", ["#id", ".id", "*id"], "# selects an id, . selects a class."],
  ["2 ** 3", ["8", "6", "5"], "** is the power operator."],
  ['Boolean("")', ["false", "true", "null"], "An empty string is falsy."],
  ["git: save a snapshot", ["commit", "push", "clone"], "commit saves a snapshot on your computer."]
];

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
const durFor = (lvl) => Math.max(3, 5.8 - lvl * 0.4);

export default function CodeRush({ onClose }) {
  const [phase, setPhase] = useState("ready");
  const [objs, setObjs] = useState([]);
  const [lane, setLane] = useState(1);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [xp, setXp] = useState(0);
  const [best, setBest] = useState(0);
  const [log, setLog] = useState([]);
  const [flash, setFlash] = useState("");
  const [lvl, setLvl] = useState(0);

  const g = useRef({});
  const laneRef = useRef(1);

  const goLane = (l) => {
    const n = Math.max(0, Math.min(2, l));
    laneRef.current = n;
    setLane(n);
  };

  useEffect(() => {
    const onKey = (e) => {
      const k = e.key.toLowerCase();
      if (k === "arrowleft" || k === "a") { e.preventDefault(); goLane(laneRef.current - 1); }
      if (k === "arrowright" || k === "d") { e.preventDefault(); goLane(laneRef.current + 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const startGame = () => {
    g.current = { objs: [], nextSpawn: 0, spawned: 0, gates: 0, id: 0, lives: 3, score: 0, streak: 0, deck: shuffle(QUESTIONS), di: 0 };
    goLane(1);
    setObjs([]);
    setLives(3);
    setScore(0);
    setStreak(0);
    setLog([]);
    setLvl(0);
    setPhase("playing");
  };

  // main game loop
  useEffect(() => {
    if (phase !== "playing") return;
    const s = g.current;
    let raf;

    const nextQ = () => {
      if (s.di >= s.deck.length) { s.deck = shuffle(QUESTIONS); s.di = 0; }
      return s.deck[s.di++];
    };
    const flashIt = (k) => { setFlash(k); setTimeout(() => setFlash(""), 350); };

    const spawn = (now) => {
      const level = Math.floor(s.gates / 4);
      const dur = durFor(level);
      const gap = Math.max(1.4, 2.4 - level * 0.15) * 1000;
      const base = { id: ++s.id, t0: now, dur, hitAt: now + dur * 1000 * (PY / END), done: false, result: null };
      if (s.spawned % 2 === 0) {
        const [q, opts, e] = nextQ();
        const mixed = shuffle(opts);
        s.objs.push({ ...base, type: "gate", q, e, opts: mixed, correct: mixed.indexOf(opts[0]) });
        s.gates++;
        setLvl(Math.floor(s.gates / 4));
      } else {
        const bugs = level >= 1 && Math.random() < 0.5 ? 2 : 1;
        const lanes = shuffle([0, 1, 2]);
        s.objs.push({ ...base, type: "obs", bugLanes: lanes.slice(0, bugs), coinLane: lanes[bugs] });
      }
      s.spawned++;
      s.nextSpawn = now + gap;
    };

    const resolve = (o) => {
      const ln = laneRef.current;
      if (o.type === "gate") {
        const ok = ln === o.correct;
        o.result = { picked: ln, ok };
        if (ok) {
          s.score += 100 + Math.min(s.streak, 5) * 20;
          s.streak++;
          flashIt("ok");
        } else {
          s.lives--;
          s.streak = 0;
          flashIt("bad");
        }
        setScore(s.score);
        setStreak(s.streak);
        setLives(s.lives);
        setLog((l) => [{ q: o.q, a: o.opts[o.correct], ok, e: o.e }, ...l].slice(0, 4));
      } else if (o.bugLanes.includes(ln)) {
        o.result = "hit";
        s.lives--;
        s.streak = 0;
        flashIt("bad");
        setStreak(0);
        setLives(s.lives);
      } else if (ln === o.coinLane) {
        o.result = "coin";
        s.score += 25;
        setScore(s.score);
      } else {
        o.result = "clear";
      }
    };

    const tick = (now) => {
      let changed = false;
      if (!s.nextSpawn) s.nextSpawn = now + 700;
      if (now >= s.nextSpawn) { spawn(now); changed = true; }
      s.objs.forEach((o) => {
        if (!o.done && now >= o.hitAt) { o.done = true; resolve(o); changed = true; }
      });
      const kept = s.objs.filter((o) => now < o.t0 + o.dur * 1000 + 200);
      if (kept.length !== s.objs.length) { s.objs = kept; changed = true; }

      if (s.lives <= 0) {
        setObjs([]);
        setBest((b) => Math.max(b, s.score));
        setXp((x) => x + s.score);
        setPhase("over");
        return;
      }
      if (changed) setObjs([...s.objs]);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const onPointer = (e) => {
    if (phase !== "playing" || e.target.closest("button")) return;
    const r = e.currentTarget.getBoundingClientRect();
    goLane(Math.floor(((e.clientX - r.left) / r.width) * 3));
  };

  const nextGate = objs.find((o) => o.type === "gate" && !o.done);
  const spd = ((140 * durFor(lvl)) / END).toFixed(3);

  return (
    <div className="cr-game">
      <header className="cr-header">
        <button className="cr-back" onClick={onClose}>← Dashboard</button>
        <div className="cr-brand"><Zap size={20} /> CODE <span>RUSH</span></div>
        <div className="cr-xp"><Zap size={16} /> {xp + (phase === "playing" ? score : 0)} XP</div>
      </header>

      <div className="cr-body">
        <main>
          <div className={`cr-scene ${flash ? `flash-${flash}` : ""}`} style={{ "--spd": `${spd}s` }} onPointerDown={onPointer}>
            <div className="cr-sun" />
            <div className="cr-world">
              <div className="cr-road">
                <i className="cr-dash a" />
                <i className="cr-dash b" />

                {objs.map((o) => (
                  <div key={o.id} className="cr-row" style={{ "--dur": `${o.dur}s` }}>
                    {o.type === "gate" &&
                      o.opts.map((t, i) => (
                        <div key={i} className="cr-slot" style={{ "--lane": i }}>
                          <div className="cr-stand">
                            <div className={`cr-panel l${i} ${o.result ? (i === o.correct ? "ok" : o.result.picked === i ? "bad" : "") : ""}`}>
                              <code>{t}</code>
                            </div>
                          </div>
                        </div>
                      ))}
                    {o.type === "obs" &&
                      [0, 1, 2].map((i) =>
                        o.bugLanes.includes(i) || o.coinLane === i ? (
                          <div key={i} className="cr-slot" style={{ "--lane": i }}>
                            <div className="cr-stand">
                              {o.bugLanes.includes(i)
                                ? <span className="cr-bug">🐛</span>
                                : <span className={`cr-coin ${o.result === "coin" ? "got" : ""}`}>🪙</span>}
                            </div>
                          </div>
                        ) : null
                      )}
                  </div>
                ))}

                <div className="cr-slot player" style={{ "--lane": lane, top: PY }}>
                  <div className="cr-stand"><span className="cr-me">🧑‍💻</span></div>
                </div>
              </div>
            </div>
            <div className="cr-fog" />

            <div className="cr-hud">
              <div className="cr-hud-row">
                <span className="cr-pill">⭐ {score}{streak >= 2 ? ` · x${streak} streak` : ""}</span>
                <span className="cr-pill">SPEED {lvl + 1}</span>
                <span className="cr-pill">{[0, 1, 2].map((i) => (i < lives ? "❤️" : "🖤"))}</span>
              </div>
              <div className="cr-q">
                <small>{nextGate ? "RUN INTO THE CORRECT LANE" : "GET READY..."}</small>
                <code>{nextGate ? nextGate.q : "• • •"}</code>
              </div>
              <div className="cr-chips">
                {[0, 1, 2].map((i) => (
                  <span key={i} className={`cr-chip ${lane === i ? "on" : ""}`} style={{ "--c": LANE_COLORS[i] }}>
                    {nextGate ? nextGate.opts[i] : "·"}
                  </span>
                ))}
              </div>
            </div>

            {phase !== "playing" && (
              <div className="cr-cover">
                <div>
                  {phase === "ready" && (
                    <>
                      <h2>Code Rush</h2>
                      <p>Run down the neon road. Each gate asks a quick coding question. <b>Switch lanes</b> to run through the correct answer and dodge the 🐛 bugs. You have 3 lives, and the road gets faster.</p>
                      <button onClick={startGame}><Play size={15} /> Start rush</button>
                    </>
                  )}
                  {phase === "over" && (
                    <>
                      <div className="cr-icon"><Trophy size={38} /></div>
                      <h2>Rush over!</h2>
                      <p>Score: <b>{score}</b> · Best: <b>{best}</b>. Every point is added to your XP.</p>
                      <button onClick={startGame}><RotateCcw size={15} /> Run again</button>
                      <button className="alt" onClick={onClose}>Back to Dashboard</button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="cr-controls">
            <button onClick={() => goLane(laneRef.current - 1)} aria-label="Move left"><ChevronLeft size={26} /></button>
            <span>← → or A D keys. You can also tap a lane.</span>
            <button onClick={() => goLane(laneRef.current + 1)} aria-label="Move right"><ChevronRight size={26} /></button>
          </div>
        </main>

        <aside className="cr-log">
          <div className="cr-log-head"><span>Rush log</span><span>last 4</span></div>
          {log.length === 0 && <p className="cr-empty">Every answer you run through shows up here with a short explanation.</p>}
          {log.map((l, i) => (
            <div key={i} className={`cr-entry ${l.ok ? "good" : "bad"}`}>
              <code>{l.ok ? "✓" : "✕"} {l.q}</code>
              <strong>{l.a}</strong>
              <small>{l.e}</small>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}