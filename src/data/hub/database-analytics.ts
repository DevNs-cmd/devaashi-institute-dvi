import type { HubTopic } from "../learning-hub";

export const DATABASE_ANALYTICS_TOPICS: HubTopic[] = [
  // ================= SQL (L1, L2, L3) =================
  {
    id: "sql-level-1",
    subjectId: "database",
    languageName: "SQL",
    level: "Level 1: Beginner",
    chapter: "Chapter 1: SQL Tables & SELECT",
    title: "SQL L1: Tables, Constraints, INSERT, SELECT & WHERE",
    intro: "Create your first relational tables and query rows using SELECT, WHERE, and ORDER BY.",
    access: "public",
    objectives: [
      "Create tables with PRIMARY KEY, NOT NULL, and UNIQUE constraints",
      "Insert, update, and delete rows safely",
      "Filter and sort rows with WHERE and ORDER BY",
    ],
    explanation: [
      "SQL (Structured Query Language) is the universal language for Oracle SQL, MySQL, PostgreSQL, and SQLite. Every table stores structured rows with typed columns.",
    ],
    terminology: [
      { term: "PRIMARY KEY", definition: "Uniquely identifies each row in a table." },
      { term: "WHERE", definition: "Filters rows matching a condition." },
    ],
    steps: ["Always specify a WHERE clause on UPDATE and DELETE.", "Use ORDER BY col DESC for descending order."],
    codeExample: {
      language: "sql",
      code: `CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT NOT NULL, fee INTEGER);
INSERT INTO courses VALUES (1, 'HTML/CSS', 2400), (2, 'Python', 5700), (3, 'SQL', 3600);
SELECT title, fee FROM courses WHERE fee < 5000 ORDER BY fee ASC;`,
      outputPreview: "HTML/CSS | 2400\nSQL | 3600",
    },
    exercises: ["Insert a 4th course 'Java' with fee 5000 and query courses >= 3500."],
    quiz: [
      {
        question: "Which SQL clause sorts query results?",
        options: ["GROUP BY", "WHERE", "ORDER BY", "HAVING"],
        correctIndex: 2,
        explanation: "ORDER BY sorts rows ascending (ASC) or descending (DESC).",
      },
    ],
    miniAssignment: "Create a Students table and write 3 SELECT queries with WHERE and ORDER BY.",
    relatedTopicIds: ["sql-queries-joins", "sql-subqueries-views"],
  },
  {
    id: "sql-queries-joins",
    subjectId: "database",
    languageName: "SQL",
    level: "Level 2: Intermediate",
    chapter: "Chapter 2: SQL Joins & GROUP BY",
    title: "SQL L2: Aggregations, GROUP BY & Relational Joins",
    intro: "Summarize data with COUNT/SUM/AVG and combine related tables using INNER JOIN and LEFT JOIN.",
    access: "public",
    objectives: [
      "Group rows and filter aggregates with GROUP BY and HAVING",
      "Link tables with FOREIGN KEY relationships",
      "Combine tables using INNER JOIN and LEFT JOIN",
    ],
    explanation: [
      "INNER JOIN returns matching rows across both tables, while LEFT JOIN preserves every row from the left table even when no match exists on the right.",
    ],
    terminology: [
      { term: "FOREIGN KEY", definition: "Column referencing a PRIMARY KEY in another table." },
      { term: "HAVING", definition: "Filters aggregated groups created by GROUP BY." },
    ],
    steps: ["Join on matching key columns (e.g., s.id = e.student_id)."],
    codeExample: {
      language: "sql",
      code: `CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE enrollments (id INTEGER PRIMARY KEY, student_id INTEGER, course TEXT);
INSERT INTO students VALUES (1, 'Aarav'), (2, 'Priya');
INSERT INTO enrollments VALUES (1, 1, 'Python'), (2, 2, 'Data Analytics');
SELECT s.name, e.course FROM students s INNER JOIN enrollments e ON s.id = e.student_id;`,
      outputPreview: "Aarav | Python\nPriya | Data Analytics",
    },
    exercises: ["Add a 3rd student with no enrollment and compare INNER JOIN vs LEFT JOIN."],
    quiz: [
      {
        question: "Which clause filters groups created by GROUP BY?",
        options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
        correctIndex: 1,
        explanation: "HAVING filters grouped aggregates.",
      },
    ],
    miniAssignment: "Create Orders & Customers tables and compute total spend per customer.",
    relatedTopicIds: ["sql-level-1", "sql-subqueries-views"],
  },
  {
    id: "sql-subqueries-views",
    subjectId: "database",
    languageName: "SQL",
    level: "Level 3: Advanced",
    chapter: "Chapter 3: SQL Subqueries, Views & ACID",
    title: "SQL L3: Subqueries, CTEs, Views & Transactions",
    intro: "Write nested subqueries, Common Table Expressions (WITH), reusable Views, and ACID transactions.",
    access: "public",
    objectives: [
      "Write nested subqueries and CTEs (WITH ... AS)",
      "Create reusable reporting VIEWs",
      "Use BEGIN, COMMIT, and ROLLBACK transactions",
    ],
    explanation: [
      "Subqueries and CTEs break complex analytical queries into readable steps. Views save complex joins as virtual tables.",
    ],
    terminology: [
      { term: "CTE", definition: "Common Table Expression defined with WITH temp AS (...)." },
      { term: "COMMIT / ROLLBACK", definition: "Persist or undo changes inside an ACID transaction." },
    ],
    steps: ["Use CTEs for multi-step reporting queries.", "Create Views for recurring reports."],
    codeExample: {
      language: "sql",
      code: `CREATE TABLE fees (student TEXT, course TEXT, amount INTEGER);
INSERT INTO fees VALUES ('Aarav', 'Python', 5700), ('Neha', 'Python', 5700), ('Rohan', 'SQL', 3600);
SELECT student, amount FROM fees WHERE amount > (SELECT AVG(amount) FROM fees);`,
      outputPreview: "Aarav | 5700\nNeha | 5700",
    },
    exercises: ["Create a VIEW named high_fee_students."],
    quiz: [
      {
        question: "Which SQL command permanently saves transaction changes?",
        options: ["SAVE", "COMMIT", "ROLLBACK", "GRANT"],
        correctIndex: 1,
        explanation: "COMMIT persists transaction changes.",
      },
    ],
    miniAssignment: "Write a CTE-based SQL report ranking courses by total revenue.",
    relatedTopicIds: ["sql-queries-joins", "numpy-level-1"],
  },

  // ================= NUMPY (L1, L2, L3) =================
  {
    id: "numpy-level-1",
    subjectId: "data-analytics",
    languageName: "NumPy",
    level: "Level 1: Beginner",
    chapter: "Chapter 1: NumPy Arrays & Shapes",
    title: "NumPy L1: ndarrays, Shapes, Data Types & Generators",
    intro: "Create fast multi-dimensional NumPy arrays and inspect shape, ndim, and dtype.",
    access: "public",
    objectives: [
      "Create arrays with np.array(), np.zeros(), np.ones(), and np.arange()",
      "Inspect arr.shape, arr.ndim, arr.size, and arr.dtype",
      "Understand why NumPy is faster than Python lists",
    ],
    explanation: [
      "NumPy stores homogeneous numerical data in contiguous memory blocks, enabling C-speed vectorized operations in Python.",
      "Unlike Python lists that store pointers to scattered objects, a NumPy ndarray packs numbers tightly in RAM. This lets CPUs process thousands of elements in a single vectorized instruction.",
      "Understanding arr.shape (dimensions), arr.ndim (number of axes), and arr.dtype (int64, float32) is essential before feeding data into Pandas or TensorFlow.",
    ],
    commonMistakes: [
      "Confusing arr.shape (tuple of dimensions) with arr.size (total element count).",
      "Mixing strings and numbers inside one NumPy array, which forces every element to become text.",
    ],
    terminology: [
      { term: "ndarray", definition: "NumPy's N-dimensional array object." },
      { term: "shape", definition: "Tuple showing the size of each dimension (rows, cols)." },
    ],
    steps: ["Import as import numpy as np.", "Check arr.shape before matrix math."],
    codeExample: {
      language: "python",
      code: `# NumPy Level 1 Concepts (runnable in Python sandbox)
# import numpy as np
# arr = np.arange(1, 7).reshape(2, 3)
arr_2d = [[1, 2, 3], [4, 5, 6]]
print("2x3 Matrix:", arr_2d)
print("Rows:", len(arr_2d), "Cols:", len(arr_2d[0]))`,
      outputPreview: "2x3 Matrix: [[1, 2, 3], [4, 5, 6]]\nRows: 2 Cols: 3",
    },
    exercises: ["Write what np.arange(0, 20, 5) produces."],
    quiz: [
      {
        question: "Which attribute returns the dimensions (rows, columns) of a NumPy array?",
        options: ["arr.len", "arr.shape", "arr.dims", "arr.count"],
        correctIndex: 1,
        explanation: "arr.shape returns a tuple of dimension sizes.",
      },
    ],
    miniAssignment: "Design a 3x3 identity matrix and explain its shape and dtype.",
    relatedTopicIds: ["numpy-fundamentals", "numpy-level-3"],
  },
  {
    id: "numpy-fundamentals",
    subjectId: "data-analytics",
    languageName: "NumPy",
    level: "Level 2: Intermediate",
    chapter: "Chapter 2: NumPy Indexing & Masks",
    title: "NumPy L2: Indexing, Slicing, Boolean Masks & Reshaping",
    intro: "Slice 1D/2D arrays, filter values with boolean masks, and reshape dimensions cleanly.",
    access: "public",
    objectives: [
      "Slice rows and columns using arr[row_slice, col_slice]",
      "Filter elements with boolean conditions like arr[arr >= 75]",
      "Reshape arrays with .reshape() and .flatten()",
    ],
    explanation: [
      "Boolean masking lets you select all values meeting a condition in one readable expression without writing loops.",
    ],
    terminology: [
      { term: "Boolean Mask", definition: "True/False array used to filter matching elements." },
      { term: "Slicing", definition: "Selecting sub-ranges using start:stop:step." },
    ],
    steps: ["Use arr[:, 0] to extract the first column of a 2D matrix."],
    codeExample: {
      language: "python",
      code: `scores = [72, 85, 91, 64, 88]
# NumPy equivalent: arr[arr >= 80]
distinction = [s for s in scores if s >= 80]
print("Scores >= 80:", distinction)`,
      outputPreview: "Scores >= 80: [85, 91, 88]",
    },
    exercises: ["Filter scores between 70 and 90 inclusive."],
    quiz: [
      {
        question: "In a 2D NumPy array arr, what does arr[:, 1] select?",
        options: ["Row 1", "Column 1 across all rows", "Only element (1,1)", "Last row"],
        correctIndex: 1,
        explanation: ": selects all rows, and 1 selects column index 1.",
      },
    ],
    miniAssignment: "Filter a list of 10 temperatures above 30°C and compute their average.",
    relatedTopicIds: ["numpy-level-1", "numpy-level-3"],
  },
  {
    id: "numpy-level-3",
    subjectId: "data-analytics",
    languageName: "NumPy",
    level: "Level 3: Advanced",
    chapter: "Chapter 3: NumPy Broadcasting & Stats",
    title: "NumPy L3: Vectorization, Broadcasting & Axis Aggregations",
    intro: "Perform high-speed vectorized math, broadcasting across shapes, and axis-wise statistics.",
    access: "public",
    objectives: [
      "Understand broadcasting rules between 2D and 1D arrays",
      "Compute axis=0 (column) and axis=1 (row) sums and means",
      "Normalize datasets using min-max scaling and z-scores",
    ],
    explanation: [
      "Broadcasting automatically stretches smaller arrays across compatible dimensions during arithmetic, powering fast feature normalization in ML pipelines.",
    ],
    terminology: [
      { term: "Broadcasting", definition: "Automatic shape alignment during element-wise arithmetic." },
      { term: "axis=0 / axis=1", definition: "axis=0 operates down columns; axis=1 operates across rows." },
    ],
    steps: ["Normalize features before feeding them into TensorFlow or ML models."],
    codeExample: {
      language: "python",
      code: `values = [10, 20, 30, 40, 50]
vmin, vmax = min(values), max(values)
normalized = [(v - vmin) / (vmax - vmin) for v in values]
print("Min-Max Normalized:", normalized)`,
      outputPreview: "Min-Max Normalized: [0.0, 0.25, 0.5, 0.75, 1.0]",
    },
    exercises: ["Compute z-score normalization: (x - mean) / std."],
    quiz: [
      {
        question: "In NumPy, what does arr.sum(axis=0) compute for a 2D matrix?",
        options: ["Sum of each row", "Sum of each column", "Total scalar sum", "Diagonal sum"],
        correctIndex: 1,
        explanation: "axis=0 collapses rows, returning column sums.",
      },
    ],
    miniAssignment: "Implement min-max normalization on a 2D table of student marks.",
    relatedTopicIds: ["numpy-fundamentals", "pandas-level-1"],
  },

  // ================= PANDAS (L1, L2, L3) =================
  {
    id: "pandas-level-1",
    subjectId: "data-analytics",
    languageName: "Pandas",
    level: "Level 1: Beginner",
    chapter: "Chapter 4: Pandas Series & DataFrames",
    title: "Pandas L1: Series, DataFrames & CSV Inspection",
    intro: "Load tabular datasets into Pandas DataFrames and inspect columns, types, and summary stats.",
    access: "public",
    objectives: [
      "Create Series and DataFrames from Python dicts/lists",
      "Read CSV files with pd.read_csv()",
      "Inspect data with .head(), .info(), and .describe()",
    ],
    explanation: [
      "A Pandas DataFrame is a 2D labeled spreadsheet in Python where each column is a Series.",
    ],
    terminology: [
      { term: "Series", definition: "1D labeled column in Pandas." },
      { term: "DataFrame", definition: "2D labeled table of rows and columns." },
    ],
    steps: ["Import as import pandas as pd.", "Always run df.info() first to spot missing values or wrong types."],
    codeExample: {
      language: "python",
      code: `records = [
    {"student": "Aarav", "course": "Python", "score": 88},
    {"student": "Priya", "course": "SQL", "score": 94},
]
for r in records:
    print(r["student"], "->", r["course"], r["score"])`,
      outputPreview: "Aarav -> Python 88\nPriya -> SQL 94",
    },
    exercises: ["List what df.shape and df.columns return for a 100-row, 5-column CSV."],
    quiz: [
      {
        question: "Which Pandas method displays summary statistics (mean, min, max) for numeric columns?",
        options: ["df.info()", "df.describe()", "df.head()", "df.dtypes"],
        correctIndex: 1,
        explanation: "df.describe() computes count, mean, std, min, quartiles, and max.",
      },
    ],
    miniAssignment: "Design a 5-row Student DataFrame schema with 4 columns.",
    relatedTopicIds: ["data-analytics-pandas", "pandas-level-3"],
  },
  {
    id: "data-analytics-pandas",
    subjectId: "data-analytics",
    languageName: "Pandas",
    level: "Level 2: Intermediate",
    chapter: "Chapter 5: Pandas Data Cleaning",
    title: "Pandas L2: Data Cleaning, Missing Values & Filtering",
    intro: "Clean messy real-world datasets by handling NaNs, removing duplicates, and filtering rows.",
    access: "public",
    objectives: [
      "Detect missing values with df.isna().sum()",
      "Impute or drop NaNs using fillna() and dropna()",
      "Filter rows with boolean conditions and .loc[]",
    ],
    explanation: [
      "70% of real-world analytics is data cleaning. Handling missing values and duplicate rows ensures accurate reports.",
    ],
    terminology: [
      { term: "NaN", definition: "Not a Number — Pandas marker for missing values." },
      { term: ".loc[]", definition: "Label-based row and column selection." },
    ],
    steps: ["Check duplicates with df.duplicated().sum().", "Standardize text columns with .str.strip().str.title()."],
    codeExample: {
      language: "python",
      code: `raw_sales = [1200, None, 1500, None, 1800]
clean_sales = [x for x in raw_sales if x is not None]
avg = sum(clean_sales) / len(clean_sales)
filled = [x if x is not None else avg for x in raw_sales]
print("Cleaned & Mean-Imputed:", filled)`,
      outputPreview: "Cleaned & Mean-Imputed: [1200, 1500.0, 1500, 1500.0, 1800]",
    },
    exercises: ["Replace None values with 0 instead of the mean."],
    quiz: [
      {
        question: "Which Pandas method removes duplicate rows?",
        options: ["df.unique()", "df.drop_duplicates()", "df.clean()", "df.distinct()"],
        correctIndex: 1,
        explanation: "df.drop_duplicates() removes duplicate rows.",
      },
    ],
    miniAssignment: "Write a Python cleaning script that strips whitespace and removes None entries.",
    relatedTopicIds: ["pandas-level-1", "pandas-level-3"],
  },
  {
    id: "pandas-level-3",
    subjectId: "data-analytics",
    languageName: "Pandas",
    level: "Level 3: Advanced",
    chapter: "Chapter 6: Pandas GroupBy & Merging",
    title: "Pandas L3: GroupBy Aggregations, Merging & Pivot Tables",
    intro: "Aggregate business KPIs with groupby(), join tables with pd.merge(), and build Pivot Tables.",
    access: "public",
    objectives: [
      "Summarize metrics per category using groupby().agg()",
      "Join DataFrames with pd.merge(..., how='inner'|'left')",
      "Reshape tables with pd.pivot_table()",
    ],
    explanation: [
      "GroupBy and Merge bring SQL-style relational power directly into Python DataFrames.",
    ],
    terminology: [
      { term: "pd.merge()", definition: "Combines two DataFrames on a shared key column." },
      { term: "pivot_table()", definition: "Creates Excel-style cross-tabulated summaries." },
    ],
    steps: ["Use .groupby('dept')['sales'].agg(['sum', 'mean', 'count'])."],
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
    exercises: ["Compute both total and average sales per department."],
    quiz: [
      {
        question: "Which Pandas method summarizes rows by a categorical column?",
        options: ["df.sort_values()", "df.groupby()", "df.head()", "df.isna()"],
        correctIndex: 1,
        explanation: "groupby() aggregates rows by category.",
      },
    ],
    miniAssignment: "Summarize a multi-department sales dataset by region and quarter.",
    relatedTopicIds: ["data-analytics-pandas", "tensorflow-level-1"],
  },

  // ================= TENSORFLOW (L1, L2, L3) =================
  {
    id: "tensorflow-level-1",
    subjectId: "data-analytics",
    languageName: "TensorFlow",
    level: "Level 1: Beginner",
    chapter: "Chapter 7: TensorFlow Tensors",
    title: "TensorFlow L1: Tensors, Shapes & Tensor Operations",
    intro: "Understand Tensors — the multi-dimensional building blocks of TensorFlow deep learning.",
    access: "public",
    objectives: [
      "Distinguish scalars (0D), vectors (1D), matrices (2D), and higher-rank Tensors",
      "Create tf.constant() and trainable tf.Variable() tensors",
      "Inspect tensor.shape and tensor.dtype",
    ],
    explanation: [
      "TensorFlow represents all data and weights as Tensors. Unlike tf.constant (immutable), tf.Variable stores model weights updated during training.",
      "A 0D tensor is a single number (scalar), a 1D tensor is a vector, a 2D tensor is a matrix (rows × features), and a 3D/4D tensor represents sequences or image batches (batch × height × width × channels).",
      "Because TensorFlow tensors mirror NumPy array semantics, converting between np.array and tf.Tensor is seamless.",
    ],
    commonMistakes: [
      "Passing mismatched tensor shapes into matrix multiplication or Dense layers.",
      "Forgetting to cast integer pixel values (0–255) to float32 (0.0–1.0) before training.",
    ],
    terminology: [
      { term: "Tensor", definition: "Multi-dimensional array supporting CPU/GPU acceleration." },
      { term: "Rank", definition: "Number of dimensions of a tensor (0D scalar, 1D vector, 2D matrix)." },
    ],
    steps: ["Import as import tensorflow as tf.", "Convert NumPy arrays to tensors seamlessly."],
    codeExample: {
      language: "python",
      code: `# TensorFlow Level 1: Tensor Math Concept
# a = tf.constant([[1, 2], [3, 4]])
# b = tf.constant([[5, 6], [7, 8]])
# print(tf.add(a, b))
a = [[1, 2], [3, 4]]
b = [[5, 6], [7, 8]]
added = [[a[i][j] + b[i][j] for j in range(2)] for i in range(2)]
print("Tensor Add Result:", added)`,
      outputPreview: "Tensor Add Result: [[6, 8], [10, 12]]",
    },
    exercises: ["Compute element-wise multiplication of matrices a and b."],
    quiz: [
      {
        question: "Which TensorFlow object holds mutable weights updated during training?",
        options: ["tf.constant", "tf.Variable", "tf.tuple", "tf.static"],
        correctIndex: 1,
        explanation: "tf.Variable stores mutable tensors updated by optimizers.",
      },
    ],
    miniAssignment: "Represent a batch of 4 images (28x28 grayscale) and state its 3D/4D tensor shape.",
    relatedTopicIds: ["tensorflow-deep-learning", "tensorflow-level-3"],
  },
  {
    id: "tensorflow-deep-learning",
    subjectId: "data-analytics",
    languageName: "TensorFlow",
    level: "Level 2: Intermediate",
    chapter: "Chapter 8: Keras Sequential Models",
    title: "TensorFlow L2: Keras Sequential Models, Layers & Activations",
    intro: "Build neural networks by stacking Dense layers and activation functions with tf.keras.Sequential.",
    access: "public",
    objectives: [
      "Stack layers in tf.keras.Sequential",
      "Choose ReLU for hidden layers and Sigmoid/Softmax for output layers",
      "Understand forward pass: z = W*x + b -> activation(z)",
    ],
    explanation: [
      "Each Dense layer computes weighted sums plus bias, then applies a non-linear activation like ReLU so the network can learn complex patterns.",
    ],
    terminology: [
      { term: "ReLU", definition: "Rectified Linear Unit: max(0, z) — standard hidden-layer activation." },
      { term: "Softmax", definition: "Converts output scores into multi-class probabilities summing to 1." },
    ],
    steps: ["Specify input_shape on the first layer.", "Inspect layer parameter counts with model.summary()."],
    codeExample: {
      language: "python",
      code: `# Single-neuron forward pass (ReLU activation)
inputs = [0.8, 0.5, 0.9]
weights = [0.4, 0.3, 0.6]
bias = 0.1
z = sum(x * w for x, w in zip(inputs, weights)) + bias
output = max(0.0, z)
print(f"Weighted Sum (z): {z:.2f} | ReLU Output: {output:.2f}")`,
      outputPreview: "Weighted Sum (z): 1.11 | ReLU Output: 1.11",
    },
    exercises: ["Test with negative inputs to see how ReLU outputs 0.0."],
    quiz: [
      {
        question: "What does the ReLU activation function return for a negative input z = -3.5?",
        options: ["-3.5", "0", "1", "3.5"],
        correctIndex: 1,
        explanation: "ReLU(z) = max(0, z), so negative values become 0.",
      },
    ],
    miniAssignment: "Trace a 2-input neuron with weights [0.5, -0.3], bias 0.2, and ReLU activation.",
    relatedTopicIds: ["tensorflow-level-1", "tensorflow-level-3"],
  },
  {
    id: "tensorflow-level-3",
    subjectId: "data-analytics",
    languageName: "TensorFlow",
    level: "Level 3: Advanced",
    chapter: "Chapter 9: Training, Loss & Evaluation",
    title: "TensorFlow L3: Compiling, Training Epochs, Loss & Evaluation",
    intro: "Train, validate, and evaluate Keras neural networks with Adam optimizer, loss functions, and callbacks.",
    access: "public",
    objectives: [
      "Configure optimizer, loss, and metrics in model.compile()",
      "Train models with model.fit(X_train, y_train, epochs=..., validation_split=0.2)",
      "Detect overfitting by comparing training vs validation accuracy",
    ],
    explanation: [
      "During training, the optimizer (such as Adam) uses backpropagation gradients to minimize the loss function over multiple epochs. Always evaluate final performance on a held-out test set.",
    ],
    terminology: [
      { term: "Epoch", definition: "One full pass of the training dataset through the network." },
      { term: "Overfitting", definition: "When a model memorizes training data but performs poorly on validation/test data." },
    ],
    steps: [
      "Use EarlyStopping callback to halt training when validation loss stops improving.",
      "Save trained models with model.save('model.keras').",
    ],
    codeExample: {
      language: "python",
      code: `# Simulated Gradient Descent Step (minimizing squared error)
w = 0.0
lr = 0.1
x, y_true = 2.0, 10.0  # target: w * 2 = 10 -> w = 5
for epoch in range(1, 6):
    y_pred = w * x
    loss = (y_pred - y_true) ** 2
    grad = 2 * (y_pred - y_true) * x
    w -= lr * grad
    print(f"Epoch {epoch}: w={w:.2f}, pred={y_pred:.2f}, loss={loss:.2f}")`,
      outputPreview: "Epoch 1..5 showing weight w converging toward 5.0 and loss decreasing.",
    },
    exercises: ["Increase epochs to 10 and observe how close w gets to 5.0."],
    quiz: [
      {
        question: "In Keras, which method configures the optimizer, loss function, and metrics?",
        options: ["model.fit()", "model.compile()", "model.predict()", "model.evaluate()"],
        correctIndex: 1,
        explanation: "model.compile() configures training settings before model.fit().",
      },
    ],
    miniAssignment: "Explain how Dropout and validation_split help prevent overfitting in TensorFlow.",
    relatedTopicIds: ["tensorflow-deep-learning", "data-analytics-viz"],
  },

  // ================= VISUALIZATION & POWER BI =================
  {
    id: "data-analytics-viz",
    subjectId: "data-analytics",
    languageName: "Data Visualization",
    level: "Level 2: Intermediate",
    chapter: "Chapter 10: Visualization & Power BI",
    title: "Data Visualization: Matplotlib, Seaborn & Power BI",
    intro: "Choose the right chart for every business question and build executive dashboards.",
    access: "public",
    objectives: [
      "Select Bar, Line, Scatter, and Histogram charts appropriately",
      "Label axes, titles, and legends clearly",
      "Understand Power BI data modeling and interactive slicers",
    ],
    explanation: [
      "Use Line charts for time trends, Bar charts for category comparisons, Histograms for distributions, and Scatter plots for correlations.",
    ],
    terminology: [
      { term: "KPI Card", definition: "Focused visual displaying a single key metric like Total Revenue." },
      { term: "Slicer", definition: "On-canvas filter in Power BI." },
    ],
    steps: ["Define the question before picking a chart.", "Keep colors consistent."],
    exercises: ["Pick the best chart for monthly revenue trend vs city-wise sales."],
    quiz: [
      {
        question: "Which chart type best shows a continuous trend over months?",
        options: ["Pie chart", "Line chart", "Scatter plot", "Treemap"],
        correctIndex: 1,
        explanation: "Line charts clearly show trends over time.",
      },
    ],
    miniAssignment: "Design a 4-KPI Dashboard wireframe for an Institute.",
    relatedTopicIds: ["pandas-level-3", "office-excel-pivots"],
  },
];
