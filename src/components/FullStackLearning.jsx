
import { useEffect, useState } from "react";
import {
  X,
  Code2,
  Server,
  Database,
  GitBranch,
  ArrowUpRight,
  Globe,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  BookOpen,
  Trophy,
  Lightbulb
} from "lucide-react";

import "./LearningPanels.css";

const learningPaths = [
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Build beautiful and interactive websites.",
    topics: ["HTML", "CSS", "JavaScript", "React"],
    icon: Code2,
    color: "orange",
    lessons: [
      {
        title: "Introduction to HTML",
        level: "Beginner",
        duration: "10 min",
        explanation:
          "HTML stands for HyperText Markup Language. It provides the structure and content of a webpage using elements called tags.",
        points: [
          "HTML creates webpage structure.",
          "Tags define headings, paragraphs, images and links.",
          "Most HTML elements have an opening and closing tag."
        ],
        code: `<h1>Welcome to CODEVERSE</h1>
<p>Start your coding journey!</p>
<a href="https://example.com">Visit</a>`,
        question: "What is the main purpose of HTML?",
        options: [
          "Style a webpage",
          "Structure webpage content",
          "Store database records",
          "Run a server"
        ],
        answer: 1
      },
      {
        title: "CSS Fundamentals",
        level: "Beginner",
        duration: "12 min",
        explanation:
          "CSS stands for Cascading Style Sheets. It controls how HTML elements look, including colors, spacing, fonts and layouts.",
        points: [
          "CSS styles HTML elements.",
          "Selectors target elements.",
          "Properties define visual styles."
        ],
        code: `h1 {
  color: purple;
  font-size: 32px;
  text-align: center;
}`,
        question: "Which CSS property changes text color?",
        options: ["font-size", "background", "color", "display"],
        answer: 2
      },
      {
        title: "JavaScript Basics",
        level: "Beginner",
        duration: "15 min",
        explanation:
          "JavaScript makes websites interactive. It can respond to clicks, update content, validate forms and work with data.",
        points: [
          "JavaScript adds behavior to webpages.",
          "Variables store values.",
          "Functions organize reusable instructions."
        ],
        code: `const name = "Developer";

function greet() {
  return "Hello, " + name;
}

console.log(greet());`,
        question:
          "Which keyword declares a block-scoped variable that cannot be reassigned?",
        options: ["var", "let", "const", "function"],
        answer: 2
      }
    ]
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Learn how applications work behind the scenes.",
    topics: ["Node.js", "Express.js", "REST APIs", "Authentication"],
    icon: Server,
    color: "blue",
    lessons: [
      {
        title: "Introduction to Node.js",
        level: "Beginner",
        duration: "12 min",
        explanation:
          "Node.js allows JavaScript to run outside the browser. Developers use it to build servers, APIs and backend applications.",
        points: [
          "Node.js uses the JavaScript runtime.",
          "It is commonly used for backend development.",
          "npm helps install and manage packages."
        ],
        code: `// Save as app.js
console.log("Hello from Node.js!");

// Run in terminal:
// node app.js`,
        question: "What does Node.js allow you to do?",
        options: [
          "Only style HTML",
          "Run JavaScript outside the browser",
          "Design images",
          "Create CSS animations"
        ],
        answer: 1
      },
      {
        title: "Getting Started with Express",
        level: "Beginner",
        duration: "15 min",
        explanation:
          "Express.js is a web framework for Node.js. It makes creating server routes and handling HTTP requests easier.",
        points: [
          "Express is built for Node.js.",
          "Routes respond to URLs and HTTP methods.",
          "A server listens for incoming requests."
        ],
        code: `const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to my API!");
});

app.listen(3000);`,
        question: "Which method creates a GET route in Express?",
        options: [
          "app.post()",
          "app.get()",
          "app.listen()",
          "app.useCSS()"
        ],
        answer: 1
      },
      {
        title: "Understanding REST APIs",
        level: "Beginner",
        duration: "15 min",
        explanation:
          "An API allows different software systems to communicate. REST APIs commonly use HTTP methods to work with resources.",
        points: [
          "GET retrieves data.",
          "POST creates data.",
          "PUT or PATCH updates data.",
          "DELETE removes data."
        ],
        code: `GET    /users
POST   /users
PATCH  /users/1
DELETE /users/1`,
        question: "Which HTTP method is commonly used to retrieve data?",
        options: ["POST", "DELETE", "GET", "PATCH"],
        answer: 2
      }
    ]
  },
  {
    id: "databases",
    title: "Databases",
    description: "Store, organize and manage application data.",
    topics: ["MongoDB", "SQL", "Firebase"],
    icon: Database,
    color: "yellow",
    lessons: [
      {
        title: "What is a Database?",
        level: "Beginner",
        duration: "10 min",
        explanation:
          "A database is an organized collection of information. Applications use databases to store and retrieve information such as users, products and bookings.",
        points: [
          "Databases store application data.",
          "Data can be searched and updated.",
          "Different database systems use different data models."
        ],
        code: `Example user record:
{
  name: "Alex",
  role: "Developer",
  active: true
}`,
        question: "Why do applications use databases?",
        options: [
          "To store and manage data",
          "To style buttons",
          "To create animations",
          "To edit images"
        ],
        answer: 0
      },
      {
        title: "Introduction to MongoDB",
        level: "Beginner",
        duration: "12 min",
        explanation:
          "MongoDB is a NoSQL document database. It stores records in flexible, JSON-like documents grouped into collections.",
        points: [
          "MongoDB is a document database.",
          "Documents contain fields and values.",
          "Collections group related documents."
        ],
        code: `{
  name: "Sara",
  age: 22,
  skills: ["HTML", "CSS", "JavaScript"]
}`,
        question: "MongoDB primarily stores data in which format?",
        options: [
          "HTML pages",
          "Documents",
          "CSS files",
          "Images only"
        ],
        answer: 1
      },
      {
        title: "Firebase Fundamentals",
        level: "Beginner",
        duration: "15 min",
        explanation:
          "Firebase is a Google development platform offering services such as authentication, databases, hosting and storage.",
        points: [
          "Firebase Authentication manages user sign-in.",
          "Cloud Firestore stores application data.",
          "Firebase offers multiple development services."
        ],
        code: `import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  projectId: "your-project-id"
};

const app = initializeApp(firebaseConfig);`,
        question: "Which Firebase service is used for user sign-in?",
        options: [
          "Firebase Hosting",
          "Firebase Authentication",
          "Cloud Storage",
          "Firebase Analytics"
        ],
        answer: 1
      }
    ]
  },
  {
    id: "tools",
    title: "Developer Tools",
    description: "Manage code, build projects and publish your work.",
    topics: ["Git", "GitHub", "npm", "Deployment"],
    icon: GitBranch,
    color: "purple",
    lessons: [
      {
        title: "Introduction to Git",
        level: "Beginner",
        duration: "10 min",
        explanation:
          "Git is a version control system. It tracks changes in your project so developers can review work and return to earlier versions.",
        points: [
          "Git tracks code changes.",
          "Commits save snapshots of your work.",
          "Branches help developers work independently."
        ],
        code: `git init
git add .
git commit -m "First commit"`,
        question: "What is Git mainly used for?",
        options: [
          "Version control",
          "Styling webpages",
          "Managing databases",
          "Creating images"
        ],
        answer: 0
      },
      {
        title: "GitHub Basics",
        level: "Beginner",
        duration: "12 min",
        explanation:
          "GitHub is an online platform for hosting Git repositories. It helps developers collaborate, share projects and manage code.",
        points: [
          "Repositories contain project files.",
          "Push uploads local commits.",
          "Pull retrieves remote changes."
        ],
        code: `git remote add origin YOUR_REPOSITORY_URL
git push -u origin main`,
        question: "What is GitHub commonly used for?",
        options: [
          "Hosting Git repositories",
          "Writing CSS only",
          "Running SQL queries",
          "Designing logos"
        ],
        answer: 0
      },
      {
        title: "npm and Deployment",
        level: "Beginner",
        duration: "15 min",
        explanation:
          "npm is a package manager for JavaScript. Deployment is the process of making your application available to users.",
        points: [
          "npm installs project packages.",
          "package.json stores project information and scripts.",
          "Deployment publishes your application."
        ],
        code: `npm install
npm run build
npm run dev`,
        question: "What is npm primarily used for?",
        options: [
          "Managing JavaScript packages",
          "Drawing website layouts",
          "Editing videos",
          "Creating database tables"
        ],
        answer: 0
      }
    ]
  }
];

