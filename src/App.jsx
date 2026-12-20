import BugHunter from "./games/BugHunter";
import MapExplorer from "./games/MapExplorer";
import CSSArena from "./games/CSSArena";
import JSDungeon from "./games/JSDungeon";
import GameMusicPlayer from "./components/GameMusicPlayer";
import CodePuzzle from "./games/CodePuzzle";
import Footer from "./components/Footer";
import BrainLab from "./games/BrainLab";
import HouseBuilder from "./games/HouseBuilder";
import DeveloperKnowledgeHub from "./components/DeveloperKnowledgeHub";
import HeroVideoCarousel from "./components/HeroVideoCarousel";
import VariableVillage from "./games/VariableVillage";
import Suggestions from "./components/Suggestions";
import GitGalaxy from "./games/GitGalaxy";
import CodeRush from "./games/CodeRush";
import FullStackLearning from "./components/FullStackLearning";
const heroVideo = `${import.meta.env.BASE_URL}codeverse-hero.mp4`;
import { useState } from "react";
import MusicTopBar from "./components/MusicTopBar";
import {
  LayoutDashboard,
  Gamepad2,
  Target,
  Zap,
  Play,
  ArrowUpRight,
  ChevronRight,
  Sparkles,
  Bug,
  Palette,
  Braces,
  Database,
  GitBranch,
  Menu,
  X,
  TreePine,
  Brain,
  Puzzle,
  BookOpen,
  Lightbulb, Home
} from "lucide-react";
import "./App.css";

const games = [
  {
    title: "Code Rush",
    category: "Arcade",
    level: "All Levels",
    description: "How fast can you solve the coding challenge?",
    icon: Zap,
    color: "cyan",
    players: "3.1k playing"
  },
  {
    title: "House Builder",
    category: "JavaScript",
    level: "Beginner",
    description: "Build beautiful houses by solving JavaScript challenges.",
    icon: Home,
    color: "orange",
    players: "New adventure"
  },

  {
    title: "JS Dungeon",
    category: "JavaScript",
    level: "Intermediate",
    description: "Solve logic puzzles and escape the dungeon.",
    icon: Braces,
    color: "orange",
    players: "2.4k playing"
  },

  {
    title: "Variable Village",
    category: "CSS Variables",
    level: "Beginner",
    description: "Restore a colorful village by collecting CSS variables.",
    icon: TreePine,
    color: "green",
    players: "New adventure"
  },
  {
    title: "Bug Hunter",
    category: "Debugging",
    level: "Beginner",
    description: "Find the bugs. Fix the code. Save the program.",
    icon: Bug,
    color: "purple",
    players: "1.2k playing"
  },
  {
    title: "CSS Arena",
    category: "Frontend",
    level: "Intermediate",
    description: "Turn creative designs into pixel-perfect layouts.",
    icon: Palette,
    color: "blue",
    players: "856 playing"
  },

  {
    title: "Database Wars",
    category: "Database",
    level: "Advanced",
    description: "Test your database knowledge in the arena.",
    icon: Database,
    color: "green",
    players: "640 playing"
  },
  {
    title: "Git Galaxy",
    category: "Developer Tools",
    level: "Beginner",
    description: "Explore commits, branches and version control.",
    icon: GitBranch,
    color: "pink",
    players: "920 playing"
  },
  {
    title: "Map Explorer",
    category: "Adventure",
    level: "Beginner",
    description: "Explore mysterious worlds, collect crystals and unlock new areas.",
    icon: Target,
    color: "green",
    players: "New adventure"
  }
];

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Game Library", icon: Gamepad2 },
  { label: "Explore & Learn", icon: BookOpen },
  { label: "Code Puzzles", icon: Puzzle },
  { label: "Brain Lab", icon: Brain }
];

