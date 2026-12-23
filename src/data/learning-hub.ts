export interface HubQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface HubTopic {
  id: string;
  subjectId: string;
  chapter: string;
  title: string;
  intro: string;
  access: "public" | "enrolled";
  w3schoolsUrl?: string;
  objectives: string[];
  explanation: string[];
  terminology: { term: string; definition: string }[];
  steps: string[];
  codeExample?: {
    language: "html" | "css" | "javascript" | "python" | "c" | "cpp" | "java" | "sql";
    code: string;
    outputPreview?: string;
  };
  exercises: string[];
  quiz: HubQuizQuestion[];
  miniAssignment: string;
  relatedTopicIds: string[];
}

export interface HubSubject {
  id: string;
  name: string;
  category: string;
  description: string;
  accentColor: string;
  topicsList: string[];
}

export const HUB_SUBJECTS: HubSubject[] = [
  {
    id: "web-dev",
    name: "Web Development",
    category: "Frontend & UI",
    description: "HTML5, CSS3, Responsive Web Design, CSS Grid, JavaScript, DOM, Forms, and Website Projects.",
    accentColor: "#4B16A8",
    topicsList: ["HTML", "HTML5", "CSS", "CSS3", "Responsive Web Design", "CSS Grid", "JavaScript", "DOM", "Forms", "Website Projects"],
  },
  {
    id: "programming",
    name: "Programming",
    category: "Core Computer Science",
    description: "C, C++, Java, Python, Variables, Operators, Conditions, Loops, Functions, Arrays, and OOP.",
    accentColor: "#321078",
    topicsList: ["C", "C++", "Java", "Python", "Variables", "Operators", "Conditions", "Loops", "Functions", "Arrays", "OOP"],
  },
  {
    id: "database",
    name: "Database",
    category: "Data & Queries",
    description: "SQL, Oracle SQL, MySQL, Database Fundamentals, Tables, Queries, Joins, and Relationships.",
    accentColor: "#4B16A8",
    topicsList: ["SQL", "Oracle SQL", "MySQL", "Database Fundamentals", "Tables", "Queries", "Joins", "Relationships"],
  },
  {
    id: "data-analytics",
    name: "Data Analytics",
    category: "Analytics & BI",
    description: "Advanced Excel, Data Cleaning, Pivot Tables, SQL for Analysis, Python, Pandas, NumPy, Visualization, Power BI.",
    accentColor: "#321078",
    topicsList: ["Advanced Excel", "Data Cleaning", "Pivot Tables", "SQL for Analysis", "Python", "Pandas", "NumPy", "Data Visualization", "Power BI"],
  },
  {
    id: "office",
    name: "Office Productivity",
    category: "Workplace Essentials",
    description: "MS Word, MS Excel, MS PowerPoint, and MS Access for everyday business and academic productivity.",
    accentColor: "#4B16A8",
    topicsList: ["MS Word", "MS Excel", "MS PowerPoint", "MS Access"],
  },
  {
    id: "accounting",
    name: "Accounting",
    category: "Finance & GST",
    description: "Accounting Fundamentals, Tally Prime, GST Basics, Voucher Entries, Ledgers, and Financial Reports.",
    accentColor: "#321078",
    topicsList: ["Accounting Fundamentals", "Tally Prime", "GST Basics", "Voucher Entries", "Ledgers", "Reports"],
  },
  {
    id: "graphics",
    name: "Graphic Designing",
    category: "Creative & Print",
    description: "CorelDRAW, Adobe Photoshop, Adobe Illustrator, and Adobe InDesign for print and digital media.",
    accentColor: "#4B16A8",
    topicsList: ["CorelDRAW", "Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign"],
  },
];

