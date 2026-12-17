
import { useMemo, useState } from "react";
import { Palette, Play, RotateCcw, Trophy, Lightbulb, Code2 } from "lucide-react";
import "./CSSArena.css";

const missions = [
  {
    title: "Center the Card",
    topic: "FLEXBOX",
    description: "Card ko arena ke bilkul center mein lao.",
    hint: "Parent container par display: flex, justify-content: center aur align-items: center use karo.",
    starter: `display: block;
justify-content: flex-start;
align-items: flex-start;`,
    checks: [
      /display\s*:\s*flex/i,
      /justify-content\s*:\s*center/i,
      /align-items\s*:\s*center/i
    ],
    preview: "flex"
  },
  {
    title: "Build a Grid",
    topic: "CSS GRID",
    description: "Teen cards ko ek hi row mein equal columns mein arrange karo.",
    hint: "display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;",
    starter: `display: block;
grid-template-columns: 1fr;
gap: 4px;`,
    checks: [
      /display\s*:\s*grid/i,
      /grid-template-columns\s*:\s*repeat\(\s*3\s*,\s*1fr\s*\)/i,
      /gap\s*:\s*12px/i
    ],
    preview: "grid"
  },
  {
    title: "Style the Arena",
    topic: "CSS DESIGN",
    description: "Arena ko premium card look do with rounded corners and shadow.",
    hint: "background, border-radius aur box-shadow properties use karo.",
    starter: `background: #242039;
border-radius: 0px;
box-shadow: none;`,
    checks: [
      /background\s*:\s*#([0-9a-f]{6})/i,
      /border-radius\s*:\s*24px/i,
      /box-shadow\s*:\s*(?!none)[^;]+/i
    ],
    preview: "style"
  }
];

const allowedProperties = [
  "display",
  "justify-content",
  "align-items",
  "grid-template-columns",
  "gap",
  "background",
  "border-radius",
  "box-shadow",
  "padding",
  "color"
];

