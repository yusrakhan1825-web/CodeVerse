import { useEffect, useRef, useState } from "react";
import { GitBranch, Zap, Trophy, RotateCcw, Play } from "lucide-react";
import "./GitGalaxy.css";

const H = ["a1f3c9", "b7d2e4", "c9e5a1", "d4b8f2", "e6a0c7", "f2c1d9", "09ab3e", "1d7f5b", "2e8c4a", "3f9d6b", "4a0e8c", "5b1f7d", "6c2a9e", "7d3b0f"];
const MSG = ["add stars", "fix comet", "update engine", "add moon", "polish rings", "tune thrusters", "paint planet", "refuel ship"];
const LANE_COLORS = ["#60a5fa", "#f472b6", "#facc15", "#4ade80"];

const GLOSS = {
  HEAD: "The rocket. It shows which branch you are working on.",
  commit: "Saves a snapshot of your work, like a game checkpoint.",
  branch: "Creates a new path so you can try ideas safely.",
  switch: "Moves HEAD (your rocket) to another branch.",
  merge: "Brings another branch's work into the branch you are on."
};

const C = (i, x, lane, parents) => ({ id: H[i], x, lane, parents: parents.map((p) => H[p]) });

const INIT1 = { commits: [C(0, 0, 0, [])], branches: { main: H[0] }, lanes: { main: 0 }, head: "main", n: 1 };
const INIT2 = { commits: [C(0, 0, 0, []), C(1, 1, 0, [0])], branches: { main: H[1] }, lanes: { main: 0 }, head: "main", n: 2 };
const INIT3 = {
  commits: [C(0, 0, 0, []), C(1, 1, 0, [0]), C(2, 2, 1, [1])],
  branches: { main: H[1], feature: H[2] }, lanes: { main: 0, feature: 1 }, head: "feature", n: 3
};
const INIT4 = {
  commits: [C(0, 0, 0, []), C(1, 1, 0, [0]), C(2, 2, 1, [1]), C(3, 2, 0, [1])],
  branches: { main: H[3], feature: H[2] }, lanes: { main: 0, feature: 1 }, head: "main", n: 4
};
const INIT5 = {
  commits: [C(0, 0, 0, []), C(1, 1, 0, [0]), C(2, 2, 0, [1]), C(3, 2, 1, [1])],
  branches: { main: H[2], feature: H[3] }, lanes: { main: 0, feature: 1 }, head: "main", n: 4
};
const BASE5 = new Set(INIT5.commits.map((c) => c.id));

const reach = (commits, id) => {
  const map = new Map(commits.map((c) => [c.id, c]));
  const seen = new Set();
  const stack = [id];
  while (stack.length) {
    const k = stack.pop();
    if (seen.has(k)) continue;
    seen.add(k);
    map.get(k).parents.forEach((p) => stack.push(p));
  }
  return seen;
};
const has = (s, a, b) => reach(s.commits, a).has(b);

const missions = [
  {
    title: "First Launch",
    goalText: "Make 2 new commits on main.",
    concept: "A commit is a snapshot of your project, like saving a checkpoint in a game. Each commit points back to the one before it.",
    init: INIT1,
    cmds: { commit: true, branch: [], switch: false, merge: false },
    par: 2,
    goal: (s) => s.commits.length >= 3
  },
  {
    title: "Branch Out",
    goalText: "Create the feature branch, switch to it and make a commit there.",
    concept: "A branch is a separate path. You can try new ideas on it without touching main. After you create a branch, switch to it so your commits go there.",
    init: INIT2,
    cmds: { commit: true, branch: ["feature"], switch: true, merge: false },
    par: 3,
    goal: (s) => s.head === "feature" && s.branches.feature !== s.branches.main
  },
  {
    title: "Merge Back",
    goalText: "Go to main and merge feature into it.",
    concept: "Merge brings work from one branch into the one you are on. Here main has not moved, so Git simply slides main forward. That is called a fast-forward.",
    init: INIT3,
    cmds: { commit: false, branch: [], switch: true, merge: true },
    par: 2,
    goal: (s) => s.head === "main" && has(s, s.branches.main, s.branches.feature)
  },
  {
    title: "Merge Commit",
    goalText: "Merge feature into main while you are on main.",
    concept: "When both branches have new work, Git can't just slide forward. It makes a merge commit with two parents, one from each branch.",
    init: INIT4,
    cmds: { commit: true, branch: [], switch: true, merge: true },
    par: 1,
    goal: (s) => {
      const h = s.commits.find((c) => c.id === s.branches.main);
      return h.parents.length === 2 && has(s, h.id, s.branches.feature);
    }
  },
  {
    title: "Hotfix Rush",
    goalText: "Create hotfix, commit on it, then merge both hotfix and feature into main.",
    concept: "In real projects you fix urgent bugs on a hotfix branch, then merge everything back into main. Plan your steps, the order matters.",
    init: INIT5,
    cmds: { commit: true, branch: ["hotfix"], switch: true, merge: true },
    par: 6,
    goal: (s) => {
      const hf = s.branches.hotfix;
      if (!hf || BASE5.has(hf)) return false;
      return has(s, s.branches.main, hf) && has(s, s.branches.main, s.branches.feature);
    }
  }
];

