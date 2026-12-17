import { useCallback, useEffect, useState } from "react";
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Trophy, RotateCcw, TreePine } from "lucide-react";
import "./VariableVillage.css";

const SIZE = 10;
const START = { x: 0, y: 4 };

const orbs = [
  { name: "--sky-color", value: "#38bdf8", x: 4, y: 2, use: "background: var(--sky-color);" },
  { name: "--grass-color", value: "#34d399", x: 8, y: 1, use: "background: var(--grass-color);" },
  { name: "--leaf-color", value: "#a3e635", x: 1, y: 7, use: "fill: var(--leaf-color);" },
  { name: "--roof-color", value: "#f43f5e", x: 6, y: 5, use: "background: var(--roof-color);" },
  { name: "--wood-color", value: "#b45309", x: 3, y: 5, use: "border-color: var(--wood-color);" },
  { name: "--flower-color", value: "#f472b6", x: 9, y: 4, use: "color: var(--flower-color);" }
];

const treeHouses = [[2, 2], [7, 3], [4, 7]];
const trees = [[0, 1], [5, 1], [9, 1], [1, 5], [8, 6], [6, 8], [2, 9], [9, 9], [0, 8]];
const homes = [[5, 4], [8, 8]];
const flowers = [[3, 3], [6, 2], [2, 6], [7, 7], [9, 6], [1, 2], [5, 8]];

const blocked = new Set([...treeHouses, ...trees, ...homes].map(([x, y]) => `${x},${y}`));

const grayTheme = {
  "--sky-color": "#6b7280",
  "--grass-color": "#4b5563",
  "--leaf-color": "#6b7280",
  "--roof-color": "#52525b",
  "--wood-color": "#57534e",
  "--flower-color": "#9ca3af"
};

const keyMap = {
  arrowup: [0, -1], w: [0, -1],
  arrowdown: [0, 1], s: [0, 1],
  arrowleft: [-1, 0], a: [-1, 0],
  arrowright: [1, 0], d: [1, 0]
};

function Obj({ x, y, className = "", children }) {
  return (
    <div className={`vv-obj ${className}`} style={{ "--x": x, "--y": y }}>
      <div className="vv-stand">{children}</div>
    </div>
  );
}

