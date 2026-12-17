
import {
  X,
  Code2,
  Server,
  Database,
  GitBranch,
  Play,
  ArrowUpRight,
  Globe
} from "lucide-react";

import "./LearningPanels.css";

const learningPaths = [
  {
    title: "Frontend Development",
    description: "Build the visual part of websites that users interact with.",
    topics: ["HTML", "CSS", "JavaScript", "React"],
    icon: Code2,
    color: "orange",
  },
  {
    title: "Backend Development",
    description: "Understand how websites work behind the scenes.",
    topics: ["Node.js", "Express.js", "REST APIs", "Authentication"],
    icon: Server,
    color: "blue",
  },
  {
    title: "Databases",
    description: "Store, organize and manage application data.",
    topics: ["MongoDB", "SQL", "Firebase"],
    icon: Database,
    color: "yellow",
  },
  {
    title: "Developer Tools",
    description: "Build projects, manage code and publish your work.",
    topics: ["Git", "GitHub", "npm", "Deployment"],
    icon: GitBranch,
    color: "purple",
  },
];

export default function FullStackLearning({ onClose }) {
  const youtubeLink = "https://www.youtube.com/";

  return (
    <div className="learning-overlay" onClick={onClose}>
      <div
        className="learning-panel fullstack-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="panel-close" onClick={onClose} aria-label="Close">
          <X />
        </button>

        <div className="fullstack-hero">
          <span className="panel-eyebrow">CODEVERSE LEARNING HUB</span>

          <h2>
            Become a <span>Full Stack Developer</span>
          </h2>

          <p>
            Learn how to build complete web applications — from the interface
            users see to the systems that power everything behind it.
          </p>

          <div className="fullstack-tagline">
            <Globe size={16} /> Learn. Build. Create.
          </div>
        </div>

        <h3 className="learning-section-title">Your Learning Roadmap</h3>

        <div className="learning-path-grid">
          {learningPaths.map((path) => {
            const Icon = path.icon;

            return (
              <div
                className={`learning-path-card ${path.color}`}
                key={path.title}
              >
                <div className="learning-path-icon">
                  <Icon size={23} />
                </div>

                <h3>{path.title}</h3>
                <p>{path.description}</p>

                <div className="learning-tags">
                  {path.topics.map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="youtube-learning-card">
          <div className="youtube-icon">
            <Play size={29} />
          </div>

          <div className="youtube-content">
            <span className="panel-eyebrow">WATCH & LEARN</span>
            <h3>Continue Learning on YouTube</h3>
            <p>
              Explore tutorials and practical lessons on our YouTube channel.
            </p>
          </div>

          <a href={youtubeLink} target="_blank" rel="noreferrer">
            Visit Channel <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </div>
  );
}