function App() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [activeGame, setActiveGame] = useState("");
  const [activeTool, setActiveTool] = useState("");
  const [activePanel, setActivePanel] = useState("");
  const [selectedSong, setSelectedSong] = useState(0);



  const playGame = (gameName) => {
    if (
      [
        "Variable Village",
        "Bug Hunter",
        "Map Explorer",
        "CSS Arena",
        "JS Dungeon", "Git Galaxy", "Code Rush", "House Builder"
      ].includes(gameName)
    ) {
      setActiveGame(gameName);
      setNotice("");
    } else {
      setNotice(`${gameName} is coming soon!`);
    }
  };

  return (
    <div className="app-shell">
      {menuOpen && (
        <button
          className="mobile-overlay"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Code2Icon /></div>
          <span>CODE<span>VERSE</span></span>
          <button
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">MENU</div>
        <nav className="nav-list">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`nav-item ${activeNav === item.label ? "active" : ""}`}
                onClick={() => {
                  setActiveNav(item.label);
                  setMenuOpen(false);
                  setNotice("");

                  if (item.label === "Code Puzzles") {
                    setActiveTool("Code Puzzles");
                  } else if (item.label === "Brain Lab") {
                    setActiveTool("Brain Lab");
                  } else {
                    setActiveTool("");
                  }

                  if (item.label === "Game Library") {
                    setTimeout(() => {
                      document.getElementById("games-section")?.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                      });
                    }, 100);
                  }
                  if (item.label === "Explore & Learn") {
                    setTimeout(() => {
                      document.querySelector(".knowledge-section")?.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                      });
                    }, 100);
                  }

                  if (item.label === "Dashboard") {
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth"
                    });
                  }
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
                {item.label === "Challenges" && (
                  <span className="nav-count">3</span>
                )}
              </button>
            );
          })}
        </nav>


      <GameMusicPlayer
  selectedSong={selectedSong}
  setSelectedSong={setSelectedSong}
/>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-glow"><Sparkles size={20} /></div>
            <h3>Level up your skills</h3>
            <p>Every challenge makes you a better developer.</p>
            <button onClick={() => setNotice("Your next mission is waiting!")}>
              Explore missions <ArrowUpRight size={15} />
            </button>
          </div>

        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
            <div>
              <div className="breadcrumb">CODEVERSE <span>/</span> {activeNav.toUpperCase()}</div>
              <h2>{activeNav === "Dashboard" ? "Dashboard" : activeNav}</h2>
            </div>
          </div>

<MusicTopBar
  selectedSong={selectedSong}
  setSelectedSong={setSelectedSong}
