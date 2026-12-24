import type { HubTopic } from "../learning-hub";

export const DATABASE_ANALYTICS_TOPICS: HubTopic[] = [
  {
    id: "sql-queries-joins",
    subjectId: "database",
    chapter: "SQL, Oracle SQL & MySQL",
    title: "SQL Tables, Queries & Joins",
    intro: "Query relational databases confidently using CREATE TABLE, SELECT, WHERE, GROUP BY, and JOINs.",
    access: "public",
    objectives: [
      "Create normalized tables with PRIMARY KEY and FOREIGN KEY",
      "Filter and aggregate records with WHERE, GROUP BY, and HAVING",
      "Combine tables using INNER JOIN and LEFT JOIN",
    ],
    explanation: [
      "SQL (Structured Query Language) is the universal standard across Oracle SQL, MySQL, PostgreSQL, and SQLite. Relational databases organize data into tables linked by keys.",
      "INNER JOIN returns rows matching in both tables, while LEFT JOIN keeps all rows from the left table even when no match exists on the right.",
    ],
    terminology: [
      { term: "Primary Key", definition: "A column that uniquely identifies each row in a table." },
      { term: "Foreign Key", definition: "A column referencing the Primary Key of another table." },
    ],
    steps: [
      "Define tables with CREATE TABLE and constraints.",
      "Insert records with INSERT INTO.",
      "Join related tables using JOIN ... ON.",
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
    title: "SQL Aggregations, Subqueries, Views & Transactions",
    intro: "Write nested subqueries, aggregate KPIs (COUNT, SUM, AVG), reusable Views, and ACID transactions.",
    access: "public",
    objectives: [
      "Use aggregate functions SUM, AVG, MIN, MAX, and COUNT",
      "Write scalar and IN subqueries inside WHERE clauses",
      "Create VIEWs and understand COMMIT / ROLLBACK transactions",
    ],
    explanation: [
      "Aggregate functions summarize rows into KPIs. A View is a saved virtual table backed by a SELECT query, ideal for clean reporting.",
      "Transactions (BEGIN, COMMIT, ROLLBACK) guarantee that multi-step database updates either succeed completely or roll back cleanly.",
    ],
    terminology: [
      { term: "Subquery", definition: "A SELECT query nested inside another SQL statement." },
      { term: "View", definition: "A saved virtual table created with CREATE VIEW." },
    ],
    steps: [
      "Use COUNT(*) and SUM(amount) with GROUP BY.",
      "Wrap a nested SELECT inside parentheses for subqueries.",
      "Use CREATE VIEW view_name AS SELECT ... to save reports.",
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
        question: "Which SQL command permanently saves changes made in a transaction?",
        options: ["SAVE", "COMMIT", "ROLLBACK", "GRANT"],
        correctIndex: 1,
        explanation: "COMMIT persists all changes in the current transaction; ROLLBACK undoes them.",
      },
    ],
    miniAssignment: "Build a Student Marks SQL database and query students scoring above the class average.",
    relatedTopicIds: ["sql-queries-joins", "data-analytics-pandas"],
  },
  {
    id: "numpy-fundamentals",
    subjectId: "data-analytics",
    chapter: "NumPy",
    title: "NumPy Arrays, Indexing, Vectorization & Statistics",
    intro: "Perform fast numerical computing in Python with NumPy N-dimensional arrays, slicing, and broadcasting.",
    access: "public",
    objectives: [
      "Create 1D and 2D arrays with np.array(), np.zeros(), np.arange(), and np.linspace()",
      "Inspect array shape, dtype, and ndim",
      "Apply vectorized math, broadcasting, and statistics (mean, std, sum)",
    ],
    explanation: [
      "NumPy (Numerical Python) is the foundation of Python data science, Pandas, and TensorFlow. Unlike Python lists, NumPy ndarrays store homogeneous data in contiguous memory, making math operations 10x–100x faster.",
      "Vectorization lets you add, multiply, or filter entire arrays in a single expression (e.g., scores * 1.1) without writing slow Python for-loops.",
    ],
    terminology: [
      { term: "ndarray", definition: "NumPy's N-dimensional homogeneous array object." },
      { term: "Broadcasting", definition: "NumPy's rule for performing element-wise operations between arrays of different shapes." },
    ],
    steps: [
      "Import NumPy using the standard alias: import numpy as np.",
      "Check dimensions with arr.shape and arr.dtype.",
      "Use boolean masks like arr[arr >= 75] for fast filtering.",
    ],
    codeExample: {
      language: "python",
      code: `# Vectorized statistics (NumPy-style & pure Python compatible)
scores = [72, 85, 91, 64, 88]
# With NumPy: arr = np.array(scores); print(arr.mean(), arr.max())
mean_score = sum(scores) / len(scores)
curved = [min(100, s + 5) for s in scores]
print("Original:", scores)
print("Mean:", mean_score, "| Curved (+5):", curved)`,
      outputPreview: "Original: [72, 85, 91, 64, 88]\nMean: 80.0 | Curved (+5): [77, 90, 96, 69, 93]",
    },
    exercises: [
      "Given a 2D matrix of 3 students × 3 subjects, compute row-wise averages (axis=1).",
      "Create an array of even numbers from 2 to 20 using np.arange(2, 21, 2).",
    ],
    quiz: [
      {
        question: "Which NumPy attribute returns the dimensions (rows, columns) of an array?",
        options: ["arr.size", "arr.shape", "arr.len", "arr.type"],
        correctIndex: 1,
        explanation: "arr.shape returns a tuple representing the size along each dimension.",
      },
    ],
    miniAssignment: "Write a NumPy script that normalizes a dataset of marks between 0 and 1 using (x - min) / (max - min).",
    relatedTopicIds: ["data-analytics-pandas", "tensorflow-deep-learning"],
  },
  {
    id: "data-analytics-pandas",
    subjectId: "data-analytics",
    chapter: "Pandas & Data Cleaning",
    title: "Pandas Series, DataFrames, Cleaning & GroupBy",
    intro: "Clean raw CSV/Excel datasets and compute grouped insights using Pandas DataFrames.",
    access: "public",
    objectives: [
      "Load CSV/Excel tables with pd.read_csv()",
      "Detect and handle missing values (isna, fillna, dropna) and duplicates",
      "Filter rows and summarize KPIs with groupby()",
    ],
    explanation: [
      "Pandas provides two core structures: Series (1D labeled column) and DataFrame (2D labeled table). Together with NumPy, Pandas handles data cleaning, merging, reshaping, and aggregation.",
      "Using df.isna().sum(), df.fillna(), df.drop_duplicates(), and df.groupby(), analysts turn messy raw spreadsheets into reliable business summaries.",
    ],
    terminology: [
      { term: "DataFrame", definition: "A 2D labeled tabular data structure in Pandas with heterogeneous columns." },
      { term: "GroupBy", definition: "Split-apply-combine operation to aggregate metrics per category." },
    ],
    steps: [
      "Inspect datasets with df.head(), df.info(), and df.describe().",
      "Clean missing values and standardize date/string columns.",
      "Aggregate metrics using df.groupby('category')['sales'].sum().",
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
    relatedTopicIds: ["numpy-fundamentals", "tensorflow-deep-learning"],
  },
  {
    id: "tensorflow-deep-learning",
    subjectId: "data-analytics",
    chapter: "TensorFlow & AI",
    title: "TensorFlow Tensors, Keras Sequential Models & Training",
    intro: "Understand how TensorFlow & Keras build, compile, train, and evaluate neural networks on tensors.",
    access: "public",
    objectives: [
      "Understand Tensors (scalars, vectors, matrices) and tf.constant / tf.Variable",
      "Build a neural network with tf.keras.Sequential and Dense layers",
      "Configure optimizer, loss function, and metrics in model.compile() and model.fit()",
    ],
    explanation: [
      "TensorFlow is an end-to-end open-source machine learning platform. At its core are Tensors — multi-dimensional arrays similar to NumPy arrays that can run on CPUs, GPUs, and TPUs.",
      "Using TensorFlow's high-level Keras API (tf.keras), you stack layers inside a Sequential model, compile it with an optimizer (like 'adam') and loss function, and train it with model.fit(X_train, y_train, epochs=10).",
    ],
    terminology: [
      { term: "Tensor", definition: "A generalized N-dimensional array used as the fundamental data unit in TensorFlow." },
      { term: "Epoch", definition: "One complete pass of the entire training dataset through the neural network." },
      { term: "Activation Function", definition: "Non-linear function (such as ReLU or Softmax) applied to a neuron's output." },
    ],
    steps: [
      "Prepare and normalize input features (NumPy arrays) and split into train/test sets.",
      "Define layers with tf.keras.Sequential([Dense(64, activation='relu'), Dense(1)]).",
      "Compile with optimizer='adam', train with model.fit(), and evaluate on unseen test data.",
    ],
    codeExample: {
      language: "python",
      code: `# TensorFlow / Keras Neural Network Blueprint
# import tensorflow as tf
# model = tf.keras.Sequential([
#     tf.keras.layers.Dense(16, activation="relu", input_shape=(4,)),
#     tf.keras.layers.Dense(8, activation="relu"),
#     tf.keras.layers.Dense(1, activation="sigmoid")
# ])
# model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
# model.fit(X_train, y_train, epochs=10, batch_size=32)

# Simple single-neuron forward pass demonstration in pure Python:
inputs = [0.8, 0.5, 0.9]
weights = [0.4, 0.3, 0.6]
bias = 0.1
z = sum(x * w for x, w in zip(inputs, weights)) + bias
output = max(0.0, z)  # ReLU activation
print(f"Weighted Sum (z): {z:.2f} | ReLU Output: {output:.2f}")`,
      outputPreview: "Weighted Sum (z): 1.11 | ReLU Output: 1.11",
    },
    exercises: [
      "Change one input to -2.0 and observe how ReLU clamps negative outputs to 0.",
      "List the 3 steps of the Keras workflow: Build -> Compile -> Fit.",
    ],
    quiz: [
      {
        question: "In TensorFlow/Keras, which method configures the optimizer, loss, and metrics?",
        options: ["model.fit()", "model.compile()", "model.predict()", "model.evaluate()"],
        correctIndex: 1,
        explanation: "model.compile() sets the optimizer, loss function, and evaluation metrics before training.",
      },
    ],
    miniAssignment: "Trace a 2-input neuron with weights [0.5, -0.3], bias 0.2, and ReLU activation for inputs [1.0, 2.0].",
    relatedTopicIds: ["numpy-fundamentals", "data-analytics-viz"],
  },
  {
    id: "data-analytics-viz",
    subjectId: "data-analytics",
    chapter: "Data Visualization & Power BI",
    title: "Data Visualization: Matplotlib, Seaborn & Power BI",
    intro: "Choose the right chart for every business question and build interactive executive dashboards.",
    access: "public",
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
      { term: "KPI Card", definition: "A focused visual displaying a single key metric such as Total Revenue." },
      { term: "Slicer", definition: "An on-canvas filter allowing users to slice dashboard charts by date or category." },
    ],
    steps: [
      "Define the business question before picking a chart type.",
      "Keep colors consistent and avoid cluttered 3D charts.",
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
