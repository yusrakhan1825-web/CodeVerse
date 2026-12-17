
import { useState } from "react";
import {
  BookOpen,
  Code2,
  Palette,
  Braces,
  Terminal,
  ArrowUpRight,
  X,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import "./DeveloperKnowledgeHub.css";

const resources = [
  {
    id: "html",
    title: "HTML Essentials",
    description: "HTML tags and structure in simple form.",
    icon: Code2,
    color: "html",
    subtitle: "Build the structure of every website.",
    topics: ["HTML Document", "Headings & Paragraphs", "Links & Images", "Lists & Tables", "Forms"],
    example: `<h1>Welcome to CODEVERSE</h1>
<p>Learn HTML step by step.</p>
<a href="#">Explore</a>`
  },
  {
    id: "css",
    title: "CSS Cheat Sheet",
    description: "Flexbox, Grid, selectors and properties.",
    icon: Palette,
    color: "css",
    subtitle: "Style your websites with CSS.",
    topics: ["Selectors", "Colors & Typography", "Box Model", "Flexbox", "CSS Grid", "Responsive Design"],
    example: `.container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}`
  },
  {
    id: "javascript",
    title: "JavaScript Handbook",
    description: "Variables, functions, arrays and DOM.",
    icon: Braces,
    color: "javascript",
    subtitle: "Understand the logic behind websites.",
    topics: ["Variables", "Data Types", "Functions", "Arrays", "Objects", "DOM Manipulation"],
    example: `const greet = (name) => {
  return "Hello " + name;
};

console.log(greet("Developer"));`
  },
  {
    id: "snippets",
    title: "Code Snippets",
    description: "Useful examples for common tasks.",
    icon: Terminal,
    color: "snippets",
    subtitle: "Ready-to-study code examples.",
    topics: ["Button Hover", "Center a Div", "Array Methods", "Event Listener", "Fetch Data"],
    example: `const button = document.querySelector("button");

button.addEventListener("click", () => {
  alert("Hello CODEVERSE!");
});`
  }
];

const htmlLessons = [
  {
    title: "Introduction to HTML",
    level: "Beginner",
    note: "HTML stands for HyperText Markup Language. It is used to create the structure and content of web pages.",
    points: [
      "HTML is a markup language, not a programming language.",
      "It uses tags to organize content.",
      "Browsers read HTML and display the webpage."
    ],
    example: `<h1>Hello World!</h1>
<p>My first HTML page.</p>`,
    output: "Hello World! — displayed as a main heading, followed by a paragraph.",
    tip: "HTML creates the structure. CSS handles the design, and JavaScript adds functionality."
  },
  {
    title: "HTML Document Structure",
    level: "Beginner",
    note: "Every HTML page follows a basic document structure. This tells the browser how to read the page.",
    points: [
      "<!DOCTYPE html> declares an HTML5 document.",
      "<html> contains the complete page.",
      "<head> stores page information.",
      "<body> contains visible webpage content."
    ],
    example: `<!DOCTYPE html>
<html>
<head>
  <title>My Website</title>
</head>
<body>
  <h1>Welcome!</h1>
</body>
</html>`,
    output: "A webpage with the browser tab title 'My Website' and a visible Welcome heading.",
    tip: "Always include the DOCTYPE declaration at the beginning."
  },
  {
    title: "Tags, Elements & Attributes",
    level: "Beginner",
    note: "Tags define HTML elements. Attributes provide additional information about an element.",
    points: [
      "Opening tag: <p>",
      "Closing tag: </p>",
      "Element: opening tag + content + closing tag.",
      "Attributes are written inside the opening tag."
    ],
    example: `<a href="https://example.com">
  Visit Website
</a>`,
    output: "A clickable link displaying the text Visit Website.",
    tip: "Some elements, such as <img> and <br>, do not need closing tags."
  },
  {
    title: "Headings",
    level: "Beginner",
    note: "HTML provides six heading levels, from h1 to h6. They help organize page content.",
    points: [
      "<h1> is the main heading.",
      "<h2> is a second-level heading.",
      "<h3> to <h6> represent smaller heading levels.",
      "Use headings in a logical order."
    ],
    example: `<h1>My Website</h1>
<h2>About Me</h2>
<h3>My Skills</h3>
<h4>HTML</h4>`,
    output: "Four headings displayed with different levels of importance and sizes.",
    tip: "Use headings for document structure, not just to make text bigger."
  },
  {
    title: "Paragraphs & Text Formatting",
    level: "Beginner",
    note: "Paragraphs display blocks of text. Formatting elements add meaning or emphasis.",
    points: [
      "<p> creates a paragraph.",
      "<strong> marks important text.",
      "<em> adds emphasis.",
      "<mark> highlights text.",
      "<br> creates a line break."
    ],
    example: `<p>Welcome to <strong>CODEVERSE</strong>.</p>
<p>Learn <em>HTML</em> step by step.</p>
<p>This is <mark>important</mark>.</p>`,
    output: "Three paragraphs with bold, emphasized and highlighted text.",
    tip: "Prefer <strong> and <em> when the meaning of the text matters."
  },
  {
    title: "Links & Navigation",
    level: "Beginner",
    note: "The anchor element creates hyperlinks that connect pages, websites and sections.",
    points: [
      "<a> creates a link.",
      "href specifies the destination.",
      "target='_blank' opens a link in a new tab.",
      "Use meaningful link text."
    ],
    example: `<a href="https://www.google.com">
  Visit Google
</a>

<a href="about.html">
  About Us
</a>`,
    output: "Two links: one to Google and another to a local about.html page.",
    tip: "The href attribute is essential for a working link."
  },
  {
    title: "Images",
    level: "Beginner",
    note: "The img element displays images on a webpage. It uses src for the image path and alt for alternative text.",
    points: [
      "src specifies the image location.",
      "alt describes the image.",
      "width and height can control dimensions.",
      "The img element is a void element."
    ],
    example: `<img
  src="images/photo.jpg"
  alt="A beautiful landscape"
  width="300"
>`,
    output: "An image displayed at 300 pixels wide, with alternative text.",
    tip: "Always provide useful alt text for meaningful images."
  },
  {
    title: "Lists",
    level: "Beginner",
    note: "HTML supports ordered, unordered and description lists.",
    points: [
      "<ul> creates an unordered list.",
      "<ol> creates an ordered list.",
      "<li> defines a list item.",
      "<dl> creates a description list."
    ],
    example: `<h3>My Skills</h3>
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>

<ol>
  <li>Learn HTML</li>
  <li>Learn CSS</li>
</ol>`,
    output: "A bullet list of skills and a numbered learning sequence.",
    tip: "Use ordered lists when the sequence of items matters."
  },
  {
    title: "Tables",
    level: "Beginner",
    note: "Tables organize information into rows and columns.",
    points: [
      "<table> creates a table.",
      "<tr> creates a row.",
      "<th> creates a header cell.",
      "<td> creates a data cell.",
      "<thead> and <tbody> organize table sections."
    ],
    example: `<table>
  <tr>
    <th>Name</th>
    <th>Age</th>
  </tr>
  <tr>
    <td>Alex</td>
    <td>20</td>
  </tr>
</table>`,
    output: "A table with Name and Age columns and one data row.",
    tip: "Use tables for tabular data, not for arranging your entire webpage."
  },
  {
    title: "Forms",
    level: "Beginner",
    note: "Forms collect information from users. They can contain text fields, buttons, checkboxes and more.",
    points: [
      "<form> creates a form.",
      "<label> describes an input.",
      "<input> accepts user data.",
      "<textarea> accepts longer text.",
      "<button> creates a clickable button."
    ],
    example: `<form>
  <label for="name">Your Name:</label>
  <input
    type="text"
    id="name"
    name="name"
  >

  <button type="submit">
    Submit
  </button>
</form>`,
    output: "A name field and a Submit button.",
    tip: "Connect labels to inputs using matching for and id attributes."
  },
  {
    title: "Input Types",
    level: "Beginner",
    note: "The type attribute changes the kind of data an input accepts.",
    points: [
      "text: normal text.",
      "email: email address.",
      "password: password input.",
      "number: numerical input.",
      "date: date selection.",
      "checkbox: multiple selections."
    ],
    example: `<input type="text" placeholder="Your name">
<input type="email" placeholder="Your email">
<input type="password" placeholder="Password">
<input type="number">
<input type="date">
<input type="checkbox"> I agree`,
    output: "Different input fields for text, email, password, number, date and checkbox.",
    tip: "Choose an input type that matches the information you want to collect."
  },
  {
    title: "Semantic HTML",
    level: "Intermediate",
    note: "Semantic elements describe the meaning and purpose of webpage sections.",
    points: [
      "<header> represents introductory content.",
      "<nav> contains navigation links.",
      "<main> contains the main page content.",
      "<section> groups related content.",
      "<article> represents independent content.",
      "<footer> contains footer information."
    ],
    example: `<header>
  <h1>My Website</h1>
</header>

<nav>
  <a href="#">Home</a>
</nav>

<main>
  <section>
    <h2>About</h2>
    <p>About my website.</p>
  </section>
</main>

<footer>Copyright 2026</footer>`,
    output: "A webpage organized into header, navigation, main content and footer.",
    tip: "Semantic HTML improves accessibility and makes code easier to understand."
  },
  {
    title: "Audio & Video",
    level: "Intermediate",
    note: "HTML provides audio and video elements for adding media directly to a webpage.",
    points: [
      "<audio> embeds audio.",
      "<video> embeds video.",
      "controls displays playback controls.",
      "<source> specifies media files."
    ],
    example: `<audio controls>
  <source src="music.mp3" type="audio/mpeg">
</audio>

<video controls width="400">
  <source src="video.mp4" type="video/mp4">
</video>`,
    output: "An audio player and a video player with playback controls.",
    tip: "Provide fallback text when media cannot be played."
  },
  {
    title: "HTML Comments",
    level: "Beginner",
    note: "Comments are notes inside your code that browsers do not display as webpage content.",
    points: [
      "Comments begin with <!--.",
      "Comments end with -->.",
      "They help explain sections of code.",
      "They can temporarily disable markup."
    ],
    example: `<!-- Main page heading -->
<h1>Welcome</h1>

<!-- About section -->
<p>About my website.</p>`,
    output: "The browser displays the heading and paragraph, but not the comments.",
    tip: "Do not put passwords or private information inside comments."
  },
  {
    title: "Block & Inline Elements",
    level: "Intermediate",
    note: "HTML elements have different default display behaviors.",
    points: [
      "Block elements generally start on a new line.",
      "Inline elements flow within text.",
      "<div> is a generic block container.",
      "<span> is a generic inline container."
    ],
    example: `<div>
  <h2>About Me</h2>
  <p>This is a paragraph.</p>
</div>

<p>
  Learn <span>HTML</span> today.
</p>`,
    output: "A block container holding a heading and paragraph, plus an inline span in a paragraph.",
    tip: "CSS can change an element's display behavior."
  },
  {
    title: "HTML Entities",
    level: "Intermediate",
    note: "Entities let you display reserved characters and special symbols in HTML.",
    points: [
      "&lt; displays <.",
      "&gt; displays >.",
      "&amp; displays &.",
      "&copy; displays the copyright symbol.",
      "&nbsp; creates a non-breaking space."
    ],
    example: `<p>5 &lt; 10</p>
<p>10 &gt; 5</p>
<p>HTML &amp; CSS</p>
<p>&copy; 2026 CODEVERSE</p>`,
    output: "The browser displays special characters instead of interpreting them as markup.",
    tip: "Use entities when you need to display reserved HTML characters as text."
  },
  {
    title: "HTML Metadata",
    level: "Intermediate",
    note: "Metadata provides information about a webpage. It is usually placed inside the head element.",
    points: [
      "<title> sets the browser tab title.",
      "charset defines character encoding.",
      "viewport helps pages display on mobile screens.",
      "description summarizes the page."
    ],
    example: `<head>
  <meta charset="UTF-8">

  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  >

  <meta
    name="description"
    content="Learn HTML with CODEVERSE"
  >

  <title>CODEVERSE</title>
</head>`,
    output: "A page with a title, character encoding, viewport settings and description metadata.",
    tip: "Include the viewport meta tag when building responsive websites."
  },
  {
    title: "Accessibility Basics",
    level: "Intermediate",
    note: "Accessible HTML helps more people use and understand websites.",
    points: [
      "Use meaningful headings.",
      "Add descriptive alt text to images.",
      "Connect labels to form fields.",
      "Use buttons for actions and links for navigation.",
      "Keep keyboard navigation in mind."
    ],
    example: `<label for="email">Email Address</label>
<input
  type="email"
  id="email"
  name="email"
>

<img
  src="logo.png"
  alt="CODEVERSE logo"
>`,
    output: "A labeled email input and an image with descriptive alternative text.",
    tip: "Accessibility should be considered while building a page, not added at the end."
  },
  {
    title: "HTML Best Practices",
    level: "Intermediate",
    note: "Good HTML habits make websites easier to maintain, understand and access.",
    points: [
      "Use semantic elements where appropriate.",
      "Indent nested elements consistently.",
      "Use lowercase tag names.",
      "Quote attribute values.",
      "Keep IDs unique on a page.",
      "Validate your HTML."
    ],
    example: `<main>
  <section>
    <h1>My Portfolio</h1>
    <p>Welcome to my website.</p>
    <a href="about.html">Learn more</a>
  </section>
</main>`,
    output: "A clean, readable and semantically organized HTML section.",
    tip: "Readable code is easier to debug and improve."
  },
  {
    title: "Mini Project: Personal Profile",
    level: "Practice",
    note: "Combine the HTML concepts you learned to create a simple personal profile page.",
    points: [
      "Create the basic HTML document.",
      "Add a main heading and paragraph.",
      "Add a profile image.",
      "Create a list of skills.",
      "Add a contact link."
    ],
    example: `<!DOCTYPE html>
<html>
<head>
  <title>My Profile</title>
</head>
<body>
  <header>
    <h1>My Profile</h1>
  </header>

  <main>
    <img src="profile.jpg" alt="My profile photo">

    <h2>About Me</h2>
    <p>I am learning web development.</p>

    <h2>My Skills</h2>
    <ul>
      <li>HTML</li>
      <li>CSS</li>
    </ul>

    <a href="mailto:hello@example.com">
      Contact Me
    </a>
  </main>
</body>
</html>`,
    output: "A simple profile page with a heading, image, about section, skills list and contact link.",
    tip: "Try creating this project yourself before copying the example."
  }
];
 

const cssLessons = [
  {
    title: "Introduction to CSS",
    level: "Beginner",
    note: "CSS stands for Cascading Style Sheets. It controls the appearance and layout of HTML elements.",
    points: [
      "CSS adds colors, fonts, spacing and layouts.",
      "CSS works together with HTML.",
      "One stylesheet can style multiple pages.",
      "CSS rules contain selectors and declarations."
    ],
    example: `h1 {
  color: purple;
  font-size: 36px;
  text-align: center;
}`,
    output: "The heading appears purple, centered and 36 pixels in size.",
    tip: "HTML creates the structure; CSS makes it visually attractive."
  },
  {
    title: "Ways to Add CSS",
    level: "Beginner",
    note: "There are three ways to apply CSS to an HTML document.",
    points: [
      "Inline CSS: written inside an HTML style attribute.",
      "Internal CSS: written inside a style element.",
      "External CSS: written in a separate .css file.",
      "External CSS is generally preferred for larger projects."
    ],
    example: `<!-- Inline CSS -->
<h1 style="color: red;">Hello</h1>

<!-- Internal CSS -->
<style>
  p {
    color: blue;
  }
</style>

<!-- External CSS -->
<link rel="stylesheet" href="style.css">`,
    output: "The examples show three different ways of applying CSS.",
    tip: "Use external CSS to keep HTML and styling organized."
  },
  {
    title: "CSS Syntax",
    level: "Beginner",
    note: "A CSS rule consists of a selector and a declaration block.",
    points: [
      "Selector targets an HTML element.",
      "Property defines what you want to change.",
      "Value defines the setting.",
      "Declarations end with semicolons."
    ],
    example: `p {
  color: blue;
  font-size: 18px;
}`,
    output: "All paragraph elements receive blue text with an 18px font size.",
    tip: "Remember the syntax: selector { property: value; }"
  },
  {
    title: "CSS Selectors",
    level: "Beginner",
    note: "Selectors target HTML elements so you can apply styles to them.",
    points: [
      "Element selector: targets tags like p or h1.",
      "Class selector: starts with a dot (.).",
      "ID selector: starts with a hash (#).",
      "Universal selector (*) targets all elements.",
      "Group selectors apply the same rules to multiple targets."
    ],
    example: `/* Element selector */
p {
  color: gray;
}

/* Class selector */
.card {
  background: white;
}

/* ID selector */
#heading {
  color: purple;
}

/* Universal selector */
* {
  box-sizing: border-box;
}`,
    output: "Different selectors apply styles to different elements.",
    tip: "Classes are reusable; IDs should be unique within a page."
  },
  {
    title: "Colors & Backgrounds",
    level: "Beginner",
    note: "CSS provides several ways to define colors and backgrounds.",
    points: [
      "Color names: red, blue, black.",
      "Hex values: #ff0000.",
      "RGB values: rgb(255, 0, 0).",
      "RGBA supports transparency.",
      "background-color sets an element's background."
    ],
    example: `.card {
  color: #ffffff;
  background-color: #6c3cff;
}

.overlay {
  background: rgba(0, 0, 0, 0.5);
}`,
    output: "A purple card with white text and a semi-transparent dark overlay.",
    tip: "Use consistent color combinations to create a clear visual theme."
  },
  {
    title: "Typography & Fonts",
    level: "Beginner",
    note: "Typography controls how text looks and how easy it is to read.",
    points: [
      "font-family selects a font.",
      "font-size changes text size.",
      "font-weight controls thickness.",
      "text-align controls alignment.",
      "line-height controls spacing between lines.",
      "text-decoration adds or removes decorations."
    ],
    example: `h1 {
  font-family: Arial, sans-serif;
  font-size: 32px;
  font-weight: 700;
  text-align: center;
}

p {
  line-height: 1.7;
  text-decoration: none;
}`,
    output: "A bold centered heading and a paragraph with comfortable line spacing.",
    tip: "Choose readable fonts and maintain a clear heading hierarchy."
  },
  {
    title: "CSS Box Model",
    level: "Beginner",
    note: "Every HTML element is represented as a rectangular box in the CSS box model.",
    points: [
      "Content: the actual text or image.",
      "Padding: space inside the border.",
      "Border: surrounds padding and content.",
      "Margin: space outside the border.",
      "box-sizing changes how dimensions are calculated."
    ],
    example: `.box {
  width: 200px;
  padding: 20px;
  border: 3px solid purple;
  margin: 15px;
  box-sizing: border-box;
}`,
    output: "A 200px-wide box including its padding and border because of border-box.",
    tip: "Using box-sizing: border-box makes element sizing easier to manage."
  },
  {
    title: "Width, Height & Units",
    level: "Beginner",
    note: "CSS units define the size of elements, text, spacing and other properties.",
    points: [
      "px: fixed pixel unit.",
      "%: relative to a containing dimension.",
      "rem: relative to the root font size.",
      "em: relative to the relevant parent font size.",
      "vw and vh: relative to viewport dimensions.",
      "min-width and max-width set size limits."
    ],
    example: `.container {
  width: 80%;
  max-width: 1100px;
  min-height: 300px;
  padding: 2rem;
}

h1 {
  font-size: 2rem;
}`,
    output: "A responsive-width container with a maximum width and minimum height.",
    tip: "Use relative units when you want layouts to adapt to different screens."
  },
  {
    title: "Display Property",
    level: "Beginner",
    note: "The display property controls how an element participates in the page layout.",
    points: [
      "block: starts on a new line.",
      "inline: flows within text.",
      "inline-block: combines inline flow with box dimensions.",
      "none: removes the element from layout.",
      "flex and grid create layout systems."
    ],
    example: `.block {
  display: block;
}

.inline {
  display: inline;
}

.inline-box {
  display: inline-block;
}

.hidden {
  display: none;
}`,
    output: "The examples demonstrate different element display behaviors.",
    tip: "Use Flexbox or Grid when you need to build modern page layouts."
  },
  {
    title: "CSS Positioning",
    level: "Intermediate",
    note: "The position property controls how an element is placed in a document.",
    points: [
      "static: default positioning.",
      "relative: positioned relative to its normal position.",
      "absolute: positioned relative to a positioned ancestor.",
      "fixed: positioned relative to the viewport.",
      "sticky: switches between normal and fixed-like behavior while scrolling.",
      "top, right, bottom and left control offsets."
    ],
    example: `.parent {
  position: relative;
}

.child {
  position: absolute;
  top: 10px;
  right: 10px;
}

.navbar {
  position: sticky;
  top: 0;
}`,
    output: "The child is placed near the parent's top-right corner, and the navbar sticks while scrolling.",
    tip: "An absolutely positioned element uses its nearest positioned ancestor as its reference."
  },
  {
    title: "Flexbox",
    level: "Intermediate",
    note: "Flexbox is a one-dimensional layout system for arranging items in rows or columns.",
    points: [
      "display: flex activates Flexbox.",
      "flex-direction sets row or column.",
      "justify-content aligns items along the main axis.",
      "align-items aligns items along the cross axis.",
      "gap adds spacing between items.",
      "flex-wrap allows items to move onto new lines."
    ],
    example: `.container {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}`,
    output: "Items are arranged in a centered row with spacing and wrapping when necessary.",
    tip: "Flexbox is especially useful for navigation bars and aligned card layouts."
  },
  {
    title: "CSS Grid",
    level: "Intermediate",
    note: "CSS Grid is a two-dimensional layout system that manages rows and columns.",
    points: [
      "display: grid activates Grid.",
      "grid-template-columns defines columns.",
      "grid-template-rows defines rows.",
      "gap controls spacing.",
      "fr represents a fraction of available space.",
      "repeat() makes repeated tracks easier to define."
    ],
    example: `.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.grid-item {
  padding: 20px;
  background: #eee;
}`,
    output: "A three-column grid with equal-width columns and 20px gaps.",
    tip: "Use Grid for complex two-dimensional layouts."
  },
  {
    title: "Borders, Shadows & Radius",
    level: "Intermediate",
    note: "These properties help create visual separation, depth and rounded shapes.",
    points: [
      "border adds an outline.",
      "border-radius rounds corners.",
      "box-shadow adds shadow around a box.",
      "text-shadow adds shadow to text.",
      "outline draws an outline outside the border."
    ],
    example: `.card {
  border: 1px solid #ddd;
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

h1 {
  text-shadow: 2px 2px 5px gray;
}`,
    output: "A rounded card with a soft shadow and a heading with text shadow.",
    tip: "Use subtle shadows and borders to create visual hierarchy."
  },
  {
    title: "Pseudo-Classes & Pseudo-Elements",
    level: "Intermediate",
    note: "Pseudo-classes target an element's state, while pseudo-elements style specific parts of an element.",
    points: [
      ":hover applies styles when the pointer is over an element.",
      ":focus applies styles when an element receives focus.",
      ":first-child selects the first child.",
      "::before inserts generated content before an element's content.",
      "::after inserts generated content after an element's content."
    ],
    example: `button:hover {
  background: purple;
  color: white;
}

input:focus {
  outline: 2px solid blue;
}

.title::after {
  content: " ✨";
}`,
    output: "The button changes on hover, the input gets a focus outline and the title gets a symbol.",
    tip: "Use visible focus styles to support keyboard users."
  },
  {
    title: "Transitions & Transforms",
    level: "Intermediate",
    note: "Transitions animate changes smoothly, while transforms change an element's position, size or rotation.",
    points: [
      "transition controls the change over time.",
      "transform: scale() changes size.",
      "translate() moves an element.",
      "rotate() rotates an element.",
      "Use transition-duration to control timing."
    ],
    example: `.card {
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-8px) scale(1.02);
}`,
    output: "The card smoothly moves upward and grows slightly when hovered.",
    tip: "Keep interface animations subtle and purposeful."
  },
  {
    title: "CSS Animations",
    level: "Intermediate",
    note: "CSS animations use keyframes to define how an element changes over time.",
    points: [
      "@keyframes defines animation stages.",
      "animation-name selects the keyframes.",
      "animation-duration controls the length.",
      "animation-iteration-count controls repetitions.",
      "animation-timing-function controls speed."
    ],
    example: `@keyframes float {
  0% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-15px);
  }

  100% {
    transform: translateY(0);
  }
}

.icon {
  animation: float 2s ease-in-out infinite;
}`,
    output: "The icon gently floats up and down continuously.",
    tip: "Respect reduced-motion preferences when adding animations."
  },
  {
    title: "Responsive Web Design",
    level: "Intermediate",
    note: "Responsive design makes websites adapt to different screen sizes and devices.",
    points: [
      "Use flexible widths.",
      "Use relative units where appropriate.",
      "Use media queries for layout changes.",
      "Use responsive images.",
      "Test layouts on different screen sizes."
    ],
    example: `.container {
  width: 90%;
  margin: auto;
}

@media (max-width: 768px) {
  .container {
    width: 100%;
    padding: 15px;
  }

  .grid {
    grid-template-columns: 1fr;
  }
}`,
    output: "The container and grid adjust for smaller screens.",
    tip: "Start with a layout that works on small screens, then expand for larger screens."
  },
  {
    title: "CSS Variables",
    level: "Intermediate",
    note: "CSS custom properties store reusable values that can be used throughout a stylesheet.",
    points: [
      "Variables are declared using -- names.",
      ":root is commonly used for global variables.",
      "var() reads a variable's value.",
      "Variables make theme changes easier."
    ],
    example: `:root {
  --primary: #8b5cf6;
  --dark: #171329;
  --spacing: 20px;
}

.card {
  color: white;
  background: var(--dark);
  padding: var(--spacing);
  border: 2px solid var(--primary);
}`,
    output: "The card uses shared colors and spacing values stored in variables.",
    tip: "CSS variables are useful for consistent design systems."
  },
  {
    title: "Mini Project: Profile Card",
    level: "Practice",
    note: "Build a responsive profile card using the CSS concepts you have learned.",
    points: [
      "Create a card container.",
      "Use padding and border-radius.",
      "Style a heading and paragraph.",
      "Add a hover transition.",
      "Make the card responsive."
    ],
    example: `.profile-card {
  max-width: 320px;
  margin: 30px auto;
  padding: 25px;
  text-align: center;
  background: white;
  border-radius: 18px;
  box-shadow: 0 8px 25px rgba(0,0,0,0.12);
  transition: transform 0.3s ease;
}

.profile-card:hover {
  transform: translateY(-6px);
}`,
    output: "A centered profile card with rounded corners, a shadow and a hover effect.",
    tip: "Try adding an image, name, skill list and social links to complete your project."
  }
];
const jsLessons = [
  {
    title: "Introduction to JavaScript",
    level: "Beginner",
    note: "JavaScript is a programming language that adds logic and interactivity to websites.",
    points: [
      "HTML creates structure.",
      "CSS controls design.",
      "JavaScript adds functionality.",
      "JavaScript runs in browsers and other environments."
    ],
    example: `console.log("Welcome to CODEVERSE!");

alert("Hello Developer!");`,
    output: "The console displays Welcome to CODEVERSE! and the browser shows an alert.",
    tip: "JavaScript is commonly written in a separate .js file."
  },
  {
    title: "Variables: var, let & const",
    level: "Beginner",
    note: "Variables store data that your program can use. JavaScript provides var, let and const.",
    points: [
      "let is used when a value may change.",
      "const is used when a variable should not be reassigned.",
      "var is the older way to declare variables.",
      "Prefer let and const in modern JavaScript."
    ],
    example: `let score = 10;
score = 20;

const username = "Developer";

console.log(score);
console.log(username);`,
    output: "The console displays 20 and Developer.",
    tip: "Use const by default. Use let when reassignment is needed."
  },
  {
    title: "Data Types",
    level: "Beginner",
    note: "Data types describe the kind of value stored in a variable.",
    points: [
      "String: text, such as 'Hello'.",
      "Number: integers and decimal values.",
      "Boolean: true or false.",
      "Undefined: a variable without an assigned value.",
      "Null: an intentional empty value.",
      "Object: collections of related data."
    ],
    example: `let name = "Alex";
let age = 20;
let isLearning = true;
let result;
let emptyValue = null;

console.log(typeof name);
console.log(typeof age);
console.log(typeof isLearning);`,
    output: "The console displays string, number and boolean.",
    tip: "Use typeof value to check the type of most JavaScript values."
  },
  {
    title: "Operators",
    level: "Beginner",
    note: "Operators perform calculations, comparisons and logical operations.",
    points: [
      "+ adds values or joins strings.",
      "- subtracts values.",
      "* multiplies values.",
      "/ divides values.",
      "=== checks equality without type conversion.",
      "&&, || and ! are logical operators."
    ],
    example: `let a = 10;
let b = 5;

console.log(a + b);
console.log(a * b);
console.log(a === b);
console.log(a > b);`,
    output: "The console displays 15, 50, false and true.",
    tip: "Prefer === over == for strict equality comparisons."
  },
  {
    title: "Conditional Statements",
    level: "Beginner",
    note: "Conditions allow a program to make decisions based on whether an expression is true or false.",
    points: [
      "if runs code when a condition is true.",
      "else runs when the if condition is false.",
      "else if checks another condition.",
      "switch is useful for multiple matching cases."
    ],
    example: `let marks = 85;

if (marks >= 80) {
  console.log("Excellent");
} else if (marks >= 50) {
  console.log("Passed");
} else {
  console.log("Try again");
}`,
    output: "The console displays Excellent.",
    tip: "Keep conditions clear and test both true and false cases."
  },
  {
    title: "Loops",
    level: "Beginner",
    note: "Loops repeat a block of code while a condition is satisfied or for each item in a collection.",
    points: [
      "for repeats code a set number of times.",
      "while repeats while a condition is true.",
      "do...while runs at least once.",
      "for...of iterates over iterable values."
    ],
    example: `for (let i = 1; i <= 5; i++) {
  console.log("Number:", i);
}`,
    output: "The console displays Number: 1 through Number: 5.",
    tip: "Make sure loop conditions eventually stop to avoid infinite loops."
  },
  {
    title: "Functions",
    level: "Beginner",
    note: "Functions are reusable blocks of code that perform a particular task.",
    points: [
      "function declares a function.",
      "Parameters receive input values.",
      "Arguments are the values passed to a function.",
      "return sends a result back."
    ],
    example: `function greet(name) {
  return "Hello " + name;
}

const message = greet("Developer");

console.log(message);`,
    output: "The console displays Hello Developer.",
    tip: "Give functions meaningful names that describe what they do."
  },
  {
    title: "Arrow Functions",
    level: "Intermediate",
    note: "Arrow functions provide a shorter syntax for writing function expressions.",
    points: [
      "Arrow functions use the => symbol.",
      "They can have parameters.",
      "A single expression can use an implicit return.",
      "Arrow functions do not have their own this."
    ],
    example: `const add = (a, b) => {
  return a + b;
};

const double = number => number * 2;

console.log(add(5, 3));
console.log(double(4));`,
    output: "The console displays 8 and 8.",
    tip: "Use braces and return when a function needs multiple statements."
  },
  {
    title: "Arrays",
    level: "Beginner",
    note: "An array stores multiple values in a single variable. Array positions are called indexes.",
    points: [
      "Arrays use square brackets [].",
      "The first index is 0.",
      "length gives the number of items.",
      "push() adds an item at the end.",
      "pop() removes the last item."
    ],
    example: `const skills = ["HTML", "CSS", "JavaScript"];

console.log(skills[0]);

skills.push("React");

console.log(skills);
console.log(skills.length);`,
    output: "The first console output is HTML. The array then contains four skills.",
    tip: "Array indexes start at zero, not one."
  },
  {
    title: "Array Methods",
    level: "Intermediate",
    note: "Array methods help you search, transform, filter and process array data.",
    points: [
      "map() creates a new transformed array.",
      "filter() selects matching items.",
      "find() returns the first matching item.",
      "forEach() runs a function for each item.",
      "includes() checks whether a value exists."
    ],
    example: `const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(num => num * 2);

const even = numbers.filter(num => num % 2 === 0);

console.log(doubled);
console.log(even);`,
    output: "doubled is [2, 4, 6, 8, 10]. even is [2, 4].",
    tip: "map() and filter() return new arrays; they do not change the original array."
  },
  {
    title: "Objects",
    level: "Beginner",
    note: "Objects store related information as key-value pairs.",
    points: [
      "Objects use curly braces {}.",
      "Properties have keys and values.",
      "Access properties with dot notation.",
      "Bracket notation can access dynamic keys.",
      "Methods are functions stored in objects."
    ],
    example: `const student = {
  name: "Alex",
  age: 20,
  course: "JavaScript"
};

console.log(student.name);
console.log(student.course);`,
    output: "The console displays Alex and JavaScript.",
    tip: "Use objects when several values describe one entity."
  },
  {
    title: "DOM Manipulation",
    level: "Intermediate",
    note: "The Document Object Model represents an HTML page as objects that JavaScript can access and update.",
    points: [
      "getElementById() selects an element by ID.",
      "querySelector() selects the first matching CSS selector.",
      "textContent changes text.",
      "innerHTML reads or changes HTML content.",
      "classList can add or remove CSS classes."
    ],
    example: `const heading = document.querySelector("h1");

heading.textContent = "Welcome to CODEVERSE";

heading.classList.add("active");`,
    output: "The first h1 heading changes its text and receives the active class.",
    tip: "Make sure the HTML element exists before trying to select it."
  },
  {
    title: "Events & Event Listeners",
    level: "Intermediate",
    note: "Events let JavaScript respond to actions such as clicks, typing and form submissions.",
    points: [
      "click responds to a mouse click.",
      "input responds as a field value changes.",
      "submit responds to form submission.",
      "addEventListener() attaches an event handler.",
      "The event object contains information about an event."
    ],
    example: `const button = document.querySelector("button");

button.addEventListener("click", () => {
  console.log("Button clicked!");
});`,
    output: "Clicking the button displays Button clicked! in the console.",
    tip: "Use addEventListener() instead of placing JavaScript directly in HTML event attributes."
  },
  {
    title: "Template Literals",
    level: "Intermediate",
    note: "Template literals make it easier to create strings with variables and multiple lines.",
    points: [
      "Template literals use backticks.",
      "Insert variables using ${}.",
      "They support multiline strings.",
      "Expressions can be evaluated inside placeholders."
    ],
    example: `const name = "Alex";
const skill = "JavaScript";

const message = \`Hello \${name}!
You are learning \${skill}.\`;

console.log(message);`,
    output: "The console displays a two-line message containing Alex and JavaScript.",
    tip: "Template literals are useful when building dynamic text."
  },
  {
    title: "Mini Project: Interactive Counter",
    level: "Practice",
    note: "Use variables, DOM selection and click events to build a counter.",
    points: [
      "Create a counter variable.",
      "Select the display element.",
      "Select the increment button.",
      "Listen for click events.",
      "Update the displayed number."
    ],
    example: `let count = 0;

const display = document.querySelector("#count");
const button = document.querySelector("#increase");

button.addEventListener("click", () => {
  count++;
  display.textContent = count;
});`,
    output: "Each click on the increase button adds one to the displayed counter.",
    tip: "Create matching HTML elements with IDs count and increase to run this example."
  }
];

const snippetLessons = [
  {
    title: "Button Hover Effect",
    level: "Beginner",
    note: "CSS hover effects change an element's appearance when the pointer moves over it.",
    points: [
      ":hover detects pointer hover.",
      "transition makes the change smooth.",
      "transform can move or scale the button.",
      "Use a visible focus style for keyboard users."
    ],
    example: `.my-button {
  background: #8b5cf6;
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 10px;
  transition: 0.3s ease;
}

.my-button:hover {
  background: #6d28d9;
  transform: translateY(-3px);
}`,
    output: "The button changes to a darker purple and moves slightly upward on hover.",
    tip: "Add this class to a button element to see the effect."
  },
  {
    title: "Center a Div",
    level: "Beginner",
    note: "Flexbox provides a simple way to center an element horizontally and vertically.",
    points: [
      "display: flex activates Flexbox.",
      "justify-content centers along the main axis.",
      "align-items centers along the cross axis.",
      "min-height gives the container enough height."
    ],
    example: `.parent {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

.child {
  padding: 25px;
  background: #8b5cf6;
  color: white;
}`,
    output: "The child element appears in the center of the parent container.",
    tip: "The parent needs a height for vertical centering to be visible."
  },
  {
    title: "Useful Array Methods",
    level: "Intermediate",
    note: "These methods make it easier to work with lists of data in JavaScript.",
    points: [
      "map() transforms every item.",
      "filter() keeps items that match a condition.",
      "find() returns the first matching item.",
      "includes() checks for a value."
    ],
    example: `const names = ["Ali", "Sara", "Ahmed"];

const upperNames = names.map(name => name.toUpperCase());

const longNames = names.filter(name => name.length > 3);

console.log(upperNames);
console.log(longNames);`,
    output: "The first array contains uppercase names. The second contains names longer than three characters.",
    tip: "Try changing the array values and conditions to understand each method."
  },
  {
    title: "Event Listener",
    level: "Beginner",
    note: "An event listener runs a function when a particular event happens on an element.",
    points: [
      "Select the element first.",
      "Use addEventListener().",
      "Pass the event name as the first argument.",
      "Pass a callback function as the second argument."
    ],
    example: `const button = document.querySelector("#myButton");

button.addEventListener("click", () => {
  button.textContent = "You clicked me!";
});`,
    output: "Clicking the button changes its text to You clicked me!",
    tip: "Make sure your HTML contains an element with the matching myButton ID."
  },
  {
    title: "Fetch Data",
    level: "Intermediate",
    note: "The Fetch API requests data from a server and returns a Promise.",
    points: [
      "fetch() sends a request.",
      "response.json() reads JSON data.",
      "then() handles fulfilled promises.",
      "catch() handles errors.",
      "async/await is another way to work with promises."
    ],
    example: `async function getUsers() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const users = await response.json();

    console.log(users);
  } catch (error) {
    console.error(error.message);
  }
}

getUsers();`,
    output: "The console displays an array of user objects if the request succeeds.",
    tip: "Always handle errors and check response.ok when working with fetch."
  }
];

export default function DeveloperKnowledgeHub() {
const [selected, setSelected] = useState(null);
const [activeLesson, setActiveLesson] = useState(0);
const [copied, setCopied] = useState(false);

const [completedByCourse, setCompletedByCourse] = useState({
  html: [],
  css: [],
  javascript: [],
  snippets: []
});

const isHtml = selected?.id === "html";
const isCss = selected?.id === "css";
const isJavascript = selected?.id === "javascript";
const isSnippets = selected?.id === "snippets";

const isLearningCourse =
  isHtml || isCss || isJavascript || isSnippets;

const lessons = isHtml
  ? htmlLessons
  : isCss
  ? cssLessons
  : isJavascript
  ? jsLessons
  : snippetLessons;

const currentLesson = lessons[activeLesson];

const completedLessons = completedByCourse[selected?.id] || [];

  const closeModal = () => {
    setSelected(null);
    setActiveLesson(0);
    setCopied(false);
  };

  const openResource = (resource) => {
    setSelected(resource);
    setActiveLesson(0);
    setCopied(false);
  };

  const copyCode = async () => {
  const code = isLearningCourse
  ? currentLesson.example
  : selected?.example;
    if (!code) return;

    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

 const toggleComplete = () => {
  setCompletedByCourse((previous) => {
    const current = previous[selected.id] || [];

    const updated = current.includes(activeLesson)
      ? current.filter((item) => item !== activeLesson)
      : [...current, activeLesson];

    return {
      ...previous,
      [selected.id]: updated
    };
  });
};

  return (
    <section className="knowledge-section">
      <div className="knowledge-heading">
        <div>
          <div className="knowledge-eyebrow">
            <BookOpen size={15} />
            DEVELOPER KNOWLEDGE HUB
          </div>
          <h2>Explore <span>& Learn</span></h2>
          <p>Quick references and coding resources to boost your skills.</p>
        </div>

        <div className="knowledge-label">
          <span className="knowledge-live-dot"></span>
          YOUR LEARNING SPACE
        </div>
      </div>

      <div className="knowledge-grid">
        {resources.map((resource) => {
          const Icon = resource.icon;

          return (
            <article
              className={`knowledge-card ${resource.color}`}
              key={resource.id}
              onClick={() => openResource(resource)}
            >
              <div className="knowledge-card-icon">
                <Icon size={34} />
              </div>

              <div className="knowledge-card-content">
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
              </div>

              <button
                className="knowledge-explore"
                onClick={(e) => {
                  e.stopPropagation();
                  openResource(resource);
                }}
              >
                Explore <ArrowUpRight size={17} />
              </button>

              <div className="knowledge-card-decoration">
                <Icon size={100} />
              </div>
            </article>
          );
        })}
      </div>

      {selected && (
        <div
          className="knowledge-modal-overlay"
          onClick={closeModal}
        >
          <div
            className={`knowledge-modal ${selected.color}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="knowledge-modal-header">
              <div>
                <span className="knowledge-modal-label">
                  CODEVERSE RESOURCE
                </span>
                <h2>{selected.title}</h2>
                <p>{selected.subtitle}</p>
              </div>

              <button
                className="knowledge-close"
                onClick={closeModal}
                aria-label="Close resource"
              >
                <X size={21} />
              </button>
            </div>

           {isLearningCourse ? (
              <div className="html-notes-layout">
                <aside className="html-notes-sidebar">
               <h3>
  {isHtml
    ? "HTML COURSE"
    : isCss
    ? "CSS COURSE"
    : isJavascript
    ? "JAVASCRIPT COURSE"
    : "CODE SNIPPETS"}
</h3>

                  <div className="html-notes-progress">
                    <div>
                      <span>Course progress</span>
                     <strong>
  {Math.round(
    (completedLessons.length / lessons.length) * 100
  )}%
</strong>
                    </div>
                    <div className="html-progress-track">
                      <div
                       style={{
  width: `${(completedLessons.length / lessons.length) * 100}%`
}}
                      />
                    </div>
                  </div>

                  {lessons.map((lesson, index) => (
                    <button
                      key={lesson.title}
                      className={`html-lesson-link ${
                        activeLesson === index ? "active" : ""
                      }`}
                      onClick={() => {
                        setActiveLesson(index);
                        setCopied(false);
                      }}
                    >
                      <span className="html-lesson-number">
                        {completedLessons.includes(index) ? "✓" : String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{lesson.title}</span>
                    </button>
                  ))}
                </aside>

                <div className="html-notes-content">
                  <div className="html-notes-topline">
                   <span>LESSON {activeLesson + 1} OF {lessons.length}</span>
                    <span className="html-level">{currentLesson.level}</span>
                  </div>

                  <h2>{currentLesson.title}</h2>
                  <p className="html-lesson-note">{currentLesson.note}</p>

                  <div className="html-concepts">
                    <h3>Key Concepts</h3>
                    <ul>
                      {currentLesson.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="html-code-example">
                    <div className="html-code-heading">
                      <span><Terminal size={16} /> CODE EXAMPLE</span>
                      <button onClick={copyCode}>
                        {copied ? <Check size={15} /> : <Copy size={15} />}
                        {copied ? "Copied" : "Copy"}
                      </button>
                    </div>
                    <pre><code>{currentLesson.example}</code></pre>
                  </div>

                  <div className="html-output">
                    <strong>What happens?</strong>
                    <p>{currentLesson.output}</p>
                  </div>

                  <div className="html-tip">
                    <strong>💡 Developer Tip</strong>
                    <p>{currentLesson.tip}</p>
                  </div>

                  <div className="html-lesson-actions">
                  <button
  className="html-complete-btn"
  onClick={toggleComplete}
>
  {completedLessons.includes(activeLesson)
    ? "✓ Completed"
    : "Mark as Complete"}
</button>

                    <div>
                      <button
                        disabled={activeLesson === 0}
                        onClick={() => {
                          setActiveLesson((value) => value - 1);
                          setCopied(false);
                        }}
                      >
                        <ChevronLeft size={17} /> Previous
                      </button>

                      <button
                        disabled={activeLesson === lessons.length - 1}
                        onClick={() => {
                          setActiveLesson((value) => value + 1);
                          setCopied(false);
                        }}
                      >
                        Next <ChevronRight size={17} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="knowledge-modal-body">
                <div className="knowledge-topics">
                  <h3>What you'll explore</h3>

                  {selected.topics.map((topic, index) => (
                    <div className="knowledge-topic" key={topic}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {topic}
                      <Check size={16} />
                    </div>
                  ))}
                </div>

                <div className="knowledge-example">
                  <div className="knowledge-example-header">
                    <div>
                      <Terminal size={16} />
                      CODE EXAMPLE
                    </div>

                    <button onClick={copyCode}>
                      {copied ? <Check size={15} /> : <Copy size={15} />}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>

                  <pre>
                    <code>{selected.example}</code>
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