function parseCSS(code) {
  const result = {};
  const cleanCode = code.replace(/\/\*[\s\S]*?\*\//g, "");

  cleanCode.split(";").forEach((part) => {
    const index = part.indexOf(":");
    if (index === -1) return;

    const property = part.slice(0, index).trim().toLowerCase();
    const value = part.slice(index + 1).trim();

    if (!allowedProperties.includes(property)) return;
    if (/[{}<>]/.test(value)) return;

    const key = property.replace(/-([a-z])/g, (_, letter) =>
      letter.toUpperCase()
    );

    result[key] = value;
  });

  return result;
}

export default function CSSArena({ onClose }) {
  const [level, setLevel] = useState(0);
  const [code, setCode] = useState(missions[0].starter);
  const [hint, setHint] = useState(false);
  const [status, setStatus] = useState("");
  const [completed, setCompleted] = useState([]);
  const [xp, setXp] = useState(0);

  const mission = missions[level];

  const previewStyle = useMemo(() => parseCSS(code), [code]);

  const runCode = () => {
    const passed = mission.checks.every((check) => check.test(code));

    if (passed) {
      if (!completed.includes(level)) {
        setCompleted((prev) => [...prev, level]);
        setXp((prev) => prev + 100);
      }
      setStatus("success");
    } else {
      setStatus("error");
    }
  };

  const nextMission = () => {
    if (level < missions.length - 1) {
      const next = level + 1;
      setLevel(next);
      setCode(missions[next].starter);
      setHint(false);
      setStatus("");
    }
  };

  const resetCode = () => {
    setCode(mission.starter);
    setStatus("");
  };

  const stageStyle = {
    ...previewStyle,
    minHeight: "230px",
    width: "100%",
    boxSizing: "border-box"
  };

  return (
    <div className="css-arena">
      <header className="arena-header">
        <button className="arena-back" onClick={onClose}>← Dashboard</button>
        <div className="arena-brand">
          <Palette size={20} />
          CSS <span>ARENA</span>
        </div>
        <div className="arena-xp"><Trophy size={16} /> {xp} XP</div>
      </header>

      <div className="arena-container">
        <div className="arena-intro">
          <span className="arena-eyebrow">CODEVERSE / FRONTEND BATTLE</span>
          <h1>DESIGN. <span>CODE.</span> CONQUER.</h1>
          <p>Write real CSS. Fix layouts. Master the art of styling.</p>
        </div>

        <div className="arena-progress">
          {missions.map((item, index) => (
            <div className={`arena-step ${index === level ? "current" : ""} ${completed.includes(index) ? "done" : ""}`} key={item.title}>
              <span>{completed.includes(index) ? "✓" : `0${index + 1}`}</span>
              <small>{item.topic}</small>
            </div>
          ))}
        </div>

        <section className="arena-mission">
          <div>
            <span className="arena-eyebrow">MISSION 0{level + 1} / 03</span>
            <h2>{mission.title}</h2>
            <p>{mission.description}</p>
          </div>
          <span className="arena-reward">+100 XP</span>
        </section>

        <div className="arena-workspace">
          <section className="arena-editor">
            <div className="arena-panel-heading">
              <div><Code2 size={17} /> style.css</div>
              <button onClick={resetCode} title="Reset code"><RotateCcw size={16} /></button>
            </div>

            <div className="arena-editor-body">
              <div className="arena-line-numbers">
                {code.split("\n").map((_, i) => <span key={i}>{i + 1}</span>)}
              </div>
              <textarea
                spellCheck="false"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setStatus("");
                }}
                aria-label="Write CSS code here"
              />
            </div>

            <div className="arena-editor-footer">
              <button className="arena-hint" onClick={() => setHint(!hint)}>
                <Lightbulb size={16} /> {hint ? "Hide Hint" : "Get Hint"}
              </button>
              <button className="arena-run" onClick={runCode}>
                <Play size={15} fill="currentColor" /> Run Code
              </button>
            </div>

            {hint && <div className="arena-hint-box">{mission.hint}</div>}

            {status === "success" && (
              <div className="arena-feedback success">
                ✓ Mission complete! You fixed the layout. +100 XP
              </div>
            )}
            {status === "error" && (
              <div className="arena-feedback error">
                ✕ Not quite! Check your CSS properties and try again.
              </div>
            )}
          </section>

          <section className="arena-preview">
            <div className="arena-panel-heading">
              <div><Play size={16} /> LIVE PREVIEW</div>
              <span>YOUR DESIGN</span>
            </div>

            <div className="arena-stage" style={stageStyle}>
              {mission.preview === "flex" && (
                <div className="arena-demo-card">
                  <span>✦</span>
                  <strong>CODEVERSE</strong>
                  <small>Flexbox Mission</small>
                </div>
              )}

              {mission.preview === "grid" && (
                <>
                  <div className="arena-grid-card">HTML</div>
                  <div className="arena-grid-card">CSS</div>
                  <div className="arena-grid-card">JS</div>
                </>
              )}

              {mission.preview === "style" && (
                <div className="arena-style-card">
                  <span>✦ PREMIUM DESIGN</span>
                  <h3>Build something<br />beautiful.</h3>
                  <p>Great design starts with CSS.</p>
                </div>
              )}
            </div>

            <div className="arena-preview-note">
              <span className="arena-live-dot" /> Preview updates as you write CSS
            </div>
          </section>
        </div>

        {status === "success" && (
          <div className="arena-next">
            {level < missions.length - 1 ? (
              <button onClick={nextMission}>NEXT MISSION →</button>
            ) : (
              <div>
                <h2>🏆 CSS ARENA COMPLETED!</h2>
                <p>You earned {xp} XP and completed all three missions.</p>
                <button onClick={onClose}>BACK TO DASHBOARD</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
