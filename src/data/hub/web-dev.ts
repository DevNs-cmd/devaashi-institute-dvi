import type { HubTopic } from "../learning-hub";

export const WEB_DEV_TOPICS: HubTopic[] = [
  {
    id: "html-basics",
    subjectId: "web-dev",
    chapter: "HTML & HTML5",
    title: "HTML Introduction, Elements, Headings & Links",
    intro: "HTML (HyperText Markup Language) is the standard markup language used to structure every web page.",
    access: "public",
    objectives: [
      "Understand <!DOCTYPE html>, <html>, <head>, and <body>",
      "Create headings (<h1>–<h6>), paragraphs (<p>), lists (<ul>, <ol>), and hyperlinks (<a>)",
      "Embed accessible images with <img> and alt text",
    ],
    explanation: [
      "Every web page starts with an HTML document. HTML uses paired tags (like <h1> and </h1>) or void tags (like <img> and <br>) to tell the browser what each piece of content represents.",
      "The <head> section holds metadata such as <title>, <meta charset='UTF-8'>, and viewport settings for mobile responsiveness. The <body> section holds everything visible on screen.",
    ],
    terminology: [
      { term: "Element", definition: "An opening tag, its inner content, and a closing tag (e.g., <p>Hello</p>)." },
      { term: "Attribute", definition: "Key-value pairs inside an opening tag such as href, src, alt, or id." },
      { term: "Viewport Meta", definition: "<meta name='viewport' content='width=device-width, initial-scale=1.0'> for mobile scaling." },
    ],
    steps: [
      "Start every HTML5 file with <!DOCTYPE html>.",
      "Include <meta charset='UTF-8'> and <title> inside <head>.",
      "Use semantic headings in order (<h1> once per page, followed by <h2>, <h3>).",
    ],
    codeExample: {
      language: "html",
      code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Dev Aashi HTML5</title>
</head>
<body>
  <h1>Learn. Innovate. Lead.</h1>
  <p>Welcome to your first HTML5 web page at Dev Aashi Institute.</p>
  <ul>
    <li>HTML5 &amp; CSS3</li>
    <li>JavaScript &amp; React</li>
    <li>Python &amp; Data Analytics</li>
  </ul>
</body>
</html>`,
      outputPreview: "Displays a main heading, paragraph, and bulleted list of courses.",
    },
    exercises: [
      "Convert the <ul> unordered list into an <ol> ordered list.",
      "Add an <a> link with target='_blank' and rel='noopener noreferrer'.",
    ],
    quiz: [
      {
        question: "Which tag defines the largest heading in HTML?",
        options: ["<head>", "<h6>", "<h1>", "<heading>"],
        correctIndex: 2,
        explanation: "<h1> represents the highest-level heading, down to <h6>.",
      },
      {
        question: "Which attribute provides fallback text when an image fails to load?",
        options: ["title", "alt", "src", "caption"],
        correctIndex: 1,
        explanation: "The alt attribute provides descriptive text for screen readers and broken images.",
      },
    ],
    miniAssignment: "Build a 1-page Personal Bio HTML5 page with headings, paragraphs, an ordered list of goals, and a link.",
    relatedTopicIds: ["html5-semantic-forms", "css-basics-box-model"],
  },
  {
    id: "html5-semantic-forms",
    subjectId: "web-dev",
    chapter: "HTML & HTML5",
    title: "HTML5 Semantic Landmarks, Tables & Forms",
    intro: "Structure accessible pages with semantic tags, organize data in tables, and validate user input with HTML5 forms.",
    access: "public",
    objectives: [
      "Use <header>, <nav>, <main>, <section>, <article>, and <footer>",
      "Build structured tables with <thead>, <tbody>, <tr>, <th>, and <td>",
      "Create validated forms with <label>, <input>, <select>, and <textarea>",
    ],
    explanation: [
      "Semantic HTML tags describe the meaning of content to browsers and assistive screen readers. Use <nav> for navigation, <main> for primary content, <section> for thematic groups, and <footer> for page footers.",
      "HTML5 form inputs support native types such as email, tel, date, number, and password along with validation attributes like required, min, max, and pattern.",
    ],
    terminology: [
      { term: "Semantic Element", definition: "A tag whose name clearly communicates its role in the page." },
      { term: "Native Validation", definition: "Built-in browser checks triggered by required, type='email', or minlength." },
    ],
    steps: [
      "Pair every <input> with a <label for='id'> for click-focus and accessibility.",
      "Wrap table headers in <thead><tr><th>...</th></tr></thead>.",
      "Use <button type='submit'> inside <form>.",
    ],
    codeExample: {
      language: "html",
      code: `<form>
  <label for="name">Student Name:</label><br />
  <input id="name" type="text" placeholder="Enter full name" required /><br /><br />
  <label for="email">Email:</label><br />
  <input id="email" type="email" placeholder="you@example.com" required /><br /><br />
  <label for="course">Select Course:</label><br />
  <select id="course">
    <option>HTML/CSS</option>
    <option>Python</option>
    <option>Data Analytics</option>
  </select><br /><br />
  <button type="submit">Submit Enquiry</button>
</form>`,
      outputPreview: "Renders a validated student enquiry form with text, email, dropdown, and submit button.",
    },
    exercises: [
      "Add a <textarea> for student remarks.",
      "Create a 3-column HTML table listing Course, Duration, and Fee.",
    ],
    quiz: [
      {
        question: "Which HTML5 element is intended for major navigation links?",
        options: ["<header>", "<nav>", "<menu>", "<aside>"],
        correctIndex: 1,
        explanation: "<nav> represents a section of primary navigation links.",
      },
    ],
    miniAssignment: "Create an Admission Registration HTML page with a semantic layout, a fee table, and a validated form.",
    relatedTopicIds: ["html-basics", "css-basics-box-model"],
  },
  {
    id: "css-basics-box-model",
    subjectId: "web-dev",
    chapter: "CSS & CSS3",
    title: "CSS3 Selectors, Colors, Typography & The Box Model",
    intro: "Style web pages with CSS3 selectors, custom properties, typography, borders, padding, and margins.",
    access: "public",
    objectives: [
      "Use element, class (.card), ID (#hero), and pseudo-class (:hover) selectors",
      "Master Content, Padding, Border, and Margin in the CSS Box Model",
      "Apply box-sizing: border-box and CSS custom properties (--brand)",
    ],
    explanation: [
      "CSS (Cascading Style Sheets) controls layout, color, typography, and motion. Every HTML element renders as a box made of Content, Padding (inner space), Border, and Margin (outer space).",
      "Setting box-sizing: border-box ensures padding and border are included inside an element's declared width and height.",
    ],
    terminology: [
      { term: "Specificity", definition: "The priority rule deciding which CSS selector wins (ID > Class > Element)." },
      { term: "CSS Variable", definition: "Reusable value defined as --primary: #4B16A8; and used via var(--primary)." },
    ],
    steps: [
      "Declare brand colors in :root using CSS variables.",
      "Apply box-sizing: border-box globally.",
      "Add transition: all 0.2s ease for smooth :hover micro-interactions.",
    ],
    codeExample: {
      language: "css",
      code: `:root { --purple: #4B16A8; --gold: #D8A52B; }
.dvi-box {
  box-sizing: border-box;
  width: 300px;
  padding: 20px;
  margin: 16px auto;
  border: 2px solid var(--purple);
  border-radius: 12px;
  background-color: #F7F8FC;
  font-family: sans-serif;
  transition: transform 0.2s ease;
}
.dvi-box:hover { border-color: var(--gold); transform: translateY(-2px); }`,
      outputPreview: "Creates a centered purple-bordered card with smooth hover elevation.",
    },
    exercises: [
      "Add box-shadow: 0 8px 24px rgba(50,16,120,0.12) to .dvi-box.",
      "Test different font-size and line-height values.",
    ],
    quiz: [
      {
        question: "Which CSS property adds space *inside* an element's border?",
        options: ["margin", "padding", "gap", "outline"],
        correctIndex: 1,
        explanation: "Padding is inner spacing between content and border.",
      },
    ],
    miniAssignment: "Style a pricing card using CSS3 variables, box-shadow, rounded corners, and hover transitions.",
    relatedTopicIds: ["css-grid-rwd", "js-fundamentals"],
  },
  {
    id: "css-grid-rwd",
    subjectId: "web-dev",
    chapter: "CSS3 & Responsive Design",
    title: "Flexbox, CSS Grid & Responsive Media Queries",
    intro: "Build adaptive 1D and 2D layouts that look sharp on mobile phones, tablets, and desktop monitors.",
    access: "public",
    objectives: [
      "Align items in rows/columns with CSS Flexbox",
      "Build fluid grids with display: grid and repeat(auto-fit, minmax(...))",
      "Write mobile-first @media queries",
    ],
    explanation: [
      "Flexbox (display: flex) is ideal for one-dimensional rows or columns like navbars and button bars. CSS Grid (display: grid) gives two-dimensional control over rows and columns simultaneously.",
      "Using repeat(auto-fit, minmax(220px, 1fr)) creates responsive card grids that wrap automatically without needing dozens of breakpoints.",
    ],
    terminology: [
      { term: "fr unit", definition: "A fractional unit representing a share of available space inside a CSS Grid." },
      { term: "Media Query", definition: "A conditional CSS block (@media (min-width: 768px)) for responsive breakpoints." },
    ],
    steps: [
      "Use display: flex; justify-content: space-between; align-items: center for headers.",
      "Use display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px for cards.",
      "Test layouts at 375px (mobile) and 1280px (desktop).",
    ],
    codeExample: {
      language: "css",
      code: `.course-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}

.card {
  background: #ffffff;
  border: 1px solid #e8e9f0;
  border-radius: 12px;
  padding: 20px;
}`,
      outputPreview: "Displays a responsive multi-column card grid that stacks on narrow screens.",
    },
    exercises: [
      "Build a 3-link navbar using display: flex and gap: 16px.",
      "Add a @media (max-width: 640px) rule that reduces card padding to 12px.",
    ],
    quiz: [
      {
        question: "Which CSS property controls spacing between Grid or Flex items?",
        options: ["spacing", "gap", "padding", "float"],
        correctIndex: 1,
        explanation: "The gap property sets gutters between Flex and Grid items.",
      },
    ],
    miniAssignment: "Create a responsive 4-card Course Pricing section that stacks into 1 column on mobile.",
    relatedTopicIds: ["css-basics-box-model", "js-dom-events"],
  },
  {
    id: "js-fundamentals",
    subjectId: "web-dev",
    chapter: "JavaScript",
    title: "JavaScript Variables, Functions, Objects & Arrays",
    intro: "Master core ES6+ JavaScript: let/const, data types, arrow functions, objects, and array methods.",
    access: "public",
    objectives: [
      "Declare variables with const and let",
      "Write reusable functions and arrow functions",
      "Process data using .map(), .filter(), and .reduce()",
    ],
    explanation: [
      "JavaScript powers interactive behavior in the browser and on servers (Node.js). Modern JS uses const for bindings that don't reassign and let for mutable counters or state.",
      "Higher-order array methods like .filter(), .map(), and .reduce() let you transform arrays cleanly without mutating the original data.",
    ],
    terminology: [
      { term: "Arrow Function", definition: "Compact function syntax: const double = x => x * 2;" },
      { term: "Destructuring", definition: "Unpacking object/array values: const { title, fee } = course;" },
    ],
    steps: [
      "Use const by default, let only when a variable changes.",
      "Use template literals (`Hello ${name}`) for string interpolation.",
      "Chain .filter() and .map() for clean data pipelines.",
    ],
    codeExample: {
      language: "javascript",
      code: `const courses = [
  { name: "MS Office", fee: 3000 },
  { name: "Python", fee: 5700 },
  { name: "HTML/CSS", fee: 2400 }
];

const affordable = courses.filter(c => c.fee <= 3500);
const total = courses.reduce((sum, c) => sum + c.fee, 0);
console.log("Affordable:", affordable.map(c => c.name));
console.log("Total Fee:", total);`,
      outputPreview: "Affordable: ['MS Office', 'HTML/CSS'] | Total Fee: 11100",
    },
    exercises: [
      "Write a function applyDiscount(fee, pct) returning the discounted price.",
      "Use destructuring to extract name and fee from the first course.",
    ],
    quiz: [
      {
        question: "Which array method returns a new array containing only elements that pass a condition?",
        options: [".map()", ".filter()", ".forEach()", ".push()"],
        correctIndex: 1,
        explanation: ".filter() creates a new array with all elements passing the predicate function.",
      },
    ],
    miniAssignment: "Write a JavaScript script that filters student scores >= 50 and computes the class average.",
    relatedTopicIds: ["js-dom-events", "react-fundamentals"],
  },
  {
    id: "js-dom-events",
    subjectId: "web-dev",
    chapter: "JavaScript & DOM",
    title: "DOM Manipulation, Events, Validation & Async Fetch",
    intro: "Update pages dynamically, handle user events, validate forms, and fetch JSON data from APIs.",
    access: "public",
    objectives: [
      "Select elements with document.querySelector and querySelectorAll",
      "Attach event listeners with addEventListener",
      "Use async / await with fetch() to load API data",
    ],
    explanation: [
      "The DOM (Document Object Model) exposes HTML elements as live JavaScript objects. You can read inputs, update textContent, toggle classes, and listen for clicks or form submissions.",
      "With async/await and fetch(), JavaScript can request JSON data from backend APIs without reloading the page.",
    ],
    terminology: [
      { term: "Event Listener", definition: "A callback invoked when a user clicks, types, or submits a form." },
      { term: "async / await", definition: "Clean syntax for working with asynchronous Promises such as fetch()." },
    ],
    steps: [
      "Select elements using document.querySelector('#id').",
      "Call event.preventDefault() inside form submit handlers.",
      "Wrap fetch() calls in try/catch blocks to handle network errors gracefully.",
    ],
    codeExample: {
      language: "javascript",
      code: `const btn = document.querySelector("#greetBtn");
const output = document.querySelector("#output");

btn.addEventListener("click", () => {
  output.textContent = "Welcome to Dev Aashi Learning Hub!";
});

async function loadCourseCount() {
  const res = await fetch("/api/courses");
  const data = await res.json();
  console.log("Courses loaded:", data.courses.length);
}`,
      outputPreview: "Clicking the button updates #output text; loadCourseCount() fetches live courses JSON.",
    },
    exercises: [
      "Build a click counter that increments on every click.",
      "Validate that a phone input has at least 10 digits before submitting.",
    ],
    quiz: [
      {
        question: "Which keyword pauses an async function until a Promise resolves?",
        options: ["pause", "wait", "await", "yield"],
        correctIndex: 2,
        explanation: "await pauses execution inside an async function until the Promise settles.",
      },
    ],
    miniAssignment: "Create an interactive Admission Fee Estimator that sums selected course checkboxes in real time.",
    relatedTopicIds: ["js-fundamentals", "react-fundamentals"],
  },
  {
    id: "react-fundamentals",
    subjectId: "web-dev",
    chapter: "React",
    title: "React Components, JSX, Props & Hooks (useState, useEffect)",
    intro: "Build modern component-based user interfaces with React JSX, props, state, and lifecycle effects.",
    access: "public",
    objectives: [
      "Write functional React components returning JSX",
      "Pass dynamic data into components using props",
      "Manage interactive state with useState and side effects with useEffect",
    ],
    explanation: [
      "React is a declarative JavaScript library for building user interfaces out of reusable components. Instead of manually mutating DOM nodes, you describe what the UI should look like for a given state.",
      "JSX lets you write HTML-like syntax directly inside JavaScript functions. Hooks like useState() store component state, and useEffect() synchronizes with external APIs or browser events.",
    ],
    terminology: [
      { term: "JSX", definition: "JavaScript XML — syntax extension allowing HTML-like markup inside JS/TS." },
      { term: "Props", definition: "Read-only inputs passed from a parent component to a child component." },
      { term: "useState", definition: "A React Hook returning [value, setValue] to trigger re-renders on update." },
    ],
    steps: [
      "Name React components in PascalCase (e.g., CourseCard).",
      "Always provide a unique key prop when rendering lists with .map().",
      "Update state immutably using setter functions like setCount(c => c + 1).",
    ],
    codeExample: {
      language: "javascript",
      code: `// React Functional Component with useState
import { useState } from "react";

export function CourseCounter({ title }) {
  const [enrolled, setEnrolled] = useState(0);

  return (
    <div className="card">
      <h3>{title}</h3>
      <p>Enrolled Students: {enrolled}</p>
      <button onClick={() => setEnrolled(e => e + 1)}>
        Add Student
      </button>
    </div>
  );
}`,
      outputPreview: "Renders a CourseCounter card that increments Enrolled Students on each button click.",
    },
    exercises: [
      "Add a Reset button that calls setEnrolled(0).",
      "Render a list of 3 CourseCounter components using courses.map().",
    ],
    quiz: [
      {
        question: "Which React Hook is used to manage local state inside a functional component?",
        options: ["useEffect", "useState", "useRef", "useMemo"],
        correctIndex: 1,
        explanation: "useState declares a state variable and its updater function.",
      },
      {
        question: "Why should every item rendered via .map() in React have a key prop?",
        options: [
          "For CSS styling",
          "So React can efficiently track which items changed, added, or removed",
          "To sort items alphabetically",
          "To make props mutable",
        ],
        correctIndex: 1,
        explanation: "Keys give elements a stable identity during React's reconciliation.",
      },
    ],
    miniAssignment: "Design a React TodoList component with an input field, Add button, and Delete button per item.",
    relatedTopicIds: ["js-dom-events", "web-website-project"],
  },
  {
    id: "web-website-project",
    subjectId: "web-dev",
    chapter: "Website Projects",
    title: "Capstone: Responsive Multi-Section Website Project",
    intro: "Combine HTML5, CSS Grid, Flexbox, and JavaScript interactivity into a complete responsive website.",
    access: "public",
    objectives: [
      "Structure a sticky header, hero section, course grid, and footer",
      "Ensure mobile responsiveness across breakpoints",
      "Add interactive JavaScript filtering",
    ],
    explanation: [
      "Production websites combine semantic HTML5 structure, consistent CSS design tokens (colors, spacing, typography), responsive Grid/Flexbox layouts, and clean JavaScript interactions.",
    ],
    terminology: [
      { term: "Design Token", definition: "Reusable CSS custom properties (--primary: #4B16A8) for consistent branding." },
    ],
    steps: [
      "Define CSS variables in :root for brand colors and fonts.",
      "Build semantic <header>, <main>, <section>, and <footer> blocks.",
      "Add a JavaScript search or category filter for your cards.",
    ],
    exercises: [
      "Add a mobile menu toggle button that shows/hides navigation links.",
    ],
    quiz: [
      {
        question: "Where are global CSS custom properties typically declared?",
        options: [":root", "<body>", "<head>", ".container"],
        correctIndex: 0,
        explanation: ":root targets the document root so CSS variables are globally available.",
      },
    ],
    miniAssignment: "Build and download a complete responsive Institute Landing Page in the Coding Playground.",
    relatedTopicIds: ["html-basics", "react-fundamentals"],
  },
];