export default function VariableVillage({ onClose }) {
  const [pos, setPos] = useState(START);
  const [face, setFace] = useState(1);
  const [collected, setCollected] = useState([]);
  const [toast, setToast] = useState(null);
  const [showEnd, setShowEnd] = useState(false);

  const move = useCallback((dx, dy) => {
    if (dx !== 0) setFace(dx);
    setPos((p) => {
      const nx = p.x + dx;
      const ny = p.y + dy;
      if (nx < 0 || ny < 0 || nx >= SIZE || ny >= SIZE) return p;
      if (blocked.has(`${nx},${ny}`)) return p;
      return { x: nx, y: ny };
    });
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      const m = keyMap[e.key.toLowerCase()];
      if (!m) return;
      e.preventDefault();
      move(m[0], m[1]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [move]);

  useEffect(() => {
    const orb = orbs.find((o) => o.x === pos.x && o.y === pos.y);
    if (orb && !collected.includes(orb.name)) {
      setCollected((c) => [...c, orb.name]);
      setToast(orb);
    }
  }, [pos, collected]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3800);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (collected.length !== orbs.length) return;
    const t = setTimeout(() => setShowEnd(true), 1600);
    return () => clearTimeout(t);
  }, [collected]);

  const restart = () => {
    setPos(START);
    setCollected([]);
    setToast(null);
    setShowEnd(false);
  };

  const theme = { ...grayTheme };
  orbs.forEach((o) => {
    if (collected.includes(o.name)) theme[o.name] = o.value;
  });

  const xp = collected.length * 50;

  return (
    <div className="vv-game" style={theme}>
      <header className="vv-header">
        <button className="vv-back" onClick={onClose}>← Dashboard</button>
        <div className="vv-brand"><TreePine size={20} /> VARIABLE <span>VILLAGE</span></div>
        <div className="vv-xp"><Trophy size={16} /> {xp} XP</div>
      </header>

      <div className="vv-body">
        <main>
          <p className="vv-hint">
            Gaon ke rang kho gaye hain. Fox ko chalao (arrow keys ya W A S D) aur glowing CSS variables collect karo.
          </p>

          <div className="vv-scene">
            <span className="vv-cloud c1">☁️</span>
            <span className="vv-cloud c2">☁️</span>

            <div className="vv-world">
              <div className="vv-ground" />

              {flowers.map(([x, y]) => (
                <Obj key={`f${x}${y}`} x={x} y={y}><i className="vv-flower" /></Obj>
              ))}

              {homes.map(([x, y]) => (
                <Obj key={`h${x}${y}`} x={x} y={y}>
                  <div className="vv-home"><i className="h-roof" /><i className="h-door" /><i className="h-win" /></div>
                </Obj>
              ))}

              {trees.map(([x, y]) => (
                <Obj key={`t${x}${y}`} x={x} y={y}>
                  <div className="vv-tree"><i className="t-trunk" /><i className="t-canopy" /></div>
                </Obj>
              ))}

              {treeHouses.map(([x, y]) => (
                <Obj key={`th${x}${y}`} x={x} y={y}>
                  <div className="vv-th">
                    <i className="th-trunk" />
                    <i className="th-ladder" />
                    <i className="th-canopy" />
                    <div className="th-cabin"><i className="th-roof" /><i className="th-door" /><i className="th-win" /></div>
                  </div>
                </Obj>
              ))}

              {orbs.map((o) =>
                collected.includes(o.name) ? null : (
                  <Obj key={o.name} x={o.x} y={o.y}>
                    <div className="vv-orb" style={{ "--c": o.value }}>
                      <b>{o.name}</b>
                      <i />
                    </div>
                  </Obj>
                )
              )}

              <div className="vv-obj vv-player" style={{ "--x": pos.x, "--y": pos.y }}>
                <div className="vv-stand">
                  <span className={`vv-fox ${face < 0 ? "flip" : ""}`}>🦊</span>
                </div>
              </div>
            </div>
          </div>

          <div className="vv-dpad" aria-label="Move controls">
            <button onClick={() => move(0, -1)} aria-label="Up" className="up"><ArrowUp size={20} /></button>
            <button onClick={() => move(-1, 0)} aria-label="Left" className="left"><ArrowLeft size={20} /></button>
            <button onClick={() => move(1, 0)} aria-label="Right" className="right"><ArrowRight size={20} /></button>
            <button onClick={() => move(0, 1)} aria-label="Down" className="down"><ArrowDown size={20} /></button>
          </div>
        </main>

        <aside className="vv-code">
          <div className="vv-code-head">
            <span>style.css</span>
            <span>{collected.length}/{orbs.length}</span>
          </div>
          <pre>
            <span className="vv-sel">:root</span> {"{"}
            {"\n"}
            {orbs.map((o) => {
              const got = collected.includes(o.name);
              return (
                <span key={o.name} className={got ? "got" : "miss"}>
                  {"  "}{o.name}: {got ? o.value : "???"};
                  {got && <em style={{ background: o.value }} />}
                  {"\n"}
                </span>
              );
            })}
            {"}"}
          </pre>
          <div className="vv-bar"><span style={{ width: `${(collected.length / orbs.length) * 100}%` }} /></div>
          <p>CSS variable ek naam ke andar value save karta hai. Ek baar --sky-color badlo aur poora aasman badal jata hai.</p>
        </aside>
      </div>

      {toast && (
        <div className="vv-toast" role="status">
          <strong>{toast.name} collected! +50 XP</strong>
          <code>{toast.use}</code>
        </div>
      )}

      {showEnd && (
        <div className="vv-end">
          <div>
            <h2>🏡 Village restored!</h2>
            <p>Aapne saare {orbs.length} CSS variables collect kiye aur {xp} XP kamaye.</p>
            <button onClick={restart}><RotateCcw size={15} /> Play Again</button>
            <button className="alt" onClick={onClose}>Back to Dashboard</button>
          </div>
        </div>
      )}
    </div>
  );
}