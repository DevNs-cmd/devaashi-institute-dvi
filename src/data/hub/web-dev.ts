import type { HubTopic } from "../learning-hub";

export const WEB_DEV_TOPICS: HubTopic[] = [
  {
    id: "html-basics",
    subjectId: "web-dev",
    chapter: "HTML & HTML5",
    title: "HTML Introduction & Document Structure",
    intro: "HTML (HyperText Markup Language) is the standard markup language used to structure content on the web.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/html/html_intro.asp",
    objectives: [
      "Understand what HTML is and how browsers render tags",
      "Use <!DOCTYPE html>, <html>, <head>, and <body> correctly",
      "Create headings, paragraphs, links, and images",
    ],
    explanation: [
      "Every web page starts with an HTML document. HTML uses paired tags (like <h1> and </h1>) or self-closing tags (like <img> and <br>) to tell the browser what each piece of content represents.",
      "The <head> section holds metadata such as the page <title>, character encoding (<meta charset='UTF-8'>), and CSS links. The <body> section holds everything visible to the user.",
    ],
    terminology: [
      { term: "Element", definition: "An opening tag, its inner content, and a closing tag (e.g., <p>Hello</p>)." },
      { term: "Attribute", definition: "Key-value pairs inside an opening tag that configure an element, such as href or src." },
      { term: "DOM", definition: "The Document Object Model tree that the browser builds from your HTML." },
    ],
    steps: [
      "Declare <!DOCTYPE html> at line 1 so the browser uses modern HTML5 standards.",
      "Add <html lang='en'>, <head> with <meta charset='UTF-8'> and <title>, and <body>.",
      "Use <h1> to <h6> for headings, <p> for paragraphs, and <a> for hyperlinks.",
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
  <a href="https://www.w3schools.com/html/">Explore HTML Reference</a>
</body>
</html>`,
      outputPreview: "Displays a large heading, a welcome paragraph, and a clickable hyperlink.",
    },
    exercises: [
      "Add a second heading <h2>Course List</h2> and a <ul> unordered list with 3 courses.",
      "Add an <img> tag with src and alt attributes.",
    ],
    quiz: [
      {
        question: "Which tag defines the largest heading in HTML?",
        options: ["<head>", "<h6>", "<h1>", "<heading>"],
        correctIndex: 2,
        explanation: "<h1> represents the highest-level (largest) heading, down to <h6>.",
      },
      {
        question: "Which attribute specifies the destination URL of an <a> link?",
        options: ["src", "href", "link", "url"],
        correctIndex: 1,
        explanation: "The href attribute holds the target URL for anchor (<a>) elements.",
      },
    ],
    miniAssignment: "Build a clean 1-page Personal Bio HTML5 page with headings, paragraphs, a list of skills, and a link.",
    relatedTopicIds: ["html5-semantic-forms", "css-basics-box-model"],
  },
  {
    id: "html5-semantic-forms",
    subjectId: "web-dev",
    chapter: "HTML & HTML5",
    title: "HTML5 Semantic Tags, Tables & Forms",
    intro: "Structure accessible pages with semantic landmarks, organize tabular data, and collect user input with HTML5 forms.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/html/html5_semantic_elements.asp",
    objectives: [
      "Use <header>, <nav>, <main>, <section>, <article>, and <footer>",
      "Build structured tables with <table>, <thead>, <tbody>, <tr>, <th>, and <td>",
      "Create validated forms using <form>, <label>, <input>, <select>, and <button>",
    ],
    explanation: [
      "Semantic HTML tags describe the meaning of content to both browsers and assistive screen readers. Instead of wrapping everything in generic <div> elements, use <header>, <nav>, <main>, and <footer>.",
      "HTML5 forms include built-in input types such as email, tel, date, number, and attributes like required and placeholder to validate user input before submission.",
    ],
    terminology: [
      { term: "Semantic Element", definition: "A tag whose name clearly communicates its role in the page layout." },
      { term: "Form Validation", definition: "Browser-level checks (required, type='email', minlength) that verify user input." },
    ],
    steps: [
      "Wrap your primary page content inside <main> and navigation links inside <nav>.",
      "Pair every <input> with a <label for='...'> for accessibility.",
      "Use <th> inside <thead> for table column headers.",
    ],
    codeExample: {
      language: "html",
      code: `<form>
  <label for="name">Student Name:</label><br />
  <input id="name" type="text" placeholder="Enter full name" required /><br /><br />
  <label for="course">Select Course:</label><br />
  <select id="course">
    <option>HTML/CSS</option>
    <option>Python</option>
    <option>Data Analytics</option>
  </select><br /><br />
  <button type="submit">Submit Enquiry</button>
</form>`,
      outputPreview: "Renders an accessible student enquiry form with text input, dropdown, and submit button.",
    },
    exercises: [
      "Add an email input with type='email' and required.",
      "Create a 3-column HTML table listing Course, Duration, and Fee.",
    ],
    quiz: [
      {
        question: "Which HTML5 element is intended for site navigation links?",
        options: ["<header>", "<nav>", "<menu>", "<aside>"],
        correctIndex: 1,
        explanation: "<nav> defines a section of major navigation links.",
      },
    ],
    miniAssignment: "Create an Admission Registration HTML page with a semantic layout, a fee table, and a validated form.",
    relatedTopicIds: ["html-basics", "css-grid-rwd"],
  },
  {
    id: "css-basics-box-model",
    subjectId: "web-dev",
    chapter: "CSS & CSS3",
    title: "CSS3 Selectors, Colors & The Box Model",
    intro: "Style web pages with CSS3 selectors, typography, colors, margins, borders, and padding.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/css/css_boxmodel.asp",
    objectives: [
      "Target elements using tag, class (.card), and ID (#hero) selectors",
      "Understand Content, Padding, Border, and Margin in the CSS Box Model",
      "Apply box-sizing: border-box for predictable sizing",
    ],
    explanation: [
      "CSS (Cascading Style Sheets) controls the visual presentation of HTML. Every HTML element is treated as a rectangular box consisting of four layers from inside out: Content, Padding, Border, and Margin.",
      "Setting box-sizing: border-box ensures that padding and border are included inside an element's declared width and height, preventing unexpected layout overflow.",
    ],
    terminology: [
      { term: "Selector", definition: "The pattern used to pick which HTML elements a CSS rule applies to." },
      { term: "Padding", definition: "Space between the element's content and its border." },
      { term: "Margin", definition: "Outer space separating an element from neighboring elements." },
    ],
    steps: [
      "Link an external stylesheet or write rules inside <style>.",
      "Use class selectors (e.g., .btn) for reusable styles.",
      "Set padding, border, border-radius, and margin cleanly.",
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
  color: #202033;
  font-family: sans-serif;
}`,
      outputPreview: "Creates a centered purple-bordered card with 20px inner padding and rounded corners.",
    },
    exercises: [
      "Add a :hover rule that changes border-color to #D8A52B.",
      "Experiment with padding: 10px 24px (top/bottom vs left/right).",
    ],
    quiz: [
      {
        question: "Which CSS property controls the space *inside* an element's border?",
        options: ["margin", "padding", "gap", "outline"],
        correctIndex: 1,
        explanation: "Padding creates space between content and border; margin creates space outside the border.",
      },
    ],
    miniAssignment: "Style a profile card using CSS3 variables, box-shadow, rounded corners, and hover transitions.",
    relatedTopicIds: ["css-grid-rwd", "js-dom-events"],
  },
  {
    id: "css-grid-rwd",
    subjectId: "web-dev",
    chapter: "CSS3 & Responsive Design",
    title: "Flexbox, CSS Grid & Responsive Web Design",
    intro: "Build adaptive 1D and 2D layouts that look crisp on mobile phones, tablets, and desktops.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/css/css_grid.asp",
    objectives: [
      "Align items in rows/columns with CSS Flexbox",
      "Build responsive card grids with display: grid and repeat(auto-fit, minmax(...))",
      "Write @media queries for screen breakpoints",
    ],
    explanation: [
      "Flexbox (display: flex) excels at one-dimensional alignment — such as navigation bars, button groups, and centering content. CSS Grid (display: grid) handles two-dimensional page and card layouts.",
      "Combining Grid's repeat(auto-fit, minmax(220px, 1fr)) with @media queries lets your website adapt automatically to any screen width.",
    ],
    terminology: [
      { term: "fr unit", definition: "A fractional unit representing a share of available space in a CSS Grid." },
      { term: "Media Query", definition: "A CSS rule (@media) that applies styles based on viewport width." },
    ],
    steps: [
      "Use display: flex; justify-content: space-between; align-items: center for navbars.",
      "Use display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px for cards.",
      "Add @media (max-width: 640px) for mobile-specific overrides.",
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
      outputPreview: "Displays a responsive grid of cards that automatically wraps on smaller screens.",
    },
    exercises: [
      "Build a 3-button navbar using display: flex and gap: 12px.",
      "Change minmax(220px, 1fr) to minmax(280px, 1fr) and test resizing.",
    ],
    quiz: [
      {
        question: "Which CSS property controls spacing between Grid or Flex items?",
        options: ["spacing", "gap", "padding", "float"],
        correctIndex: 1,
        explanation: "The gap property sets the row and column gutters between Flex or Grid children.",
      },
    ],
    miniAssignment: "Create a responsive 4-card Course Pricing section that stacks into 1 column on mobile.",
    relatedTopicIds: ["css-basics-box-model", "js-dom-events"],
  },
  {
    id: "js-fundamentals",
    subjectId: "web-dev",
    chapter: "JavaScript",
    title: "JavaScript Variables, Functions & Arrays",
    intro: "Learn the core building blocks of JavaScript: let/const variables, data types, functions, and array methods.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/js/",
    objectives: [
      "Declare variables with const and let",
      "Write reusable functions and arrow functions",
      "Transform lists with .map() and .filter()",
    ],
    explanation: [
      "JavaScript is the programming language of the web. Modern ES6+ JavaScript uses const for values that won't be reassigned and let for variables that change.",
      "Arrays store ordered collections of items, and built-in methods like .push(), .filter(), and .map() let you process data cleanly without verbose loops.",
    ],
    terminology: [
      { term: "const / let", definition: "Block-scoped variable declarations in modern JavaScript." },
      { term: "Arrow Function", definition: "Concise function syntax: const add = (a, b) => a + b." },
    ],
    steps: [
      "Use const by default, and let only when reassignment is needed.",
      "Group reusable logic into named or arrow functions.",
      "Use template literals (`Hello ${name}`) for clean string formatting.",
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
      outputPreview: "Logs: Courses under ₹3500: ['MS Office', 'HTML/CSS']",
    },
    exercises: [
      "Write an arrow function calculateDiscount(fee, pct) that returns the discounted fee.",
      "Use .reduce() to compute the total fee of all courses.",
    ],
    quiz: [
      {
        question: "Which keyword declares a block-scoped variable that cannot be reassigned?",
        options: ["var", "let", "const", "static"],
        correctIndex: 2,
        explanation: "const creates a block-scoped binding that cannot be reassigned.",
      },
    ],
    miniAssignment: "Write a JavaScript script that filters a list of student scores >= 50 and prints their average.",
    relatedTopicIds: ["js-dom-events", "web-website-project"],
  },
  {
    id: "js-dom-events",
    subjectId: "web-dev",
    chapter: "JavaScript & DOM",
    title: "DOM Manipulation, Events & Form Validation",
    intro: "Make web pages interactive by selecting HTML elements, listening to user events, and validating forms.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/js/js_htmldom.asp",
    objectives: [
      "Select elements using document.querySelector",
      "Handle click, input, and submit events with addEventListener",
      "Prevent invalid form submissions with event.preventDefault()",
    ],
    explanation: [
      "The Document Object Model (DOM) represents every HTML element as a JavaScript object. Using document.querySelector(), you can read input values, change textContent, toggle CSS classes, and create elements dynamically.",
    ],
    terminology: [
      { term: "Event Listener", definition: "A function registered to run when a user interacts with an element." },
      { term: "event.preventDefault()", definition: "Stops the browser's default action (such as reloading on form submit)." },
    ],
    steps: [
      "Select target elements with document.querySelector('#id').",
      "Attach an event listener with element.addEventListener('click', handler).",
      "Update element.textContent or element.style safely.",
    ],
    codeExample: {
      language: "javascript",
      code: `const btn = document.querySelector("#greetBtn");
const output = document.querySelector("#output");

btn.addEventListener("click", () => {
  output.textContent = "Welcome to Dev Aashi Learning Hub!";
});`,
      outputPreview: "Clicking the button updates the output paragraph immediately.",
    },
    exercises: [
      "Build a click counter that increments a number on each button press.",
      "Validate that a name input has at least 3 characters before submitting.",
    ],
    quiz: [
      {
        question: "Which method stops a form from reloading the page when submitted?",
        options: ["event.stop()", "event.preventDefault()", "form.cancel()", "return null"],
        correctIndex: 1,
        explanation: "event.preventDefault() cancels the default form submission behavior.",
      },
    ],
    miniAssignment: "Create an interactive Admission Fee Estimator that sums selected course fees dynamically.",
    relatedTopicIds: ["js-fundamentals", "web-website-project"],
  },
  {
    id: "web-website-project",
    subjectId: "web-dev",
    chapter: "Website Projects",
    title: "Capstone: Building a Responsive Multi-Section Website",
    intro: "Combine HTML5, CSS Grid, Flexbox, and JavaScript DOM interactivity into a complete responsive website.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/howto/howto_website_create_portfolio.asp",
    objectives: [
      "Structure a sticky header, hero section, course grid, and footer",
      "Ensure mobile responsiveness across breakpoints",
      "Add interactive JavaScript filtering or modal previews",
    ],
    explanation: [
      "Real websites combine semantic HTML5 structure, consistent CSS design tokens (colors, spacing, typography), responsive Grid/Flexbox layouts, and clean JavaScript interactions.",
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
        question: "Where are reusable CSS custom properties (variables) typically declared?",
        options: [":root", "<body>", "<head>", ".container"],
        correctIndex: 0,
        explanation: ":root targets the document root so CSS variables are globally available.",
      },
    ],
    miniAssignment: "Build and download a complete responsive Institute Landing Page in the Coding Playground.",
    relatedTopicIds: ["html-basics", "css-grid-rwd"],
  },
];
