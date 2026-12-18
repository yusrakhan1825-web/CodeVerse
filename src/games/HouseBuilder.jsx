
import { useEffect, useMemo, useRef, useState } from "react";
import { Home, Zap, Trophy, RotateCcw, Play } from "lucide-react";
import "./HouseBuilder.css";

const W = 170, D = 130, H = 90, R = 55, F = 12, A = 49.8;

const LEVELS = [
  {
    name: "Cozy Cottage",
    topic: "JavaScript basics",
    theme: { wall: "#fcd34d", roof: "#f43f5e", door: "#7c3aed", glass: "#67e8f9", brick: "#ea580c" },
    steps: [
      { t: "Foundation", q: "Store the base material in a variable.", o: ['let base = "stone";', "let base = stone;", 'base := "stone";'], h: 'Text needs quotes, like "stone".', say: "Laying stone!", ok: "A variable holds a value." },
      { t: "Walls", q: "Call the function that builds 4 walls.", o: ["buildWalls(4);", "buildWalls[4];", "build.walls = ;"], h: "Functions are called with ( ).", say: "Walls going up!", ok: "A function does a job for you." },
      { t: "Roof", q: "Paint the roof crimson using JavaScript.", o: ['roof.style.background = "crimson";', "roof.color = red;", "roof.style.backgroundcolor = crimson"], h: "Use style, and put the color name in quotes.", say: "Nice red roof!", ok: "JavaScript can change CSS." },
      { t: "Door", q: "Make a door object with a violet color.", o: ['const door = { color: "violet" };', 'const door = ( color: "violet" );', 'const door = [ color = "violet" ];'], h: "Objects use { key: value }.", say: "Knock knock!", ok: "An object groups related values." },
      { t: "Windows", q: "Add 2 windows using a loop.", o: ["for (let i = 0; i < 2; i++) { addWindow(); }", "for (let i = 0; i < 2; i--) { addWindow(); }", "for (i < 2) { addWindow(); }"], h: "i++ counts up. i-- would never stop.", say: "Two windows!", ok: "A loop repeats work." },
      { t: "Lights", q: "If it is night, turn the lights on.", o: ["if (isNight) { lights.on(); }", "if isNight then lights.on();", "if (isNight) lights.on() else {"], h: "if needs ( ) around the condition and { } for the block.", say: "Lights on!", ok: "if makes a decision." }
    ]
  },
  {
    name: "Candy House",
    topic: "Arrays, functions and events",
    theme: { wall: "#fbcfe8", roof: "#8b5cf6", door: "#14b8a6", glass: "#fde68a", brick: "#db2777" },
    steps: [
      { t: "Foundation", q: "Make a list of building materials.", o: ['const materials = ["brick", "wood"];', 'const materials = {"brick", "wood"};', 'const materials = "brick", "wood";'], h: "Lists in JavaScript use [ ].", say: "Sorting bricks!", ok: "An array stores many values." },
      { t: "Walls", q: "Write an arrow function that adds two numbers.", o: ["const addBrick = (a, b) => a + b;", "const addBrick = (a, b) -> a + b;", "const addBrick => (a, b) a + b;"], h: "Arrow functions use =>.", say: "Stacking bricks!", ok: "Arrow functions are a short way to write functions." },
      { t: "Roof", q: "Show the roof color using a template string.", o: ["console.log(`Roof is ${color}`);", 'console.log("Roof is ${color}");', "console.log('Roof is {color}');"], h: "Template strings use backticks and ${ }.", say: "Purple roof!", ok: "Template strings mix text and values." },
      { t: "Door", q: "Open the door only if the key is exactly gold.", o: ['if (key === "gold") { door.open(); }', 'if (key = "gold") { door.open(); }', "if (key === gold) { door.open(); }"], h: "Use === and put gold in quotes.", say: "Click! Unlocked.", ok: "=== compares value and type." },
      { t: "Windows", q: "Open the window when the button is clicked.", o: ['button.addEventListener("click", openWindow);', 'button.addEventListener("click", openWindow());', 'button.addEventListener(openWindow, "click");'], h: "Pass the function without ( ), or it runs right away.", say: "Fresh air!", ok: "Events run code when something happens." },
      { t: "Lights", q: "Write a function that returns true when it is night.", o: ["function isNight(h) { return h > 18; }", "function isNight(h) { h > 18; }", "function isNight(h) => { return h > 18; }"], h: "A function must return its answer.", say: "Lights on!", ok: "return sends a value back." }
    ]
  },
  {
    name: "Sky Villa",
    topic: "Arrays, DOM and errors",
    theme: { wall: "#bae6fd", roof: "#fb923c", door: "#ec4899", glass: "#a7f3d0", brick: "#7c2d12" },
    steps: [
      { t: "Foundation", q: "Get the first item of the materials array.", o: ["const first = materials[0];", "const first = materials[1];", "const first = materials(0);"], h: "Arrays start counting at 0.", say: "First stone!", ok: "Index 0 is the first item." },
      { t: "Walls", q: "Double every number in a list.", o: ["nums.map(n => n * 2);", "nums.each(n => n * 2);", "nums.map(n * 2);"], h: "map takes a function and returns a new array.", say: "Double walls!", ok: "map changes every item." },
      { t: "Roof", q: "Keep only the red tiles.", o: ['tiles.filter(t => t === "red");', 'tiles.filter(t = "red");', 'tiles.keep(t => t === "red");'], h: "filter keeps items that pass a test.", say: "Red tiles only!", ok: "filter keeps the items you want." },
      { t: "Door", q: "Pick open or closed in one line.", o: ['const state = isOpen ? "open" : "closed";', 'const state = isOpen ? "open" , "closed";', 'const state = if (isOpen) "open" else "closed";'], h: "The ternary looks like condition ? a : b.", say: "Pink door!", ok: "A ternary is a tiny if." },
      { t: "Windows", q: "Select the element with the id window.", o: ['document.getElementById("window");', 'document.getElement("window");', "document.querySelector(window);"], h: "The method is getElementById, and the id is text.", say: "Glass time!", ok: "The DOM lets JavaScript find page elements." },
      { t: "Lights", q: "Handle an error safely when turning lights on.", o: ["try { lights.on(); } catch (err) { console.log(err); }", "try { lights.on(); } else { console.log(err); }", "catch { lights.on(); } try (err) { }"], h: "try is followed by catch.", say: "Lights on!", ok: "try and catch stop errors from crashing your app." }
    ]
  }
];

