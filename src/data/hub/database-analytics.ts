import type { HubTopic } from "../learning-hub";

export const DATABASE_ANALYTICS_TOPICS: HubTopic[] = [
  {
    id: "sql-queries-joins",
    subjectId: "database",
    chapter: "SQL, Oracle SQL & MySQL",
    title: "SQL Tables, Queries & Joins",
    intro: "Query relational databases confidently using CREATE TABLE, SELECT, WHERE, GROUP BY, and JOINs.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/sql/",
    objectives: [
      "Create relational tables with PRIMARY KEY and FOREIGN KEY",
      "Filter and aggregate records with WHERE, GROUP BY, and HAVING",
      "Combine tables using INNER JOIN and LEFT JOIN",
    ],
    explanation: [
      "SQL (Structured Query Language) is the standard language for Oracle SQL, MySQL, PostgreSQL, and SQLite. Data is organized into normalized tables linked by keys.",
      "INNER JOIN returns rows that match in both tables, while LEFT JOIN keeps all rows from the left table even when there is no matching row on the right.",
    ],
    terminology: [
      { term: "Primary Key", definition: "A column that uniquely identifies each row in a table." },
      { term: "Foreign Key", definition: "A column referencing the Primary Key of another table." },
    ],
    steps: [
      "Define tables with CREATE TABLE and appropriate data types.",
      "Insert records with INSERT INTO.",
      "Query across related tables using JOIN ... ON.",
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
      "Write a query to count enrollments per course using GROUP BY.",
      "Test LEFT JOIN after adding a student with no enrollment.",
    ],
    quiz: [
      {
        question: "Which SQL clause filters aggregated groups created by GROUP BY?",
        options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
        correctIndex: 1,
        explanation: "HAVING filters grouped results; WHERE filters individual rows before grouping.",
      },
    ],
    miniAssignment: "Create an Orders and Customers schema in the SQL Playground and write 5 analytical queries.",
    relatedTopicIds: ["sql-subqueries-views", "data-analytics-pandas"],
  },
  {
    id: "sql-subqueries-views",
    subjectId: "database",
    chapter: "Oracle SQL & MySQL",
    title: "SQL Aggregations, Subqueries & Views",
    intro: "Write nested subqueries, aggregate KPIs (COUNT, SUM, AVG), and reusable database Views.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/sql/sql_view.asp",
    objectives: [
      "Use aggregate functions SUM, AVG, MIN, MAX, and COUNT",
      "Write scalar and IN subqueries inside WHERE clauses",
      "Save complex queries as reusable VIEWs",
    ],
    explanation: [
      "Aggregate functions summarize multiple rows into single business metrics. Combining GROUP BY with HAVING lets you find top-performing categories or high-value customers.",
      "A View is a virtual table based on a SELECT query — ideal for giving analysts clean, pre-joined reporting tables.",
    ],
    terminology: [
      { term: "Subquery", definition: "A SELECT query nested inside another SQL statement." },
      { term: "View", definition: "A saved virtual table created with CREATE VIEW." },
    ],
    steps: [
      "Use COUNT(*) and SUM(amount) with GROUP BY.",
      "Wrap a nested SELECT inside parentheses for subqueries.",
      "Use CREATE VIEW view_name AS SELECT ... to save a report.",
    ],
    codeExample: {
      language: "sql",
      code: `CREATE TABLE fees (student TEXT, course TEXT, amount INTEGER);
INSERT INTO fees VALUES ('Aarav', 'Python', 5700), ('Neha', 'Python', 5700), ('Rohan', 'SQL', 3600);

SELECT course, COUNT(*) AS students, SUM(amount) AS total_fee
FROM fees
GROUP BY course
HAVING SUM(amount) > 4000;`,
      outputPreview: "Python | 2 | 11400",
    },
    exercises: [
      "Find the course with the highest average fee.",
      "Create a VIEW called python_students.",
    ],
    quiz: [
      {
        question: "Which SQL keyword creates a reusable virtual table?",
        options: ["CREATE TABLE", "CREATE VIEW", "CREATE INDEX", "CREATE ALIAS"],
        correctIndex: 1,
        explanation: "CREATE VIEW defines a virtual table backed by a SELECT query.",
      },
    ],
    miniAssignment: "Build a Student Marks SQL database and write a query finding students scoring above the class average.",
    relatedTopicIds: ["sql-queries-joins", "data-analytics-pandas"],
  },
  {
    id: "data-analytics-pandas",
    subjectId: "data-analytics",
    chapter: "Python, Pandas & NumPy",
    title: "Data Cleaning & Analysis with Pandas & NumPy",
    intro: "Clean raw datasets and compute grouped insights using Python, NumPy arrays, and Pandas DataFrames.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/python/pandas/default.asp",
    objectives: [
      "Load CSV/Excel tables with pandas.read_csv()",
      "Detect and handle missing values and duplicates",
      "Summarize metrics with groupby()",
    ],
    explanation: [
      "Data cleaning is the most critical phase of Data Analytics. Pandas DataFrames provide labeled rows and columns built on high-speed NumPy arrays.",
      "Using df.isna().sum(), df.fillna(), df.drop_duplicates(), and df.groupby(), analysts transform messy raw spreadsheets into reliable business summaries.",
    ],
    terminology: [
      { term: "DataFrame", definition: "A 2D labeled tabular data structure in Pandas." },
      { term: "NumPy Array", definition: "A fast, homogeneous multi-dimensional numerical array in Python." },
    ],
    steps: [
      "Inspect your dataset with df.head(), df.info(), and df.describe().",
      "Clean missing values and standardize text casing/dates.",
      "Aggregate by category using groupby().",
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
      "Compute the average sales per department.",
      "Sort departments from highest to lowest total sales.",
    ],
    quiz: [
      {
        question: "Which Pandas method groups rows by a column for aggregation?",
        options: ["df.sort_values()", "df.groupby()", "df.merge()", "df.head()"],
        correctIndex: 1,
        explanation: "groupby() splits rows into groups and applies summary functions like sum() or mean().",
      },
    ],
    miniAssignment: "Write a Python script that cleans a list of messy sales records (removing None values) and prints total revenue.",
    relatedTopicIds: ["data-analytics-viz", "sql-queries-joins"],
  },
  {
    id: "data-analytics-viz",
    subjectId: "data-analytics",
    chapter: "Data Visualization & Power BI",
    title: "Data Visualization: Matplotlib, Seaborn & Power BI",
    intro: "Choose the right chart for every business question and build executive dashboards.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/python/matplotlib_intro.asp",
    objectives: [
      "Select Bar, Line, Scatter, and Histogram charts appropriately",
      "Label axes, titles, and legends clearly",
      "Understand Power BI data modeling and interactive slicers",
    ],
    explanation: [
      "A great chart answers a question at a glance: use Line charts for trends over time, Bar charts for category comparisons, Histograms for distributions, and Scatter plots for correlations.",
      "In Power BI, connecting clean tables through relationships lets you build interactive executive dashboards with KPI cards and slicers.",
    ],
    terminology: [
      { term: "KPI Card", definition: "A focused visual displaying a single key metric such as Total Revenue or Growth %." },
      { term: "Slicer", definition: "An on-canvas filter allowing users to slice dashboard charts by date or category." },
    ],
    steps: [
      "Define the business question before picking a chart type.",
      "Keep colors consistent and avoid 3D or cluttered pie charts.",
      "Verify totals against source SQL/Excel tables.",
    ],
    exercises: [
      "Identify which chart best shows: (a) Monthly revenue trend, (b) Sales by city, (c) Age distribution.",
    ],
    quiz: [
      {
        question: "Which chart type is best suited for showing a continuous trend over months?",
        options: ["Pie chart", "Line chart", "Scatter plot", "Treemap"],
        correctIndex: 1,
        explanation: "Line charts clearly show increases, decreases, and seasonality over time.",
      },
    ],
    miniAssignment: "Design a 4-KPI Dashboard wireframe for a Training Institute (Admissions, Revenue, Course Mix, Completion %).",
    relatedTopicIds: ["data-analytics-pandas", "office-excel-pivots"],
  },
];
