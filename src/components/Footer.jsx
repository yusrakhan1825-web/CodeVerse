
import {
  Code2,
  Heart,
  ArrowUp,
  Gamepad2,
  BookOpen,
  Lightbulb,
} from "lucide-react";
import "./Footer.css";

export default function Footer() {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="cv-footer">
      <div className="cv-footer-glow" />

      <div className="cv-footer-container">
        <div className="cv-footer-main">

          <div className="cv-footer-brand">
            <div className="cv-footer-logo">
              <Code2 size={25} />
            </div>

            <h2>
              CODE<span>VERSE</span>
            </h2>

            <p>
              Where coding meets creativity.
              Learn, play, experiment, and level up
              your development skills.
            </p>
{/* 
            <a
              href="https://github.com/yusrakhan1825-web"
              target="_blank"
              rel="noreferrer"
              className="cv-footer-github"
            >
              GitHub ↗
            </a> */}
          </div>

          <div className="cv-footer-links">
            <h3>Explore</h3>
            <a href="#home">Home</a>
            <a href="#games">Game Library</a>
            <a href="#explore">Explore & Learn</a>
          </div>

          <div className="cv-footer-links">
            <h3>Discover</h3>
            <a href="#games">
              <Gamepad2 size={15} /> Coding Games
            </a>
            <a href="#explore">
              <BookOpen size={15} /> Learning Paths
            </a>
            <a href="#explore">
              <Lightbulb size={15} /> Code Puzzles
            </a>
          </div>

          <div className="cv-footer-message">
            <span className="cv-footer-tag">
              YOUR CODING JOURNEY
            </span>

            <h3>
              Think. Code.
              <span> Conquer.</span>
            </h3>

            <p>
              Every great developer started with
              a single line of code.
            </p>

            <button onClick={scrollTop}>
              Back to top <ArrowUp size={16} />
            </button>
          </div>

        </div>

        <div className="cv-footer-bottom">
          <p>
            © {new Date().getFullYear()} CodeVerse.
            All rights reserved.
          </p>

         <p className="cv-footer-credit">
  Crafted with <Heart size={14} fill="currentColor" />
  <span>by YUSRA KHAN</span>
  <span className="footer-sparkle">✦</span>
</p>
        </div>
      </div>
    </footer>
  );
}