/>


          <div className="topbar-actions">
            <button
              className="topbar-option suggestions-option"
              onClick={() => setActivePanel("suggestions")}
            >
              <Lightbulb size={17} />
              <span>Suggestions</span>
            </button>

            <button
              className="topbar-option learning-option"
              onClick={() => setActivePanel("learning")}
            >
              <BookOpen size={17} />
              <span>Full Stack Learning</span>
            </button>
          </div>
        </header>

        <div className="dashboard-body">




          <section className="video-hero">
            <video
              className="hero-background-video"
              autoPlay
              muted
              loop
              playsInline
            >
              <source src={heroVideo} type="video/mp4" />
            </video>

            <div className="hero-video-overlay"></div>

            <div className="video-hero-content">

              {/* LEFT SIDE */}
              <div className="hero-left">

                <div className="video-hero-tag">
                  <Sparkles size={15} />
                  WELCOME TO YOUR DEVELOPER UNIVERSE
                </div>

                <h1>
                  ENTER THE
                  <span> CODEVERSE.</span>
                </h1>

                <p>
                  Learn Code. Play Games. Build Skills.
                  <br />
                  Your next coding adventure starts here.
                </p>

                <button
                  className="video-hero-button"
                  onClick={() =>
                    document.getElementById("games-section")?.scrollIntoView({
                      behavior: "smooth"
                    })
                  }
                >
                  <Play size={17} fill="currentColor" />
                  EXPLORE GAMES
                  <ArrowUpRight size={17} />
                </button>

                <div className="video-hero-bottom">
                  <span>01 — EXPLORE</span>
                  <span>02 — PLAY</span>
                  <span>03 — LEVEL UP</span>
                </div>

              </div>

              {/* RIGHT SIDE - 3D VIDEO CAROUSEL */}
              <div className="hero-right">
                <HeroVideoCarousel />
              </div>

            </div>

            <div className="hero-video-label">
              <span></span> THE GAME UNIVERSE
            </div>
          </section>





          <section className="games-section" id="games-section">
            <div className="section-heading">
              <div>
                <div className="eyebrow"><Gamepad2 size={14} /> THE GAME UNIVERSE</div>
                <h2>Explore <span>games</span></h2>
                <p>Choose your next challenge and sharpen your developer skills.</p>
              </div>
              <button
                className="text-button"
                onClick={() => {
                  document.getElementById("games-section")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                  });
                }}
              >
                View all games <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="games-grid">
              {games.map((game) => {
                const Icon = game.icon;
                return (
                  <article className="game-card" key={game.title}>
                    <div className={`game-icon ${game.color}`}><Icon size={24} /></div>
                    <div className="game-card-top">
                      <span className="game-category">{game.category}</span>
                      <span className="game-level">{game.level}</span>
                    </div>
                    <h3>{game.title}</h3>
                    <p>{game.description}</p>
                    <div className="game-card-bottom">
                      <span className="players"><span /> {game.players}</span>
                      <button
                        className="play-button"
                        onClick={() => playGame(game.title)}
                        aria-label={`Play ${game.title}`}
                      >
                        <Play size={15} fill="currentColor" />
                      </button>
                    </div>
                  </article>
                );
              })}

            </div>
          </section>


          <DeveloperKnowledgeHub />


          <section className="bottom-grid">

            {/* CODE PUZZLES */}
            <div
              className="progress-card code-puzzles-card"
              onClick={() => {
                setActiveNav("Code Puzzles");
                setActiveTool("Code Puzzles");
                setActiveGame("");
                setNotice("");
              }}
              style={{ cursor: "pointer" }}
            >
              <div className="daily-icon">
                <Puzzle size={23} />
              </div>

              <div className="daily-content">
                <div className="eyebrow">CODEVERSE CHALLENGE</div>
                <h3>Code Puzzles</h3>
                <p>
                  Arrange code, solve programming problems and
                  sharpen your coding logic.
                </p>

                <button onClick={(e) => {
  e.stopPropagation();
  setActiveNav("Code Puzzles");
  setActiveTool("Code Puzzles");
  setActiveGame("");
  setNotice("");
}}>
                  Enter Puzzles <ChevronRight size={16} />
                </button>
              </div>

              <div className="daily-decoration">
                <Puzzle size={90} />
              </div>
            </div>

            {/* BRAIN LAB */}
            <div
              className="progress-card brain-lab-card"
              onClick={() => {
                setActiveNav("Brain Lab");
                setActiveTool("Brain Lab");
                setActiveGame("");
                setNotice("");
              }}
              style={{ cursor: "pointer" }}
            >
              <div className="progress-title">
                <div>
                  <div className="eyebrow">THINK. SOLVE. DISCOVER.</div>
                  <h3>Brain Lab</h3>
                </div>
                <Brain size={27} />
              </div>

              <p className="brain-description">
                Challenge your mind with logic, patterns,
                memory and problem-solving activities.
              </p>
              <button
                className="brain-lab-button"
                onClick={() => {
                  setActiveNav("Brain Lab");
                  setActiveTool("Brain Lab");
                  setActiveGame("");
                  setNotice("");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Enter Brain Lab <ArrowUpRight size={17} />
              </button>

              <div className="brain-decoration">
                <Brain size={100} />
              </div>
            </div>

          </section>


          {notice && (
            <div className="notice-toast" role="status">
              <Sparkles size={17} />
              <span>{notice}</span>
              <button onClick={() => setNotice("")} aria-label="Dismiss"><X size={16} /></button>
            </div>
          )}

          <Footer />
        </div>
      </main>
      {
        activeGame === "Variable Village" && (
          <VariableVillage onClose={() => setActiveGame("")} />
        )
      }
      {
        activeGame === "Bug Hunter" && (
          <BugHunter onClose={() => setActiveGame("")} />
        )
      }

      {
        activeGame === "Map Explorer" && (
          <MapExplorer onClose={() => setActiveGame("")} />
        )
      }

      {
        activeGame === "CSS Arena" && (
          <CSSArena onClose={() => setActiveGame("")} />
        )
      }
      {
        activeGame === "JS Dungeon" && (
          <JSDungeon onClose={() => setActiveGame("")} />
        )
      }
      {
        activeTool === "Code Puzzles" && (
          <CodePuzzle
            onClose={() => {
              setActiveTool("");
              setActiveNav("Dashboard");
            }}
          />
        )
      }

      {
        activeTool === "Brain Lab" && (
          <BrainLab
            onClose={() => {
              setActiveTool("");
              setActiveNav("Dashboard");
            }}
          />
        )
      }
      {
        activePanel === "suggestions" && (
          <Suggestions onClose={() => setActivePanel("")} />
        )
      }

      {
        activePanel === "learning" && (
          <FullStackLearning onClose={() => setActivePanel("")} />
        )
      }
      {activeGame === "Git Galaxy" && (
        <GitGalaxy onClose={() => setActiveGame("")} />
      )}

      {activeGame === "Code Rush" && (
        <CodeRush onClose={() => setActiveGame("")} />
      )}
      {activeGame === "House Builder" && (
        <HouseBuilder onClose={() => setActiveGame("")} />
      )}
     
    </div >
  );
}

function Code2Icon() {
  return <Braces size={23} />;
}

export default App;