function doCommit(s, msg) {
  const parent = s.commits.find((c) => c.id === s.branches[s.head]);
  const id = H[s.n] || `g${s.n}`;
  const c = { id, x: parent.x + 1, lane: s.lanes[s.head], parents: [parent.id] };
  return { state: { ...s, commits: [...s.commits, c], branches: { ...s.branches, [s.head]: id }, n: s.n + 1 }, out: `[${s.head} ${id}] ${msg}` };
}
function doBranch(s, name) {
  const used = Object.values(s.lanes);
  let lane = 0;
  while (used.includes(lane)) lane++;
  return {
    state: { ...s, branches: { ...s.branches, [name]: s.branches[s.head] }, lanes: { ...s.lanes, [name]: lane } },
    out: `Created branch '${name}' at ${s.branches[s.head]}`
  };
}
function doSwitch(s, name) {
  return { state: { ...s, head: name }, out: `Switched to branch '${name}'` };
}
function doMerge(s, name) {
  const cur = s.branches[s.head];
  const tgt = s.branches[name];
  if (reach(s.commits, cur).has(tgt)) return { state: s, out: "Already up to date. Nothing to merge.", noop: true };
  if (reach(s.commits, tgt).has(cur)) {
    return { state: { ...s, branches: { ...s.branches, [s.head]: tgt } }, out: `Fast-forward: ${s.head} slid forward to ${tgt}` };
  }
  const a = s.commits.find((c) => c.id === cur);
  const b = s.commits.find((c) => c.id === tgt);
  const id = H[s.n] || `g${s.n}`;
  const c = { id, x: Math.max(a.x, b.x) + 1, lane: s.lanes[s.head], parents: [cur, tgt] };
  return {
    state: { ...s, commits: [...s.commits, c], branches: { ...s.branches, [s.head]: id }, n: s.n + 1 },
    out: `Merge made commit ${id} with two parents`
  };
}