const SPOTS = [[24, 82], [30, 86], [78, 76], [50, 95], [70, 90], [88, 84]];
const SUN = [[86, 9], [76, 5], [64, 3], [52, 4], [38, 10], [24, 18]];
const TINT = [0, 0, 0.05, 0.18, 0.42, 0.2];
const SPARK = ["#fde68a", "#d97706", "#ffffff"];
const CONF = ["#f472b6", "#22d3ee", "#facc15", "#a78bfa", "#4ade80"];
const TREES = [["🌳", -215, -40, 84], ["🌲", 225, -70, 90], ["🌳", 175, 140, 70], ["🌴", -190, 130, 76], ["🌷", -95, 108, 30], ["🌻", -72, 116, 34], ["🌸", 92, 108, 30], ["🌼", 118, 114, 28], ["🍄", -140, 175, 24]];

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

function Face({ c, n, w, h, t }) {
  return (
    <i
      className={`hb-f ${c} ${n || ""}`}
      style={{
        width: w,
        height: h,
        margin: `${-h / 2}px 0 0 ${-w / 2}px`,
        transform: t
      }}
    />
  );
}

function Box({ w, h, d, c }) {
  return (
    <>
      <Face c={c} n="hb-fr" w={w} h={h} t={`translateZ(${d / 2}px)`} />
      <Face c={c} n="hb-bk" w={w} h={h} t={`rotateY(180deg) translateZ(${d / 2}px)`} />
      <Face c={c} n="hb-lt" w={d} h={h} t={`rotateY(-90deg) translateZ(${w / 2}px)`} />
      <Face c={c} n="hb-rt" w={d} h={h} t={`rotateY(90deg) translateZ(${w / 2}px)`} />
      <Face c={c} n="hb-tp" w={w} h={d} t={`rotateX(90deg) translateZ(${h / 2}px)`} />
      <Face c={c} n="hb-bt" w={w} h={d} t={`rotateX(-90deg) translateZ(${h / 2}px)`} />
    </>
  );
}