const STORAGE_KEY = "codeverse-fullstack-progress";

const getSavedProgress = () => {
  try {
    if (typeof window === "undefined") return [];

    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

export default function FullStackLearning({ onClose }) {
  const [selectedPath, setSelectedPath] = useState(null);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [completed, setCompleted] = useState(getSavedProgress);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizChecked, setQuizChecked] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(completed)
      );
    } catch {
      // Progress remains available during the current session.
    }
  }, [completed]);

  const activeLesson = selectedPath?.lessons[lessonIndex];

  const lessonKey = selectedPath
    ? `${selectedPath.id}-${lessonIndex}`
    : null;

  const isCompleted =
    lessonKey !== null && completed.includes(lessonKey);

  const totalLessons = learningPaths.reduce(
    (sum, path) => sum + path.lessons.length,
    0
  );

  const progressPercent = Math.min(
    100,
    Math.round((completed.length / totalLessons) * 100)
  );

  const openPath = (path) => {
    setSelectedPath(path);
    setLessonIndex(0);
    setSelectedAnswer(null);
    setQuizChecked(false);
  };

  const changeLesson = (index) => {
    setLessonIndex(index);
    setSelectedAnswer(null);
    setQuizChecked(false);
  };

  const markComplete = () => {
    if (!lessonKey || completed.includes(lessonKey)) return;

    setCompleted((previous) =>
      previous.includes(lessonKey)
        ? previous
        : [...previous, lessonKey]
    );
  };

  return (
    <div className="learning-overlay" onClick={onClose}>
      <div
        className="learning-panel fullstack-panel functional-fullstack"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="panel-close"
          onClick={onClose}
          aria-label="Close"
        >
          <X />
        </button>

        {!selectedPath ? (
          <>
            <div className="fullstack-hero">
              <span className="panel-eyebrow">
                CODEVERSE LEARNING HUB
              </span>

              <h2>
                Become a <span>Full Stack Developer</span>
              </h2>

              <p>
                Learn how to build complete web applications —
                from the interface users see to the systems that
                power everything behind it.
              </p>

              <div className="fullstack-tagline">
                <Globe size={16} />
                Learn. Build. Create.
              </div>
            </div>

            <div className="fs-progress-card">
              <div className="fs-progress-heading">
                <span>
                  <Trophy size={17} />
                  Your learning progress
                </span>

                <strong>{progressPercent}%</strong>
              </div>

              <div className="fs-progress-track">
                <div
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <small>
                {completed.length} of {totalLessons} lessons
                completed
              </small>
            </div>

            <h3 className="learning-section-title">
              Choose Your Learning Path
            </h3>

            <div className="learning-path-grid">
              {learningPaths.map((path) => {
                const Icon = path.icon;

                const done = path.lessons.filter(
                  (_, index) =>
                    completed.includes(`${path.id}-${index}`)
                ).length;

                return (
                  <button
                    className={`learning-path-card ${path.color} fs-path-button`}
                    key={path.id}
                    onClick={() => openPath(path)}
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

                    <div className="fs-card-bottom">
                      <span>
                        {done}/{path.lessons.length} lessons
                        completed
                      </span>

                      <span className="fs-start-label">
                        Explore <ArrowUpRight size={15} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <button
              className="fs-back-button"
              onClick={() => {
                setSelectedPath(null);
                setSelectedAnswer(null);
                setQuizChecked(false);
              }}
            >
              <ArrowLeft size={16} />
              All learning paths
            </button>

            <div className="fs-lesson-header">
              <span className="panel-eyebrow">
                {selectedPath.title.toUpperCase()}
              </span>

              <h2>{activeLesson.title}</h2>

              <div className="fs-lesson-meta">
                <span>
                  <BookOpen size={14} />
                  {activeLesson.level}
                </span>

                <span>{activeLesson.duration}</span>

                <span>
                  Lesson {lessonIndex + 1} of{" "}
                  {selectedPath.lessons.length}
                </span>
              </div>
            </div>

            <div className="fs-lesson-list">
              {selectedPath.lessons.map((lesson, index) => (
                <button
                  key={lesson.title}
                  className={`fs-lesson-tab ${
                    index === lessonIndex ? "active" : ""
                  }`}
                  onClick={() => changeLesson(index)}
                >
                  {completed.includes(
                    `${selectedPath.id}-${index}`
                  ) ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    <Circle size={16} />
                  )}

                  <span>
                    {index + 1}. {lesson.title}
                  </span>
                </button>
              ))}
            </div>

            <section className="fs-lesson-content">
              <h3>
                <Lightbulb size={18} />
                What you'll learn
              </h3>

              <p>{activeLesson.explanation}</p>

              <ul>
                {activeLesson.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <h3>Code Example</h3>

              <pre className="fs-code-block">
                <code>{activeLesson.code}</code>
              </pre>
            </section>

            <section className="fs-quiz">
              <span className="panel-eyebrow">
                KNOWLEDGE CHECK
              </span>

              <h3>{activeLesson.question}</h3>

              <div className="fs-quiz-options">
                {activeLesson.options.map((option, index) => (
                  <button
                    key={option}
                    className={`fs-quiz-option ${
                      selectedAnswer === index ? "selected" : ""
                    } ${
                      quizChecked &&
                      index === activeLesson.answer
                        ? "correct"
                        : ""
                    } ${
                      quizChecked &&
                      selectedAnswer === index &&
                      index !== activeLesson.answer
                        ? "wrong"
                        : ""
                    }`}
                    onClick={() => {
                      setSelectedAnswer(index);
                      setQuizChecked(false);
                    }}
                  >
                    <span>
                      {String.fromCharCode(65 + index)}
                    </span>
                    {option}
                  </button>
                ))}
              </div>

              <button
                className="fs-check-button"
                disabled={selectedAnswer === null}
                onClick={() => setQuizChecked(true)}
              >
                Check Answer
              </button>

              {quizChecked && (
                <p
                  className={`fs-quiz-feedback ${
                    selectedAnswer === activeLesson.answer
                      ? "success"
                      : "error"
                  }`}
                >
                  {selectedAnswer === activeLesson.answer
                    ? "Correct! Great work. 🎉"
                    : "Not quite. Try again and review the lesson."}
                </p>
              )}
            </section>

            <div className="fs-lesson-actions">
              <button
                className="fs-complete-button"
                onClick={markComplete}
                disabled={isCompleted}
              >
                <CheckCircle2 size={17} />
                {isCompleted
                  ? "Lesson Completed"
                  : "Mark as Complete"}
              </button>

              <div className="fs-next-buttons">
                <button
                  disabled={lessonIndex === 0}
                  onClick={() => changeLesson(lessonIndex - 1)}
                >
                  <ArrowLeft size={16} />
                  Previous
                </button>

                <button
                  disabled={
                    lessonIndex === selectedPath.lessons.length - 1
                  }
                  onClick={() => changeLesson(lessonIndex + 1)}
                >
                  Next
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