export default function GitGalaxy({ onClose }) {
  const [mIdx, setMIdx] = useState(0);
  const [phase, setPhase] = useState("ready");
  const [st, setSt] = useState(missions[0].init);
  const [moves, setMoves] = useState(0);
  const [log, setLog] = useState([]);
  const [xp, setXp] = useState(0);
  const [stars, setStars] = useState(3);
  const [size, setSize] = useState({ gx: 60, gy: 84 });
  const sceneRef = useRef(null);

  const mission = missions[mIdx];

  useEffect(() => {
    const measure = () => {
      const w = sceneRef.current ? sceneRef.current.clientWidth : 600;
      setSize({ gx: Math.max(38, Math.min(72, w * 0.09)), gy: Math.max(64, Math.min(96, w * 0.14)) });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    if (phase !== "playing" || !mission.goal(st)) return;
    const t = setTimeout(() => {
      const s = moves <= mission.par ? 3 : moves <= mission.par + 2 ? 2 : 1;
      setStars(s);
      setXp((x) => x + 100 + (s === 3 ? 50 : 0));
      setPhase(mIdx === missions.length - 1 ? "done" : "win");
    }, 900);
    return () => clearTimeout(t);
  }, [st, phase]); // eslint-disable-line react-hooks/exhaustive-deps

  const loadMission = (i) => {
    setMIdx(i);
    setSt(missions[i].init);
    setMoves(0);
    setLog([]);
    setPhase("playing");
  };

  const run = (line, fn) => {
    if (phase !== "playing") return;
    const r = fn(st);
    setLog((l) => [...l, { cmd: line, out: r.out, noop: r.noop }].slice(-6));
    if (!r.noop) {
      setSt(r.state);
      setMoves((m) => m + 1);
    }
  };

  const names = Object.keys(st.branches);
  const msg = MSG[st.n % MSG.length];
  const deck = [];
  if (mission.cmds.commit) deck.push({ k: "commit", line: `git commit -m "${msg}"`, fn: (s) => doCommit(s, msg) });
  mission.cmds.branch.filter((n) => !st.branches[n]).forEach((n) => deck.push({ k: "branch", line: `git branch ${n}`, fn: (s) => doBranch(s, n) }));
  if (mission.cmds.switch) names.filter((n) => n !== st.head).forEach((n) => deck.push({ k: "switch", line: `git switch ${n}`, fn: (s) => doSwitch(s, n) }));
  if (mission.cmds.merge) names.filter((n) => n !== st.head).forEach((n) => deck.push({ k: "merge", line: `git merge ${n}`, fn: (s) => doMerge(s, n) }));

  const { gx, gy } = size;
  const ps = Math.max(26, gx * 0.6);
  const maxLane = Math.max(...Object.values(st.lanes));
  const maxX = Math.max(...st.commits.map((c) => c.x));
  const byId = Object.fromEntries(st.commits.map((c) => [c.id, c]));
  const color = (lane) => LANE_COLORS[lane % LANE_COLORS.length];
  const headCommit = byId[st.branches[st.head]];

  const flagIndex = {};
  const flags = Object.entries(st.branches).map(([name, id]) => {
    const idx = flagIndex[id] || 0;
    flagIndex[id] = idx + 1;
    const c = byId[id];
    return { name, x: c.x * gx, y: c.lane * gy - ps / 2 - 14 - idx * 20, lane: st.lanes[name] };
  });

  const usedKinds = ["HEAD", ...new Set([...(mission.cmds.commit ? ["commit"] : []), ...(mission.cmds.branch.length ? ["branch"] : []), ...(mission.cmds.switch ? ["switch"] : []), ...(mission.cmds.merge ? ["merge"] : [])])];

  return (
    <div className="gg-game">
      <header className="gg-header">
        <button className="gg-back" onClick={onClose}>← Dashboard</button>
        <div className="gg-brand"><GitBranch size={20} /> GIT <span>GALAXY</span></div>
        <div className="gg-xp"><Zap size={16} /> {xp} XP</div>
      </header>

      <div className="gg-hud">
        <div>
          <small>MISSION {mIdx + 1} / {missions.length}</small>
          <h2>{mission.title}</h2>
          <p>{mission.goalText}</p>
        </div>
        <span className="gg-moves">{moves} moves <em>par {mission.par}</em></span>
      </div>

      <div className="gg-body">
        <main>
          <div className="gg-scene" ref={sceneRef}>
            <div className="gg-stage">
              <div className="gg-plane">
                <div className="gg-stars" />
                <div className="gg-stars near" />
                <span className="gg-deco a">🪐</span>
                <span className="gg-deco b">🌙</span>

                <div className="gg-graph" style={{ left: `calc(50% - ${(maxX * gx) / 2}px)`, top: `calc(50% - ${(maxLane * gy) / 2}px)` }}>
                  <svg className="gg-edges" width="1" height="1">
                    {st.commits.flatMap((c) =>
                      c.parents.map((p, i) => {
                        const a = byId[p];
                        const x1 = a.x * gx, y1 = a.lane * gy, x2 = c.x * gx, y2 = c.lane * gy;
                        return (
                          <path
                            key={`${p}-${c.id}`}
                            d={`M ${x1} ${y1} C ${x1 + gx * 0.5} ${y1}, ${x2 - gx * 0.5} ${y2}, ${x2} ${y2}`}
                            stroke={color(c.lane)}
                            strokeWidth="3"
                            strokeDasharray={i ? "6 6" : undefined}
                            fill="none"
                            strokeLinecap="round"
                          />
                        );
                      })
                    )}
                  </svg>

                  {st.commits.map((c) => (
                    <div
                      key={c.id}
                      className={`gg-planet ${c.parents.length > 1 ? "merge" : ""} ${headCommit && headCommit.id === c.id ? "head" : ""}`}
                      style={{ left: c.x * gx, top: c.lane * gy, width: ps, height: ps, "--c": color(c.lane) }}
                    >
                      <i className="gg-ball" />
                      <b className="gg-hash" style={{ fontSize: Math.max(7, gx * 0.14) }}>{c.id}</b>
                    </div>
                  ))}

                  {flags.map((f) => (
                    <span
                      key={f.name}
                      className={`gg-flag ${f.name === st.head ? "cur" : ""}`}
                      style={{ left: f.x, top: f.y, "--c": color(f.lane) }}
                    >
                      {f.name === st.head ? "HEAD → " : ""}{f.name}
                    </span>
                  ))}

                  <div className="gg-rocket" style={{ left: headCommit.x * gx, top: headCommit.lane * gy + ps / 2 + 20, fontSize: Math.max(20, gx * 0.5) }}>
                    <span>🚀</span>
                  </div>
                </div>
              </div>
            </div>

            {phase !== "playing" && (
              <div className="gg-cover">
                <div>
                  {phase === "ready" && (
                    <>
                      <h2>Mission 1: {missions[0].title}</h2>
                      <p>{missions[0].concept}</p>
                      <p className="goal">Goal: {missions[0].goalText}</p>
                      <button onClick={() => loadMission(0)}><Play size={15} /> Launch mission</button>
                    </>
                  )}
                  {phase === "win" && (
                    <>
                      <div className="gg-icon"><Trophy size={38} /></div>
                      <h2>Mission complete!</h2>
                      <div className="gg-stars-row">{[1, 2, 3].map((n) => (n <= stars ? "⭐" : "☆"))}</div>
                      <p>You used {moves} moves (par {mission.par}).</p>
                      <p className="goal">Next: {missions[mIdx + 1].title}. {missions[mIdx + 1].concept}</p>
                      <button onClick={() => loadMission(mIdx + 1)}>Next mission <Play size={15} /></button>
                    </>
                  )}
                  {phase === "done" && (
                    <>
                      <div className="gg-icon"><Trophy size={38} /></div>
                      <h2>Galaxy saved!</h2>
                      <div className="gg-stars-row">{[1, 2, 3].map((n) => (n <= stars ? "⭐" : "☆"))}</div>
                      <p>You finished all {missions.length} missions and earned {xp} XP. You can now branch and merge like a pro.</p>
                      <button onClick={() => { setXp(0); loadMission(0); }}><RotateCcw size={15} /> Play again</button>
                      <button className="alt" onClick={onClose}>Back to Dashboard</button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="gg-deck">
            {deck.map((c) => (
              <button key={c.line} className={`gg-cmd ${c.k}`} onClick={() => run(c.line, c.fn)} disabled={phase !== "playing"}>
                <code>{c.line}</code>
                <small>{GLOSS[c.k]}</small>
              </button>
            ))}
            <button className="gg-reset" onClick={() => loadMission(mIdx)} disabled={phase !== "playing"}>
              <RotateCcw size={14} /> Reset mission
            </button>
          </div>

          <div className="gg-term">
            <div className="gg-term-head">terminal</div>
            {log.length === 0 && <p className="dim">$ Pick a command above to begin.</p>}
            {log.map((l, i) => (
              <p key={i}>
                <span className="cmd">$ {l.cmd}</span>
                <span className={l.noop ? "out warn" : "out"}>{l.out}</span>
              </p>
            ))}
          </div>
        </main>

        <aside className="gg-notes">
          <div className="gg-notes-head"><span>Mission briefing</span></div>
          <p className="gg-concept">{mission.concept}</p>
          <div className="gg-notes-head"><span>Git words</span></div>
          {usedKinds.map((k) => (
            <div key={k} className="gg-word">
              <code>{k === "HEAD" ? "HEAD" : `git ${k}`}</code>
              <small>{GLOSS[k]}</small>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}