function Part({ x = 0, y = 0, z = 0, on, children }) {
  return (
    <div className="hb-part" style={{ transform: `translate3d(${x}px, ${y}px, ${z}px)` }}>
      <div className={`hb-pop ${on ? "on" : ""}`}>{children}</div>
    </div>
  );
}

function Tree({ e, x, z, s }) {
  const st = { fontSize: s, left: -s * 0.6, top: -s * 1.05, width: s * 1.2 };
  return (
    <div className="hb-tr" style={{ transform: `translate3d(${x}px, 0, ${z}px)` }}>
      <b style={st}>{e}</b>
      <b style={{ ...st, transform: "rotateY(90deg)" }}>{e}</b>
    </div>
  );
}

export default function HouseBuilder({ onClose }) {
  const [levelIdx, setLevelIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState("play");
  const [xp, setXp] = useState(0);
  const [busy, setBusy] = useState(false);
  const [built, setBuilt] = useState({});
  const [night, setNight] = useState(false);
  const [doneN, setDoneN] = useState(0);
  const [lines, setLines] = useState([]);
  const [msg, setMsg] = useState(null);
  const [mistakes, setMistakes] = useState(0);
  const [good, setGood] = useState("");
  const [bad, setBad] = useState("");
  const [boy, setBoy] = useState({ x: 10, y: 86, flip: false, mode: "idle" });
  const [say, setSay] = useState("");
  const [k, setK] = useState(1);
  const [fx, setFx] = useState([]);
  const [confetti, setConfetti] = useState([]);
  const [rot, setRot] = useState(null);
  const [scale, setScale] = useState(1);
  const [flies] = useState(() =>
    Array.from({ length: 12 }, () => ({
      l: 8 + Math.random() * 84,
      t: 40 + Math.random() * 50,
      d: -Math.random() * 5
    }))
  );

  const sceneRef = useRef(null);
  const boyRef = useRef(boy);
  const timers = useRef([]);
  const hitRef = useRef(null);
  const uid = useRef(0);

  const level = LEVELS[levelIdx];
  const s = level.steps[step];

  const opts = useMemo(
    () => shuffle(s.o.map((c, i) => ({ c, ok: i === 0 }))),
    [levelIdx, step]
  );

  const later = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timers.current.push(id);
    return id;
  };

  const updBoy = (p) => {
    boyRef.current = { ...boyRef.current, ...p };
    setBoy(boyRef.current);
  };

  useEffect(() => {
    const fit = () => {
      setScale(Math.min(1.15, (sceneRef.current ? sceneRef.current.clientWidth : 600) / 600));
    };

    fit();
    window.addEventListener("resize", fit);

    return () => {
      window.removeEventListener("resize", fit);
      timers.current.forEach(clearTimeout);
      clearInterval(hitRef.current);
    };
  }, []);

  const addBurst = (x, y, n, cols) => {
    const items = Array.from({ length: n }, () => ({
      id: ++uid.current,
      kind: "pt",
      x,
      y,
      col: cols[Math.floor(Math.random() * cols.length)],
      dx: Math.random() * 90 - 45,
      dy: -20 - Math.random() * 60
    }));

    setFx((f) => [...f, ...items]);
    later(() => setFx((f) => f.filter((q) => !items.some((item) => item.id === q.id))), 900);
  };

  const addShock = (x, y) => {
    const item = { id: ++uid.current, kind: "shock", x, y };
    setFx((f) => [...f, item]);
    later(() => setFx((f) => f.filter((q) => q.id !== item.id)), 800);
  };

  const build = (n) => {
    if (n === 4) {
      setBuilt((b) => ({ ...b, p4: true }));
      later(() => setBuilt((b) => ({ ...b, p5: true })), 550);
    } else if (n === 5) {
      setNight(true);
    } else {
      setBuilt((b) => ({ ...b, ["p" + n]: true }));
    }
  };

  const finishLevel = () => {
    if (mistakes === 0) setXp((v) => v + 100);

    setPhase("done");
    updBoy({ mode: "win" });

    setConfetti(
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        e: ["🎉", "⭐", "✨", "🎊"][i % 4],
        l: Math.random() * 95,
        d: Math.random() * 0.8
      }))
    );

    later(() => setConfetti([]), 3500);
  };

  const pick = (opt) => {
    if (busy || phase !== "play") return;

    if (!opt.ok) {
      setMistakes((m) => m + 1);
      setBad(opt.c);
      updBoy({ mode: "no" });

      later(() => {
        setBad("");
        updBoy({ mode: "idle" });
      }, 650);

      setMsg({ t: "Not quite. " + s.h, c: "bad" });
      return;
    }

    setBusy(true);
    setGood(opt.c);

    const [x, y] = SPOTS[step];
    const extra = step === 4 ? 600 : 0;

    updBoy({
      x,
      y,
      flip: x < boyRef.current.x,
      mode: "walk"
    });

    later(() => {
      updBoy({ mode: "hit" });
      setSay(s.say);
      setK(1.16);

      hitRef.current = setInterval(() => {
        addBurst(x + (boyRef.current.flip ? -3 : 3), y - 6, 4, SPARK);
      }, 300);
    }, 950);

    later(() => {
      build(step);
      addShock(50, 56);
      addBurst(50, 50, 24, CONF);
    }, 1800);

    later(() => {
      clearInterval(hitRef.current);
      updBoy({ mode: "idle" });
      setSay("");
      setK(1);
      setDoneN((n) => n + 1);
      setXp((v) => v + 100);
      setLines((l) => [...l, s.o[0]]);
      setMsg({ t: "+100 XP. " + s.ok, c: "good" });
    }, 2400 + extra);

    later(() => {
      setBusy(false);
      setGood("");

      if (step < 5) {
        setStep((v) => v + 1);
        setMsg(null);
      } else {
        finishLevel();
      }
    }, 3700 + extra);
  };

  const startLevel = (i) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];

    clearInterval(hitRef.current);

    setLevelIdx(i);
    setStep(0);
    setPhase("play");
    setBuilt({});
    setNight(false);
    setDoneN(0);
    setLines([]);
    setMsg(null);
    setMistakes(0);
    setBusy(false);
    setGood("");
    setBad("");
    setSay("");
    setK(1);
    setFx([]);
    setConfetti([]);

    updBoy({ x: 10, y: 86, flip: false, mode: "idle" });
  };

  const t = Math.min(doneN, 5);
  const th = level.theme;

  const sceneStyle = {
    "--sx": `${SUN[t][0]}%`,
    "--sy": `${SUN[t][1]}%`,
    "--k": k,
    "--s": scale
  };

  const worldStyle =
    rot !== null
      ? {
          animation: "none",
          transform: `rotateX(-22deg) rotateY(${rot}deg)`
        }
      : undefined;

  return (
    <div
      className="hb-game"
      style={{
        "--wall": th.wall,
        "--roof": th.roof,
        "--door": th.door,
        "--glass": th.glass,
        "--brick": th.brick
      }}
    >
      <header className="hb-header">
        <button className="hb-back" onClick={onClose}>← Dashboard</button>
        <div className="hb-brand"><Home size={20} /> HOUSE <span>BUILDER</span></div>
        <div className="hb-xp"><Zap size={16} /> {xp} XP</div>
      </header>

      <div className="hb-hud">
        <div>
          <small>HOUSE {levelIdx + 1} / {LEVELS.length} · {level.topic}</small>
          <h2>{level.name}</h2>
        </div>

        <div className="hb-segs">
          {level.steps.map((_, i) => (
            <i
              key={i}
              className={i < doneN ? "d" : i === doneN && phase === "play" ? "c" : ""}
            />
          ))}
        </div>
      </div>

      <div className="hb-main">
        <div className={`hb-scene ${night ? "hb-night" : ""}`} ref={sceneRef} style={sceneStyle}>
          <div className="hb-sky" />
          <div className="hb-sky ns" />
          <div className="hb-stars" />
          <div className={`hb-sun ${doneN >= 4 ? "gold" : ""}`} />
          <div className="hb-moon" />

          <span className="hb-cl c1">☁️</span>
          <span className="hb-cl c2">☁️</span>
          <span className="hb-bd" style={{ top: "13%" }}>🐦</span>
          <span className="hb-bd" style={{ top: "28%", fontSize: 16, animationDelay: "-10s" }}>🐦</span>

          <div className="hb-persp">
            <div className="hb-scaler">
              <div className="hb-world" style={worldStyle}>
                <i className="hb-gnd" />
                <i className="hb-shd" />
                <i className="hb-pth" />

                {TREES.map(([e, x, z, sz], i) => (
                  <Tree key={i} e={e} x={x} z={z} s={sz} />
                ))}

                <Part y={-F / 2} on={built.p0}>
                  <Box w={W + 50} h={F} d={D + 50} c="hb-stone" />
                </Part>

                <Part y={-(F + H / 2)} on={built.p1}>
                  <Box w={W} h={H} d={D} c="hb-wall" />
                </Part>

                <Part y={-(F + H)} on={built.p2}>
                  <Face c="hb-tiles" w={W + 24} h={95} t={`translate3d(0,${-R / 2}px,${D / 4}px) rotateX(${A}deg)`} />
                  <Face c="hb-tiles" w={W + 24} h={95} t={`translate3d(0,${-R / 2}px,${-D / 4}px) rotateX(${-A}deg)`} />
                  <Face c="hb-wall hb-gable" n="hb-fr" w={D} h={R} t={`translate3d(${-W / 2}px,${-R / 2}px,0) rotateY(-90deg)`} />
                  <Face c="hb-wall hb-gable" n="hb-rt" w={D} h={R} t={`translate3d(${W / 2}px,${-R / 2}px,0) rotateY(90deg)`} />

                  <div className="hb-tr" style={{ transform: "translate3d(50px,-56px,-18px)" }}>
                    <Box w={18} h={44} d={18} c="hb-brick" />
                  </div>

                  <div className="hb-tr" style={{ transform: "translate3d(50px,-84px,-18px)" }}>
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="hb-sm" style={{ animationDelay: `${-i * 1.1}s` }}>
                        <b className="hb-pf" />
                        <b className="hb-pf" style={{ transform: "rotateY(90deg)" }} />
                      </div>
                    ))}
                  </div>
                </Part>

                <Part on={built.p3}>
                  <Face c="hb-door" w={36} h={60} t={`translate3d(0,${-(F + 30)}px,66.5px)`} />
                </Part>

                <Part on={built.p4}>
                  <Face c="hb-win" w={36} h={36} t={`translate3d(-52px,${-(F + 58)}px,66.5px)`} />
                </Part>

                <Part on={built.p5}>
                  <Face c="hb-win" w={36} h={36} t={`translate3d(52px,${-(F + 58)}px,66.5px)`} />
                </Part>
              </div>
            </div>
          </div>

          <div className="hb-tint" style={{ opacity: TINT[t] }} />

          {flies.map((f, i) => (
            <i
              key={i}
              className="hb-ff"
              style={{
                left: `${f.l}%`,
                top: `${f.t}%`,
                animationDelay: `${f.d}s`
              }}
            />
          ))}

          {fx.map((q) =>
            q.kind === "pt" ? (
              <i
                key={q.id}
                className="hb-pt"
                style={{
                  left: `${q.x}%`,
                  top: `${q.y}%`,
                  background: q.col,
                  "--dx": `${q.dx}px`,
                  "--dy": `${q.dy}px`
                }}
              />
            ) : (
              <i
                key={q.id}
                className="hb-shock"
                style={{ left: `${q.x}%`, top: `${q.y}%` }}
              />
            )
          )}

          {confetti.map((c) => (
            <span
              key={c.id}
              className="hb-conf"
              style={{
                left: `${c.l}%`,
                animationDelay: `${c.d}s`
              }}
            >
              {c.e}
            </span>
          ))}

          <div
            className={`hb-boy hb-${boy.mode} ${boy.flip ? "flip" : ""}`}
            style={{ left: `${boy.x}%`, top: `${boy.y}%` }}
          >
            <div className="bi">
              <i className="hat" />
              <i className="head" />
              <i className="eye e1" />
              <i className="eye e2" />
              <i className="smile" />
              <i className="legL" />
              <i className="legR" />
              <i className="torso" />
              <i className="belt" />
              <i className="pack" />
              <i className="arm2" />
              <i className="arm"><u /></i>
              <i className="hair" />
              <i className="chk c1" />
              <i className="chk c2" />
            </div>

            <span className={`say ${say ? "on" : ""}`}>{say}</span>
          </div>

          <label className="hb-rot">
            Rotate
            <input
              type="range"
              min="-80"
              max="10"
              value={rot === null ? -32 : rot}
              onChange={(e) => setRot(Number(e.target.value))}
              aria-label="Rotate the view"
            />
          </label>
        </div>

        <div className="hb-bottom">
          <section className="hb-panel">
            {phase === "play" ? (
              <>
                <div className="hb-ph">
                  <span className="hb-stp">STEP {step + 1} / 6</span>
                  <span className="hb-ttl">{s.t}</span>
                </div>

                <p className="hb-task">{s.q}</p>

                <div className="hb-opts">
                  {opts.map((o, i) => (
                    <button
                      key={o.c}
                      className={`hb-opt ${good === o.c ? "ok" : ""} ${bad === o.c ? "bad" : ""}`}
                      onClick={() => pick(o)}
                      disabled={busy}
                    >
                      <kbd>{"ABC"[i]}</kbd>
                      <code>{o.c}</code>
                    </button>
                  ))}
                </div>

                <p className={`hb-msg ${msg ? msg.c : ""}`} role="status">
                  {msg ? msg.t : ""}
                </p>
              </>
            ) : (
              <div className="hb-done">
                <div className="hb-icon"><Trophy size={38} /></div>
                <h3>{level.name} is built!</h3>

                <p>
                  {mistakes === 0
                    ? "Perfect build, no mistakes! +100 bonus XP. "
                    : `You made ${mistakes} mistake${mistakes > 1 ? "s" : ""}. Try for a perfect build next time. `}
                  Total: {xp} XP.
                </p>

                {levelIdx < LEVELS.length - 1 ? (
                  <button onClick={() => startLevel(levelIdx + 1)}>
                    Next house <Play size={15} />
                  </button>
                ) : (
                  <button onClick={() => { setXp(0); startLevel(0); }}>
                    <RotateCcw size={15} /> Play again
                  </button>
                )}

                <button className="alt" onClick={() => startLevel(levelIdx)}>
                  <RotateCcw size={15} /> Rebuild this house
                </button>

                <button className="alt" onClick={onClose}>Back to Dashboard</button>
              </div>
            )}
          </section>

          <aside className="hb-script">
            <div className="hb-script-head">
              <span>house.js</span>
              <span>{lines.length} / 6 lines</span>
            </div>

            <pre>
              <span className="c">{"// your house so far"}</span>
              {"\n"}

              {lines.map((l, i) => (
                <span key={i}><i>{i + 1}</i>{l}{"\n"}</span>
              ))}

              {lines.length === 0 && (
                <span className="c">{"// pick the right code to start"}</span>
              )}
            </pre>
          </aside>
        </div>
      </div>
    </div>
  );
}