export const HUB_TOPICS: HubTopic[] = [
  // WEB DEVELOPMENT
  {
    id: "html-basics",
    subjectId: "web-dev",
    chapter: "HTML & HTML5",
    title: "HTML5 Document Structure & Semantic Tags",
    intro: "Learn how every web page is structured using HTML5 elements so browsers and search engines understand your content.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/html/",
    objectives: [
      "Understand the role of <!DOCTYPE html>, <html>, <head>, and <body>",
      "Use semantic tags like <header>, <main>, <section>, and <footer>",
      "Create headings, paragraphs, links, and lists cleanly",
    ],
    explanation: [
      "HTML (HyperText Markup Language) defines the structure and meaning of content on the web. Instead of styling how things look, HTML tells the browser what each piece of content is — a heading, a paragraph, a navigation bar, or a form.",
      "Modern HTML5 encourages semantic tags such as <header>, <nav>, <main>, <article>, and <footer>. Semantic HTML improves accessibility for screen readers and helps search engines index your page accurately.",
    ],
    terminology: [
      { term: "Element", definition: "A complete HTML unit consisting of an opening tag, content, and closing tag (e.g., <h1>Hello</h1>)." },
      { term: "Attribute", definition: "Extra metadata placed inside an opening tag, such as href on <a> or alt on <img>." },
      { term: "Semantic Tag", definition: "An HTML tag whose name clearly describes its meaning, like <article> or <nav>." },
    ],
    steps: [
      "Start every HTML5 file with <!DOCTYPE html> to enable standards mode.",
      "Wrap the page in <html lang='en'> and include <meta charset='UTF-8'> inside <head>.",
      "Place visible content inside <body> using <header>, <main>, and <footer>.",
    ],
    codeExample: {
      language: "html",
      code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Dev Aashi Student Profile</title>
</head>
<body>
  <header>
    <h1>Welcome to Dev Aashi Institute</h1>
    <p>Learn. Innovate. Lead.</p>
  </header>
  <main>
    <section>
      <h2>Core Tracks</h2>
      <ul>
        <li>Web Development</li>
        <li>Python &amp; Data Analytics</li>
        <li>Tally Prime with GST</li>
      </ul>
    </section>
  </main>
</body>
</html>`,
      outputPreview: "Renders a structured heading, subtitle, and bulleted list of institute tracks.",
    },
    exercises: [
      "Add a <footer> element containing your name and current year.",
      "Convert one list item into a clickable <a> link to #tracks.",
    ],
    quiz: [
      {
        question: "Which declaration must appear at the very top of an HTML5 document?",
        options: ["<!DOCTYPE html>", "<html5>", "<meta charset>", "<head>"],
        correctIndex: 0,
        explanation: "<!DOCTYPE html> tells the browser to render the document in HTML5 standards mode.",
      },
      {
        question: "Which tag is best suited for the primary unique content of a web page?",
        options: ["<div>", "<main>", "<span>", "<section>"],
        correctIndex: 1,
        explanation: "<main> represents the dominant, unique content of the document body.",
      },
    ],
    miniAssignment: "Build a clean 1-page Personal Bio HTML5 page with <header>, <main>, two <section> blocks, an image placeholder, and a <footer>.",
    relatedTopicIds: ["css-grid-rwd", "js-dom-events"],
  },
  {
    id: "css-grid-rwd",
    subjectId: "web-dev",
    chapter: "CSS3 & Responsive Design",
    title: "CSS Grid & Responsive Web Design",
    intro: "Create adaptive multi-column page layouts that look sharp on mobile phones, tablets, and desktop monitors.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/css/css_grid.asp",
    objectives: [
      "Use display: grid and grid-template-columns for 2D layouts",
      "Apply repeat(auto-fit, minmax(...)) for fluid responsive cards",
      "Write media queries for mobile-first breakpoints",
    ],
    explanation: [
      "CSS Grid Layout gives you two-dimensional control over rows and columns simultaneously. Combined with fractional units (fr) and gap, you can build clean card grids without fragile floats or margins.",
      "Responsive Web Design ensures your layout adapts smoothly across screen sizes using flexible widths, fluid grids, and @media queries.",
    ],
    terminology: [
      { term: "fr unit", definition: "A fractional unit representing a share of the available space inside a CSS Grid container." },
      { term: "Media Query", definition: "A CSS rule (@media) that applies styles only when viewport conditions like min-width match." },
    ],
    steps: [
      "Set display: grid and gap: 16px on the parent container.",
      "Use grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)) for automatic wrapping.",
      "Test your layout at mobile (375px) and desktop (1200px) widths.",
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
      outputPreview: "Displays a responsive grid of white course cards that stack on mobile and expand across columns on desktop.",
    },
    exercises: [
      "Change minmax(220px, 1fr) to minmax(280px, 1fr) and observe when cards wrap.",
      "Add a hover border color of #4B16A8 to .card.",
    ],
    quiz: [
      {
        question: "Which CSS property defines the spacing between grid rows and columns?",
        options: ["margin", "padding", "gap", "spacing"],
        correctIndex: 2,
        explanation: "The gap property controls the gutter space between grid tracks.",
      },
    ],
    miniAssignment: "Design a 3-card Course Pricing section using CSS Grid that stacks into 1 column on screens under 640px.",
    relatedTopicIds: ["html-basics", "js-dom-events"],
  },
  {
    id: "js-dom-events",
    subjectId: "web-dev",
    chapter: "JavaScript & DOM",
    title: "JavaScript DOM Manipulation & Forms",
    intro: "Make web pages interactive by selecting HTML elements, listening to user events, and validating form inputs.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/js/js_htmldom.asp",
    objectives: [
      "Select elements with document.querySelector",
      "Attach event listeners for click and submit events",
      "Validate form fields and update the page without reloading",
    ],
    explanation: [
      "The Document Object Model (DOM) is the browser's live tree representation of your HTML page. JavaScript can read, modify, add, or remove DOM nodes in real time.",
      "By combining addEventListener with form validation, you can give students immediate feedback before data is ever sent to a server.",
    ],
    terminology: [
      { term: "DOM", definition: "Document Object Model — the programmable object tree created from HTML." },
      { term: "Event Listener", definition: "A callback function registered to run when a user clicks, types, or submits." },
    ],
    steps: [
      "Grab a reference to your button or form using document.querySelector().",
      "Call element.addEventListener('submit', (e) => { e.preventDefault(); ... }).",
      "Update element.textContent or classList to reflect the new state.",
    ],
    codeExample: {
      language: "javascript",
      code: `const btn = document.querySelector("#greetBtn");
const output = document.querySelector("#output");

btn.addEventListener("click", () => {
  output.textContent = "Welcome to Dev Aashi Learning Hub!";
});`,
      outputPreview: "Clicking the button updates the output paragraph text immediately.",
    },
    exercises: [
      "Add a counter that increments each time the button is clicked.",
      "Prevent empty input submission on a form using .trim().",
    ],
    quiz: [
      {
        question: "Which method prevents a form from refreshing the page on submit?",
        options: ["event.stop()", "event.preventDefault()", "return false", "form.halt()"],
        correctIndex: 1,
        explanation: "event.preventDefault() stops the browser's default form submission reload.",
      },
    ],
    miniAssignment: "Create an interactive Admission Fee Estimator form that calculates total fee based on selected courses.",
    relatedTopicIds: ["html-basics", "css-grid-rwd"],
  },

  // PROGRAMMING
  {
    id: "python-basics",
    subjectId: "programming",
    chapter: "Python Programming",
    title: "Python Variables, Conditions & Loops",
    intro: "Write clean, readable Python code using variables, conditional logic, and loops.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/python/",
    objectives: [
      "Declare variables and understand int, float, str, and bool types",
      "Control execution flow with if / elif / else",
      "Repeat tasks cleanly with for and while loops",
    ],
    explanation: [
      "Python uses indentation (4 spaces) instead of curly braces to define code blocks, making programs easy to read and maintain.",
      "With dynamic typing, variables automatically infer their type from the assigned value, while still enforcing strict type rules during operations.",
    ],
    terminology: [
      { term: "Indentation", definition: "Leading whitespace used in Python to group statements inside conditions, loops, and functions." },
      { term: "Iterable", definition: "An object capable of returning its members one at a time, such as a list, string, or range()." },
    ],
    steps: [
      "Assign values with descriptive snake_case names like student_score = 88.",
      "Use if/elif/else to branch on conditions.",
      "Use for item in sequence: to iterate cleanly.",
    ],
    codeExample: {
      language: "python",
      code: `scores = [78, 92, 65, 88]
for i, score in enumerate(scores, start=1):
    grade = "A" if score >= 85 else "B" if score >= 70 else "C"
    print(f"Student {i}: Score={score}, Grade={grade}")`,
      outputPreview: "Student 1: Score=78, Grade=B\nStudent 2: Score=92, Grade=A\nStudent 3: Score=65, Grade=C\nStudent 4: Score=88, Grade=A",
    },
    exercises: [
      "Modify the list to include 5 student scores and print the class average.",
      "Count how many students scored 85 or above.",
    ],
    quiz: [
      {
        question: "How does Python define a block of code inside an if statement?",
        options: ["Curly braces {}", "begin/end keywords", "Consistent indentation", "Semicolons"],
        correctIndex: 2,
        explanation: "Python relies on consistent indentation (typically 4 spaces) to delimit blocks.",
      },
    ],
    miniAssignment: "Write a Python script that takes a list of monthly expenses and prints total, highest, and average expense.",
    relatedTopicIds: ["c-cpp-fundamentals", "java-oop"],
  },
  {
    id: "c-cpp-fundamentals",
    subjectId: "programming",
    chapter: "C & C++",
    title: "C/C++ Functions, Arrays & Pointers",
    intro: "Understand how memory, arrays, and functions work under the hood in C and C++.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/c/",
    objectives: [
      "Declare and pass 1D arrays to functions",
      "Understand memory addresses (&) and pointers (*)",
      "Compare procedural C with object-oriented C++ classes",
    ],
    explanation: [
      "C gives you direct control over memory and hardware performance. Every variable lives at a specific memory address, which a pointer can store and dereference.",
      "C++ builds on C by adding classes, objects, encapsulation, and the Standard Template Library (STL).",
    ],
    terminology: [
      { term: "Pointer", definition: "A variable that stores the memory address of another variable." },
      { term: "Array", definition: "A contiguous block of memory storing fixed-size elements of the same data type." },
    ],
    steps: [
      "Include <stdio.h> in C or <iostream> in C++.",
      "Pass array size alongside the array pointer when writing helper functions.",
      "Always initialize pointers before dereferencing.",
    ],
    codeExample: {
      language: "c",
      code: `#include <stdio.h>

int sumArray(int arr[], int n) {
    int total = 0;
    for (int i = 0; i < n; i++) total += arr[i];
    return total;
}

int main() {
    int marks[] = {80, 85, 90};
    printf("Total Marks: %d\\n", sumArray(marks, 3));
    return 0;
}`,
      outputPreview: "Total Marks: 255",
    },
    exercises: [
      "Write a function maxArray(int arr[], int n) that returns the highest mark.",
      "Print the memory address of marks[0] using %p.",
    ],
    quiz: [
      {
        question: "Which operator retrieves the memory address of a variable in C?",
        options: ["*", "&", "->", "::"],
        correctIndex: 1,
        explanation: "The address-of operator (&) returns the memory address of a variable.",
      },
    ],
    miniAssignment: "Write a C++ class Student with name, rollNo, and marks, plus a display() method.",
    relatedTopicIds: ["python-basics", "java-oop"],
  },
  {
    id: "java-oop",
    subjectId: "programming",
    chapter: "Java & OOP",
    title: "Object-Oriented Programming in Java",
    intro: "Master classes, objects, encapsulation, inheritance, and polymorphism using Java.",
    access: "enrolled",
    w3schoolsUrl: "https://www.w3schools.com/java/java_oop.asp",
    objectives: [
      "Model real-world entities using classes and constructors",
      "Protect fields using private access modifiers and getters/setters",
      "Reuse behavior through inheritance (extends) and interfaces",
    ],
    explanation: [
      "Object-Oriented Programming (OOP) organizes software around objects that bundle data (fields) and behavior (methods). The four pillars — Encapsulation, Abstraction, Inheritance, and Polymorphism — help keep large codebases modular.",
    ],
    terminology: [
      { term: "Encapsulation", definition: "Bundling data and methods together while restricting direct access to internal fields." },
      { term: "Polymorphism", definition: "Allowing a single interface or parent type to represent multiple concrete implementations." },
    ],
    steps: [
      "Define a class with private fields and a public constructor.",
      "Create instances using the new keyword.",
      "Override methods in subclasses using @Override.",
    ],
    codeExample: {
      language: "java",
      code: `public class Course {
    private String title;
    private int months;

    public Course(String title, int months) {
        this.title = title;
        this.months = months;
    }

    public void show() {
        System.out.println(title + " (" + months + " months)");
    }

    public static void main(String[] args) {
        Course c = new Course("Java Programming", 2);
        c.show();
    }
}`,
      outputPreview: "Java Programming (2 months)",
    },
    exercises: [
      "Add a fee field and getter method to the Course class.",
      "Create a subclass DiplomaCourse that adds a semesterCount field.",
    ],
    quiz: [
      {
        question: "Which keyword is used in Java to inherit from a parent class?",
        options: ["implements", "inherits", "extends", "super"],
        correctIndex: 2,
        explanation: "Java uses the extends keyword for class inheritance.",
      },
    ],
    miniAssignment: "Design a BankAccount class in Java with deposit(), withdraw(), and insufficient-balance checks.",
    relatedTopicIds: ["python-basics", "c-cpp-fundamentals"],
  },

  // DATABASE
  {
    id: "sql-queries-joins",
    subjectId: "database",
    chapter: "SQL, Oracle SQL & MySQL",
    title: "SQL Tables, Queries & Joins",
    intro: "Query relational databases confidently using SELECT, WHERE, GROUP BY, and JOINs.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/sql/",
    objectives: [
      "Create normalized tables with PRIMARY KEY and FOREIGN KEY",
      "Filter and aggregate records with WHERE, GROUP BY, and HAVING",
      "Combine related tables using INNER JOIN and LEFT JOIN",
    ],
    explanation: [
      "Relational databases store data in structured tables linked by keys. SQL (Structured Query Language) is the universal standard used across Oracle SQL, MySQL, PostgreSQL, and SQLite.",
      "Understanding JOINs is essential for real-world reporting: INNER JOIN returns matching rows across tables, while LEFT JOIN preserves all rows from the left table even when no match exists.",
    ],
    terminology: [
      { term: "Primary Key", definition: "A column (or set of columns) that uniquely identifies every row in a table." },
      { term: "Foreign Key", definition: "A column that references the Primary Key of another table to enforce referential integrity." },
    ],
    steps: [
      "Define your tables with CREATE TABLE.",
      "Insert sample rows with INSERT INTO.",
      "Join tables on matching key columns in a SELECT query.",
    ],
    codeExample: {
      language: "sql",
      code: `CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, city TEXT);
CREATE TABLE enrollments (id INTEGER PRIMARY KEY, student_id INTEGER, course TEXT, fee INTEGER);

INSERT INTO students VALUES (1, 'Aarav', 'Delhi'), (2, 'Priya', 'Noida');
INSERT INTO enrollments VALUES (1, 1, 'Python', 5700), (2, 2, 'Data Analytics', 0);

SELECT s.name, e.course, e.fee
FROM students s
INNER JOIN enrollments e ON s.id = e.student_id;`,
      outputPreview: "Aarav | Python | 5700\nPriya | Data Analytics | 0",
    },
    exercises: [
      "Write a query to count how many students are enrolled per course.",
      "Use LEFT JOIN to list students even if they have no enrollment.",
    ],
    quiz: [
      {
        question: "Which SQL clause filters groups created by GROUP BY?",
        options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
        correctIndex: 1,
        explanation: "HAVING filters aggregated groups, whereas WHERE filters individual rows before grouping.",
      },
    ],
    miniAssignment: "Create an Orders and Customers schema and write 5 analytical SQL queries (total revenue, top customer, etc.).",
    relatedTopicIds: ["data-analytics-pandas"],
  },

  // DATA ANALYTICS
  {
    id: "data-analytics-pandas",
    subjectId: "data-analytics",
    chapter: "Python & Pandas",
    title: "Data Cleaning & Analysis with Pandas & NumPy",
    intro: "Transform raw CSV datasets into clean insights using Pandas DataFrames, NumPy, and Matplotlib.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/python/pandas/default.asp",
    objectives: [
      "Load and inspect tabular data with pandas.read_csv()",
      "Handle missing values and duplicate rows cleanly",
      "Group and summarize metrics with groupby()",
    ],
    explanation: [
      "In real-world Data Analytics, 70% of the work is cleaning and preparing data before visualization. Pandas provides DataFrames — fast, labeled 2D tables in Python — built on top of NumPy arrays.",
    ],
    terminology: [
      { term: "DataFrame", definition: "A 2-dimensional labeled data structure in Pandas with columns of potentially different types." },
      { term: "Aggregation", definition: "Summarizing multiple rows into single metrics like sum, mean, count, or max." },
    ],
    steps: [
      "Import pandas as pd and inspect df.info() and df.isna().sum().",
      "Clean missing values using fillna() or dropna().",
      "Summarize by category using df.groupby('category')['sales'].sum().",
    ],
    codeExample: {
      language: "python",
      code: `data = [
    {"dept": "IT", "sales": 12000},
    {"dept": "Accounts", "sales": 9500},
    {"dept": "IT", "sales": 15000},
]
totals = {}
for row in data:
    totals[row["dept"]] = totals.get(row["dept"], 0) + row["sales"]
print("Department Totals:", totals)`,
      outputPreview: "Department Totals: {'IT': 27000, 'Accounts': 9500}",
    },
    exercises: [
      "Calculate the average sales per department.",
      "Sort departments from highest to lowest total sales.",
    ],
    quiz: [
      {
        question: "Which Pandas method summarizes rows by a categorical column?",
        options: ["df.sort_values()", "df.groupby()", "df.merge()", "df.head()"],
        correctIndex: 1,
        explanation: "groupby() splits data into groups, applies an aggregation, and combines the results.",
      },
    ],
    miniAssignment: "Clean a 50-row sales spreadsheet and produce a summary table of monthly revenue by region.",
    relatedTopicIds: ["sql-queries-joins", "office-excel-pivots"],
  },

  // OFFICE PRODUCTIVITY
  {
    id: "office-excel-pivots",
    subjectId: "office",
    chapter: "MS Office & Excel",
    title: "Excel Lookup Functions & Pivot Tables",
    intro: "Turn raw spreadsheets into executive summaries with VLOOKUP, XLOOKUP, and Pivot Tables.",
    access: "public",
    objectives: [
      "Use VLOOKUP and IF formulas accurately with absolute references ($)",
      "Summarize thousands of rows in seconds using Pivot Tables",
      "Apply Conditional Formatting to highlight KPIs",
    ],
    explanation: [
      "Microsoft Excel is one of the most requested workplace skills across administration, finance, HR, and analytics. Knowing how to lock ranges with $ (e.g., $A$2:$D$100) prevents broken formulas when copying down columns.",
    ],
    terminology: [
      { term: "Pivot Table", definition: "An interactive Excel summary tool that groups, counts, and sums large tables without writing formulas." },
      { term: "Absolute Reference", definition: "A cell reference with $ signs ($A$1) that stays fixed when copied to other cells." },
    ],
    steps: [
      "Format your raw data as an Excel Table (Ctrl + T) with clean column headers.",
      "Insert -> PivotTable and drag Category to Rows and Amount to Values.",
      "Add Slicers for interactive one-click filtering.",
    ],
    exercises: [
      "Write an IF formula that labels scores >= 50 as 'Pass' and < 50 as 'Retry'.",
      "Build a Pivot Table showing total fee collection by course.",
    ],
    quiz: [
      {
        question: "What does the 4th argument FALSE (or 0) in VLOOKUP specify?",
        options: ["Approximate match", "Exact match", "Case-sensitive match", "Reverse lookup"],
        correctIndex: 1,
        explanation: "FALSE (or 0) tells VLOOKUP to find an exact match.",
      },
    ],
    miniAssignment: "Create a 20-row Student Fee & Attendance Tracker with SUMIF, COUNTIF, and a summary chart.",
    relatedTopicIds: ["data-analytics-pandas", "accounting-tally-gst"],
  },

  // ACCOUNTING
  {
    id: "accounting-tally-gst",
    subjectId: "accounting",
    chapter: "Tally Prime & GST",
    title: "Tally Prime Vouchers, Ledgers & GST Basics",
    intro: "Understand double-entry accounting, Tally Prime voucher types, and CGST/SGST/IGST invoicing.",
    access: "public",
    objectives: [
      "Distinguish Personal, Real, and Nominal accounts",
      "Select the right Tally voucher (F4 Contra, F5 Payment, F6 Receipt, F8 Sales, F9 Purchase)",
      "Apply CGST + SGST for intra-state and IGST for inter-state supplies",
    ],
    explanation: [
      "Every business transaction in Tally Prime is recorded through a Voucher affecting at least two Ledgers. Choosing the correct voucher key (F4–F9) keeps your Day Book, Trial Balance, and GST returns accurate.",
      "Under GST, sales within the same state split tax equally into CGST and SGST, whereas inter-state sales charge IGST.",
    ],
    terminology: [
      { term: "Contra Voucher (F4)", definition: "Used strictly for cash-to-bank, bank-to-cash, or bank-to-bank transfers." },
      { term: "Input Tax Credit (ITC)", definition: "GST paid on business purchases that can be offset against GST collected on sales." },
    ],
    steps: [
      "Create the Company in Tally Prime and enable GST under F11 Features.",
      "Create Party, Purchase/Sales, and Tax Ledgers (CGST, SGST, IGST).",
      "Record Sales (F8) and inspect GSTR-1 under Display More Reports -> GST Reports.",
    ],
    exercises: [
      "Identify which voucher key to use when depositing ₹10,000 cash into the bank.",
      "Calculate 18% GST split into CGST and SGST on a ₹20,000 intra-state invoice.",
    ],
    quiz: [
      {
        question: "Which Tally Prime shortcut key opens the Sales Voucher?",
        options: ["F4", "F5", "F8", "F9"],
        correctIndex: 2,
        explanation: "F8 is Sales, F9 is Purchase, F5 is Payment, F6 is Receipt, and F4 is Contra.",
      },
    ],
    miniAssignment: "Prepare a 5-transaction voucher sheet showing Debit, Credit, Voucher Type, and GST amount.",
    relatedTopicIds: ["office-excel-pivots"],
  },

  // GRAPHIC DESIGNING
  {
    id: "graphics-print-digital",
    subjectId: "graphics",
    chapter: "CorelDRAW, Photoshop, Illustrator & InDesign",
    title: "Vector vs Raster Design & Print Workflow",
    intro: "Know when to use CorelDRAW, Illustrator, Photoshop, or InDesign for logos, photos, and multi-page publications.",
    access: "public",
    objectives: [
      "Differentiate vector graphics (CDR/AI/SVG) from raster images (PSD/JPEG/PNG)",
      "Configure RGB for screens vs CMYK + 300 DPI + Bleed for print",
      "Choose the right tool for logos, photo retouching, and books/magazines",
    ],
    explanation: [
      "Vector tools (CorelDRAW and Adobe Illustrator) use mathematical paths so logos can scale to a billboard without losing sharpness. Raster tools (Adobe Photoshop) edit pixel-based photographs, background removals, and composites.",
      "Adobe InDesign specializes in multi-page editorial layouts like magazines, newspapers, books, and e-books.",
    ],
    terminology: [
      { term: "CMYK", definition: "Cyan, Magenta, Yellow, and Key (Black) — the four-ink color model used for physical printing." },
      { term: "Bleed", definition: "Extra artwork margin (typically 3mm) extending beyond the trim edge so printed pages have no white borders." },
    ],
    steps: [
      "Set document color mode to CMYK at 300 DPI for print, or RGB at 72–150 DPI for web.",
      "Design logos in CorelDRAW or Illustrator; edit photos in Photoshop.",
      "Assemble multi-page brochures or books in InDesign and export Print-Ready PDF.",
    ],
    exercises: [
      "List which software you would pick for: (a) Passport photo sheet, (b) 24-page magazine, (c) Company logo.",
    ],
    quiz: [
      {
        question: "Which color mode and resolution are standard for professional print design?",
        options: ["RGB at 72 DPI", "CMYK at 300 DPI", "Grayscale at 96 DPI", "HEX at 150 DPI"],
        correctIndex: 1,
        explanation: "Print presses use CMYK inks and require 300 DPI for crisp detail.",
      },
    ],
    miniAssignment: "Design a 1-page Institute Event Flyer specification sheet listing dimensions, bleed, color mode, and fonts.",
    relatedTopicIds: ["html-basics"],
  },
];

export function getTopicsBySubject(subjectId: string): HubTopic[] {
  return HUB_TOPICS.filter((t) => t.subjectId === subjectId);
}

export function getTopicById(topicId: string): HubTopic | undefined {
  return HUB_TOPICS.find((t) => t.id === topicId);
}
