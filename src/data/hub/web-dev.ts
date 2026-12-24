import type { HubTopic } from "../learning-hub";

export const WEB_DEV_TOPICS: HubTopic[] = [
  // ================= HTML5 (L1, L2, L3) =================
  {
    id: "html-basics",
    subjectId: "web-dev",
    languageName: "HTML5",
    level: "Level 1: Beginner",
    chapter: "Chapter 1: HTML5 Foundations",
    title: "HTML5 L1: Document Structure, Tags, Lists & Links",
    intro: "Start from zero with HTML5: learn <!DOCTYPE html>, headings, paragraphs, lists, images, and hyperlinks.",
    access: "public",
    objectives: [
      "Write a valid HTML5 skeleton with <head> and <body>",
      "Use <h1>–<h6>, <p>, <ul>, <ol>, <li>, <a>, and <img>",
      "Understand opening/closing tags and HTML attributes",
    ],
    explanation: [
      "HTML (HyperText Markup Language) defines the meaning and structure of web content. Tags wrap content to tell the browser whether something is a heading, paragraph, list, or link.",
      "Every modern HTML5 document begins with <!DOCTYPE html> so browsers render in standards mode. Inside <html>, the <head> section holds metadata (charset, title, viewport), while <body> holds everything visible on screen.",
      "Using semantic headings in logical order (<h1> once for the main title, <h2> for major sections, <h3> for subsections) helps both users and screen readers navigate effortlessly.",
    ],
    commonMistakes: [
      "Using <h1> multiple times just to make text larger (use CSS font-size instead).",
      "Forgetting the alt attribute on <img> tags, which hurts accessibility.",
      "Leaving unclosed tags like <p> or <div> that break nested layouts.",
    ],
    terminology: [
      { term: "Element", definition: "Opening tag + content + closing tag (e.g., <p>Hello</p>)." },
      { term: "Attribute", definition: "Metadata inside an opening tag such as href, src, or alt." },
    ],
    steps: [
      "Begin every file with <!DOCTYPE html>.",
      "Add <meta charset='UTF-8'> and <title> inside <head>.",
      "Use <h1> once for the main page title, then <h2> and <h3>.",
    ],
    codeExample: {
      language: "html",
      code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>HTML5 Level 1</title>
</head>
<body>
  <h1>Dev Aashi Institute</h1>
  <p>Learn. Innovate. Lead.</p>
  <ul>
    <li>HTML5 &amp; CSS3</li>
    <li>JavaScript &amp; React</li>
  </ul>
</body>
</html>`,
      outputPreview: "Renders a main heading, subtitle paragraph, and bulleted list.",
    },
    exercises: ["Add an ordered list <ol> of 3 career goals.", "Add an <img> with src and alt attributes."],
    quiz: [
      {
        question: "Which tag defines the largest heading in HTML?",
        options: ["<head>", "<h6>", "<h1>", "<title>"],
        correctIndex: 2,
        explanation: "<h1> is the highest-level heading.",
      },
    ],
    miniAssignment: "Build a 1-page Personal Bio HTML5 page with headings, paragraphs, and a list.",
    relatedTopicIds: ["html5-level-2", "css-basics-box-model"],
  },
  {
    id: "html5-level-2",
    subjectId: "web-dev",
    languageName: "HTML5",
    level: "Level 2: Intermediate",
    chapter: "Chapter 2: HTML5 Semantic & Tables",
    title: "HTML5 L2: Semantic Landmarks, Tables & Media",
    intro: "Organize pages with semantic HTML5 tags (<header>, <nav>, <main>, <article>, <footer>) and structured tables.",
    access: "public",
    objectives: [
      "Replace generic <div> wrappers with semantic landmarks",
      "Build accessible data tables using <thead>, <tbody>, <th>, and <td>",
      "Embed audio/video with native HTML5 controls",
    ],
    explanation: [
      "Semantic tags make web pages understandable to screen readers and search engines. <main> marks the unique primary content, <nav> marks navigation links, and <footer> marks page footer info.",
      "Tables should be used strictly for tabular data (schedules, fee charts, gradebooks) — never for page layout.",
    ],
    terminology: [
      { term: "Semantic Tag", definition: "An HTML tag whose name describes its meaning, like <article> or <nav>." },
      { term: "<thead> / <tbody>", definition: "Separates table header rows from data rows." },
    ],
    steps: [
      "Wrap your navigation in <nav> and main content in <main>.",
      "Use <th scope='col'> for table column headers.",
    ],
    codeExample: {
      language: "html",
      code: `<main>
  <h2>Course Fee Schedule</h2>
  <table border="1" cellpadding="6">
    <thead>
      <tr><th>Course</th><th>Duration</th><th>Fee</th></tr>
    </thead>
    <tbody>
      <tr><td>HTML/CSS</td><td>2 months</td><td>₹2,400</td></tr>
      <tr><td>Python</td><td>3 months</td><td>₹5,700</td></tr>
    </tbody>
  </table>
</main>`,
      outputPreview: "Displays a structured 3-column HTML table with header and body rows.",
    },
    exercises: ["Add a third row for Tally Prime with GST (3 months, ₹4,500)."],
    quiz: [
      {
        question: "Which tag represents the dominant unique content of a web page?",
        options: ["<div>", "<main>", "<section>", "<aside>"],
        correctIndex: 1,
        explanation: "<main> identifies the primary content of the <body>.",
      },
    ],
    miniAssignment: "Create a semantic Course Timetable page with <header>, <nav>, <main>, <table>, and <footer>.",
    relatedTopicIds: ["html-basics", "html5-semantic-forms"],
  },
  {
    id: "html5-semantic-forms",
    subjectId: "web-dev",
    languageName: "HTML5",
    level: "Level 3: Advanced",
    chapter: "Chapter 3: HTML5 Forms & SEO",
    title: "HTML5 L3: Accessible Forms, Validation & Meta SEO",
    intro: "Build production-ready HTML5 forms with native constraint validation, ARIA labels, and SEO metadata.",
    access: "public",
    objectives: [
      "Pair <label for='...'> with <input>, <select>, and <textarea>",
      "Use type='email', type='tel', required, pattern, and minlength",
      "Configure SEO <meta name='description'> and Open Graph tags",
    ],
    explanation: [
      "Accessible forms rely on explicit <label> associations, descriptive placeholder text, and <fieldset>/<legend> groupings. Native HTML5 validation prevents empty or malformed submissions before JavaScript even runs.",
    ],
    terminology: [
      { term: "Constraint Validation", definition: "Built-in browser checks via required, pattern, min, and max." },
      { term: "ARIA", definition: "Accessible Rich Internet Applications attributes improving screen reader support." },
    ],
    steps: [
      "Link every input id with a matching <label for='id'>.",
      "Add required and type='email' for automatic email format validation.",
    ],
    codeExample: {
      language: "html",
      code: `<form>
  <fieldset>
    <legend>Admission Enquiry</legend>
    <label for="name">Full Name *</label><br />
    <input id="name" type="text" minlength="3" required /><br /><br />
    <label for="email">Email *</label><br />
    <input id="email" type="email" required /><br /><br />
    <button type="submit">Apply Now</button>
  </fieldset>
</form>`,
      outputPreview: "Renders a grouped fieldset form with native length and email validation.",
    },
    exercises: ["Add a phone input with pattern='[0-9]{10}'."],
    quiz: [
      {
        question: "Which attribute links a <label> to a specific <input> element?",
        options: ["name", "for", "target", "rel"],
        correctIndex: 1,
        explanation: "The for attribute on <label> matches the id attribute on <input>.",
      },
    ],
    miniAssignment: "Build a multi-section Student Registration Form with fieldset groups and validation.",
    relatedTopicIds: ["html5-level-2", "css-basics-box-model"],
  },

  // ================= CSS3 (L1, L2, L3) =================
  {
    id: "css-basics-box-model",
    subjectId: "web-dev",
    languageName: "CSS3",
    level: "Level 1: Beginner",
    chapter: "Chapter 4: CSS3 Box Model & Selectors",
    title: "CSS3 L1: Selectors, Colors & The Box Model",
    intro: "Learn CSS3 syntax, class/ID selectors, hex/RGB colors, and Content-Padding-Border-Margin sizing.",
    access: "public",
    objectives: [
      "Style elements using tag, .class, and #id selectors",
      "Control spacing with padding, border, and margin",
      "Use box-sizing: border-box for predictable layouts",
    ],
    explanation: [
      "Every HTML element is a rectangular box made of Content, Padding (inner space), Border, and Margin (outer space). Using box-sizing: border-box includes padding and border inside the declared width.",
    ],
    terminology: [
      { term: "Specificity", definition: "Priority rule: Inline > ID (#) > Class (.) > Element." },
      { term: "Padding", definition: "Inner space between content and border." },
    ],
    steps: [
      "Set box-sizing: border-box on elements.",
      "Use class selectors (.card) for reusable component styles.",
    ],
    codeExample: {
      language: "css",
      code: `.dvi-box {
  box-sizing: border-box;
  width: 280px;
  padding: 20px;
  margin: 16px auto;
  border: 2px solid #4B16A8;
  border-radius: 12px;
  background-color: #F7F8FC;
  font-family: sans-serif;
}`,
      outputPreview: "Centered purple-bordered card with 20px padding and rounded corners.",
    },
    exercises: ["Add a :hover rule changing border-color to #D8A52B."],
    quiz: [
      {
        question: "Which CSS property adds space *inside* an element's border?",
        options: ["margin", "padding", "gap", "outline"],
        correctIndex: 1,
        explanation: "Padding creates inner space between content and border.",
      },
    ],
    miniAssignment: "Style a clean profile card with custom fonts, border-radius, and subtle box-shadow.",
    relatedTopicIds: ["css-flexbox-level-2", "css-grid-rwd"],
  },
  {
    id: "css-flexbox-level-2",
    subjectId: "web-dev",
    languageName: "CSS3",
    level: "Level 2: Intermediate",
    chapter: "Chapter 5: CSS3 Flexbox & Positioning",
    title: "CSS3 L2: Flexbox Alignment & Positioning",
    intro: "Align navbars, button groups, and cards cleanly along rows and columns using CSS Flexbox.",
    access: "public",
    objectives: [
      "Use display: flex, flex-direction, justify-content, and align-items",
      "Wrap items responsively with flex-wrap: wrap and gap",
      "Understand relative, absolute, and sticky positioning",
    ],
    explanation: [
      "Flexbox is designed for one-dimensional layouts (a single row or column). Setting display: flex on a parent lets you center children vertically and horizontally in two lines of CSS.",
    ],
    terminology: [
      { term: "justify-content", definition: "Aligns flex items along the main axis (horizontal in row mode)." },
      { term: "align-items", definition: "Aligns flex items along the cross axis (vertical in row mode)." },
    ],
    steps: [
      "Apply display: flex; justify-content: space-between; align-items: center to navbars.",
      "Use gap instead of messy child margins.",
    ],
    codeExample: {
      language: "css",
      code: `.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 12px 24px;
  background: #321078;
  color: #fff;
}`,
      outputPreview: "Creates a horizontally aligned sticky navigation bar with even spacing.",
    },
    exercises: ["Add flex-wrap: wrap so links wrap gracefully on narrow screens."],
    quiz: [
      {
        question: "Which property centers flex items vertically in a horizontal flex row?",
        options: ["justify-content: center", "align-items: center", "flex-wrap: center", "text-align: center"],
        correctIndex: 1,
        explanation: "align-items controls alignment along the cross axis (vertical in row mode).",
      },
    ],
    miniAssignment: "Build a sticky navigation bar with logo on left, links in center, and CTA button on right.",
    relatedTopicIds: ["css-basics-box-model", "css-grid-rwd"],
  },
  {
    id: "css-grid-rwd",
    subjectId: "web-dev",
    languageName: "CSS3",
    level: "Level 3: Advanced",
    chapter: "Chapter 6: CSS3 Grid & Responsive",
    title: "CSS3 L3: CSS Grid, Variables, Transitions & Media Queries",
    intro: "Architect 2D responsive page grids using CSS Grid, custom properties, transitions, and @media queries.",
    access: "public",
    objectives: [
      "Use display: grid and repeat(auto-fit, minmax(220px, 1fr))",
      "Define :root CSS custom properties (--brand-purple)",
      "Add smooth transitions and mobile @media breakpoints",
    ],
    explanation: [
      "CSS Grid gives simultaneous control over rows and columns. Combined with :root variables and @media queries, you can build enterprise-grade responsive design systems.",
    ],
    terminology: [
      { term: "fr unit", definition: "Fractional unit distributing remaining grid space." },
      { term: "Media Query", definition: "@media rule adapting styles to viewport width." },
    ],
    steps: [
      "Define color tokens in :root.",
      "Use repeat(auto-fit, minmax(220px, 1fr)) for fluid card grids.",
    ],
    codeExample: {
      language: "css",
      code: `.course-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}
.card {
  background: #fff;
  border: 1px solid #e8e9f0;
  border-radius: 12px;
  padding: 20px;
  transition: transform 0.2s ease;
}
.card:hover { transform: translateY(-3px); }`,
      outputPreview: "Responsive grid of elevated cards with smooth hover animation.",
    },
    exercises: ["Add a @media (max-width: 640px) block adjusting grid gap to 10px."],
    quiz: [
      {
        question: "Which CSS property defines spacing between Grid rows and columns?",
        options: ["spacing", "gap", "padding", "float"],
        correctIndex: 1,
        explanation: "gap sets gutters between Grid tracks.",
      },
    ],
    miniAssignment: "Create a 4-card responsive pricing grid with CSS variables and hover transitions.",
    relatedTopicIds: ["css-flexbox-level-2", "js-level-1"],
  },

  // ================= JAVASCRIPT (L1, L2, L3) =================
  {
    id: "js-level-1",
    subjectId: "web-dev",
    languageName: "JavaScript",
    level: "Level 1: Beginner",
    chapter: "Chapter 7: JavaScript Basics & Flow",
    title: "JavaScript L1: Variables, Data Types, Operators & Loops",
    intro: "Start programming in JavaScript with const/let, strings, numbers, conditionals, and loops.",
    access: "public",
    objectives: [
      "Declare variables using const and let",
      "Use === strict equality, if/else, and template literals",
      "Repeat actions with for and while loops",
    ],
    explanation: [
      "JavaScript is the programming language of the browser. Always use === (strict equality) instead of == to avoid unexpected type coercion bugs.",
    ],
    terminology: [
      { term: "const / let", definition: "Block-scoped variable declarations in modern ES6+ JavaScript." },
      { term: "Template Literal", definition: "Backtick string `Hello ${name}` supporting embedded variables." },
    ],
    steps: [
      "Use const for values that don't reassign.",
      "Use console.log() to inspect outputs while debugging.",
    ],
    codeExample: {
      language: "javascript",
      code: `const student = "Aarav";
let score = 88;
const grade = score >= 85 ? "A" : "B";
console.log(\`\${student} scored \${score} (Grade \${grade})\`);`,
      outputPreview: "Aarav scored 88 (Grade A)",
    },
    exercises: ["Write a for loop printing multiples of 5 up to 50."],
    quiz: [
      {
        question: "Which operator checks both value AND data type equality in JavaScript?",
        options: ["=", "==", "===", "!="],
        correctIndex: 2,
        explanation: "=== performs strict equality without type conversion.",
      },
    ],
    miniAssignment: "Write a JS script calculating simple interest for 3 different principal amounts.",
    relatedTopicIds: ["js-fundamentals", "js-dom-events"],
  },
  {
    id: "js-fundamentals",
    subjectId: "web-dev",
    languageName: "JavaScript",
    level: "Level 2: Intermediate",
    chapter: "Chapter 8: JavaScript Functions & DOM",
    title: "JavaScript L2: Functions, Objects, Arrays & DOM Events",
    intro: "Write arrow functions, manipulate arrays with .map()/.filter(), and handle DOM click/submit events.",
    access: "public",
    objectives: [
      "Write arrow functions and destructure objects",
      "Transform arrays with .map(), .filter(), and .reduce()",
      "Select DOM elements and attach addEventListener()",
    ],
    explanation: [
      "Higher-order array methods let you filter and transform datasets cleanly. Combined with document.querySelector() and addEventListener(), your web pages become interactive.",
    ],
    terminology: [
      { term: "DOM", definition: "Document Object Model — live JS representation of HTML elements." },
      { term: ".filter() / .map()", definition: "Immutable array methods returning new filtered or transformed arrays." },
    ],
    steps: [
      "Use .filter() before .map() to process matching records.",
      "Use event.preventDefault() on form submit listeners.",
    ],
    codeExample: {
      language: "javascript",
      code: `const courses = [
  { name: "MS Office", fee: 3000 },
  { name: "Python", fee: 5700 },
  { name: "HTML/CSS", fee: 2400 }
];
const affordable = courses.filter(c => c.fee <= 3500);
console.log("Courses under ₹3500:", affordable.map(c => c.name));`,
      outputPreview: "Courses under ₹3500: ['MS Office', 'HTML/CSS']",
    },
    exercises: ["Use .reduce() to calculate the sum of all course fees."],
    quiz: [
      {
        question: "Which method stops a form from reloading the page on submit?",
        options: ["event.stop()", "event.preventDefault()", "return null", "form.halt()"],
        correctIndex: 1,
        explanation: "event.preventDefault() cancels the browser's default submit reload.",
      },
    ],
    miniAssignment: "Build an interactive To-Do list in the Playground using DOM manipulation.",
    relatedTopicIds: ["js-level-1", "js-dom-events"],
  },
  {
    id: "js-dom-events",
    subjectId: "web-dev",
    languageName: "JavaScript",
    level: "Level 3: Advanced",
    chapter: "Chapter 9: JavaScript Async & Fetch",
    title: "JavaScript L3: Async/Await, Fetch API & LocalStorage",
    intro: "Fetch live JSON data from REST APIs using async/await, handle errors cleanly, and persist state in LocalStorage.",
    access: "public",
    objectives: [
      "Understand Promises and async/await syntax",
      "Fetch and parse JSON from REST APIs with error handling",
      "Save and restore user data in window.localStorage",
    ],
    explanation: [
      "Modern web apps communicate with backend servers asynchronously using fetch(). Wrapping fetch() inside an async function with try/catch makes asynchronous code read cleanly from top to bottom.",
    ],
    terminology: [
      { term: "Promise", definition: "An object representing the eventual completion or failure of an async operation." },
      { term: "LocalStorage", definition: "Browser key-value storage that persists across page reloads." },
    ],
    steps: [
      "Always check if (!res.ok) throw new Error(...) after fetch().",
      "Use JSON.stringify() and JSON.parse() with localStorage.",
    ],
    codeExample: {
      language: "javascript",
      code: `async function fetchCourses() {
  try {
    const res = await fetch("/api/courses");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    console.log("Loaded courses:", data.courses.length);
  } catch (err) {
    console.error("Failed:", err.message);
  }
}
fetchCourses();`,
      outputPreview: "Fetches courses JSON asynchronously and logs the count.",
    },
    exercises: ["Save a user's preferred theme in localStorage and read it on load."],
    quiz: [
      {
        question: "Which keyword pauses an async function until a Promise resolves?",
        options: ["pause", "wait", "await", "yield"],
        correctIndex: 2,
        explanation: "await pauses inside an async function until the Promise settles.",
      },
    ],
    miniAssignment: "Create a Fee Estimator that saves selected courses in LocalStorage.",
    relatedTopicIds: ["js-fundamentals", "react-level-1"],
  },

  // ================= REACT (L1, L2, L3) =================
  {
    id: "react-level-1",
    subjectId: "web-dev",
    languageName: "React",
    level: "Level 1: Beginner",
    chapter: "Chapter 10: React Components & Hooks",
    title: "React L1: Components, JSX & Props",
    intro: "Understand how React builds reusable UI components using JSX syntax and read-only props.",
    access: "public",
    objectives: [
      "Write PascalCase functional React components",
      "Embed JavaScript expressions inside JSX with { }",
      "Pass data from parent to child components via props",
    ],
    explanation: [
      "React breaks complex user interfaces into small, independent components. JSX looks like HTML inside JavaScript, allowing you to render dynamic values with curly braces {title}.",
    ],
    terminology: [
      { term: "JSX", definition: "JavaScript XML — syntax extension for writing UI markup in JS." },
      { term: "Props", definition: "Read-only inputs passed into a component." },
    ],
    steps: [
      "Return a single root JSX element (or Fragment <>...</>).",
      "Destructure props directly in function parameters: ({ title, duration }).",
    ],
    codeExample: {
      language: "javascript",
      code: `function CourseBadge({ title, duration }) {
  return (
    <div className="badge-card">
      <h3>{title}</h3>
      <p>Duration: {duration}</p>
    </div>
  );
}
// Usage: <CourseBadge title="React" duration="2 months" />`,
      outputPreview: "Renders a reusable CourseBadge component displaying title and duration.",
    },
    exercises: ["Add a fee prop and render it inside CourseBadge."],
    quiz: [
      {
        question: "How must React component function names be capitalized?",
        options: ["camelCase", "snake_case", "PascalCase", "kebab-case"],
        correctIndex: 2,
        explanation: "React requires PascalCase (e.g., CourseCard) to distinguish components from HTML tags.",
      },
    ],
    miniAssignment: "Design a StudentCard component accepting name, course, and batch props.",
    relatedTopicIds: ["react-fundamentals", "react-level-3"],
  },
  {
    id: "react-fundamentals",
    subjectId: "web-dev",
    languageName: "React",
    level: "Level 2: Intermediate",
    chapter: "Chapter 11: React State & Lists",
    title: "React L2: State (useState), Events & Lists with Keys",
    intro: "Make React components interactive using the useState Hook, event handlers, and .map() lists.",
    access: "public",
    objectives: [
      "Manage component state with useState()",
      "Update state cleanly from onClick and onChange events",
      "Render dynamic arrays using .map() with unique key props",
    ],
    explanation: [
      "When state changes via a setter (like setCount), React automatically re-renders the component with the updated UI. Never mutate state directly; always pass a new value or array.",
    ],
    terminology: [
      { term: "useState", definition: "Hook returning [currentValue, setterFunction]." },
      { term: "Key Prop", definition: "Unique identifier on list items helping React track updates." },
    ],
    steps: [
      "Initialize state: const [count, setCount] = useState(0);",
      "Pass functional updaters when depending on previous state: setCount(c => c + 1).",
    ],
    codeExample: {
      language: "javascript",
      code: `import { useState } from "react";

export function CourseCounter({ title }) {
  const [enrolled, setEnrolled] = useState(0);
  return (
    <div>
      <h3>{title}</h3>
      <p>Enrolled: {enrolled}</p>
      <button onClick={() => setEnrolled(e => e + 1)}>+1 Student</button>
    </div>
  );
}`,
      outputPreview: "Clicking '+1 Student' increments the displayed count immediately.",
    },
    exercises: ["Add a Reset button calling setEnrolled(0)."],
    quiz: [
      {
        question: "Why should every item rendered via .map() in React have a key prop?",
        options: [
          "For CSS styling",
          "So React can efficiently track additions, removals, and reorders",
          "To sort items",
          "To make props mutable",
        ],
        correctIndex: 1,
        explanation: "Stable keys allow React to reconcile list updates accurately.",
      },
    ],
    miniAssignment: "Build an interactive React TodoList with Add and Delete functionality.",
    relatedTopicIds: ["react-level-1", "react-level-3"],
  },
  {
    id: "react-level-3",
    subjectId: "web-dev",
    languageName: "React",
    level: "Level 3: Advanced",
    chapter: "Chapter 12: React Effects & Custom Hooks",
    title: "React L3: useEffect, Data Fetching & Custom Hooks",
    intro: "Synchronize React components with external APIs using useEffect, cleanup functions, and custom hooks.",
    access: "public",
    objectives: [
      "Run side effects cleanly with useEffect and dependency arrays []",
      "Handle loading and error states during API fetches",
      "Extract reusable logic into custom Hooks (e.g., useCourses)",
    ],
    explanation: [
      "useEffect lets you synchronize with external systems (APIs, timers, subscriptions) after render. Providing an empty dependency array [] runs the effect once on mount.",
      "Custom Hooks (functions starting with use) let multiple components share stateful logic cleanly.",
    ],
    terminology: [
      { term: "Dependency Array", definition: "The second argument to useEffect controlling when it re-runs." },
      { term: "Custom Hook", definition: "A reusable function starting with 'use' that calls built-in Hooks." },
    ],
    steps: [
      "Track loading and error states alongside data.",
      "Always include a dependency array on useEffect to avoid infinite loops.",
    ],
    codeExample: {
      language: "javascript",
      code: `import { useState, useEffect } from "react";

export function useCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/courses")
      .then(r => r.json())
      .then(d => { setCourses(d.courses || []); setLoading(false); });
  }, []);

  return { courses, loading };
}`,
      outputPreview: "Custom Hook fetches courses once on mount and returns { courses, loading }.",
    },
    exercises: ["Add an error state to useCourses using .catch()."],
    quiz: [
      {
        question: "What does passing an empty dependency array [] to useEffect do?",
        options: [
          "Runs on every render",
          "Runs only once after initial mount",
          "Never runs",
          "Throws an error",
        ],
        correctIndex: 1,
        explanation: "An empty [] dependency array executes the effect once on mount.",
      },
    ],
    miniAssignment: "Build a React CourseSearch component using useCourses() and controlled input filtering.",
    relatedTopicIds: ["react-fundamentals", "js-dom-events"],
  },
];
