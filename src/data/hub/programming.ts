import type { HubTopic } from "../learning-hub";

export const PROGRAMMING_TOPICS: HubTopic[] = [
  {
    id: "c-fundamentals",
    subjectId: "programming",
    chapter: "C Programming",
    title: "C Basics, Variables, Operators & Control Flow",
    intro: "Learn the foundational syntax of C — data types, printf/scanf, operators, if-else, and loops.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/c/",
    objectives: [
      "Write and compile a basic C program with #include <stdio.h> and main()",
      "Declare int, float, and char variables",
      "Use if-else, switch, for, and while statements",
    ],
    explanation: [
      "C is a fast, compiled procedural language that forms the foundation of operating systems, embedded firmware, and modern languages like C++ and Java.",
      "Every C program starts execution at int main(). Statements end with a semicolon (;), and code blocks are enclosed in curly braces { }.",
    ],
    terminology: [
      { term: "Format Specifier", definition: "Placeholders like %d (int), %f (float), and %c (char) used in printf/scanf." },
      { term: "Compiler", definition: "A tool (like GCC) that translates C source code into machine code." },
    ],
    steps: [
      "Include <stdio.h> for standard input/output functions.",
      "Declare variables with explicit types before using them.",
      "Return 0 at the end of main() to indicate successful execution.",
    ],
    codeExample: {
      language: "c",
      code: `#include <stdio.h>

int main() {
    int marks = 86;
    if (marks >= 75) {
        printf("Distinction! Marks: %d\\n", marks);
    } else {
        printf("Passed! Marks: %d\\n", marks);
    }
    return 0;
}`,
      outputPreview: "Distinction! Marks: 86",
    },
    exercises: [
      "Write a for loop that prints numbers from 1 to 10.",
      "Calculate the sum of first 5 natural numbers using a while loop.",
    ],
    quiz: [
      {
        question: "Which format specifier prints an integer in C's printf()?",
        options: ["%s", "%f", "%d", "%c"],
        correctIndex: 2,
        explanation: "%d prints signed decimal integers.",
      },
    ],
    miniAssignment: "Write a C program that prints a multiplication table for any given number.",
    relatedTopicIds: ["c-cpp-fundamentals", "python-basics"],
  },
  {
    id: "c-cpp-fundamentals",
    subjectId: "programming",
    chapter: "C & C++",
    title: "Arrays, Functions, Pointers & C++ Classes",
    intro: "Understand how memory, arrays, functions, and pointers work in C, and how C++ adds Object-Oriented Programming.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/cpp/",
    objectives: [
      "Declare and iterate through 1D and 2D arrays",
      "Use pointers (*) and address-of (&) operators safely",
      "Define classes and objects in C++",
    ],
    explanation: [
      "Arrays store fixed-size sequential collections of the same type. In C, passing an array to a function passes a pointer to its first element, so we also pass the array length.",
      "C++ extends C with classes, constructors, encapsulation, and the Standard Template Library (STL) such as std::vector and std::string.",
    ],
    terminology: [
      { term: "Pointer", definition: "A variable storing the memory address of another variable." },
      { term: "Class (C++)", definition: "A user-defined blueprint bundling data members and member functions." },
    ],
    steps: [
      "Pass array size explicitly to C helper functions.",
      "Use & to obtain an address and * to dereference a pointer.",
      "In C++, place private data under private: and methods under public:.",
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
      "Write a function maxArray(int arr[], int n) returning the maximum value.",
      "Create a C++ class Student with name and marks.",
    ],
    quiz: [
      {
        question: "Which operator gets the memory address of a variable in C/C++?",
        options: ["*", "&", "::", "->"],
        correctIndex: 1,
        explanation: "The & (address-of) operator returns the memory address of a variable.",
      },
    ],
    miniAssignment: "Write a C++ program with a BankAccount class supporting deposit(), withdraw(), and balance check.",
    relatedTopicIds: ["c-fundamentals", "java-oop"],
  },
  {
    id: "python-basics",
    subjectId: "programming",
    chapter: "Python Programming",
    title: "Python Variables, Conditions & Loops",
    intro: "Write clean, readable Python code using variables, conditional logic, and loops.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/python/",
    objectives: [
      "Declare variables and work with int, float, str, and bool",
      "Write if / elif / else branching logic",
      "Iterate over ranges and lists with for and while loops",
    ],
    explanation: [
      "Python uses clean indentation (4 spaces) instead of curly braces to define code blocks. This makes Python one of the easiest languages to read and learn.",
      "Python's built-in enumerate() and range() functions make loops concise and less error-prone.",
    ],
    terminology: [
      { term: "Indentation", definition: "Leading whitespace used in Python to group statements inside blocks." },
      { term: "f-string", definition: "Formatted string literal (f'Score: {score}') for embedding expressions." },
    ],
    steps: [
      "Name variables in snake_case (e.g., student_name).",
      "Use if / elif / else followed by a colon (:) and 4-space indent.",
      "Use for item in collection: to loop cleanly.",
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
      "Compute and print the average of the scores list.",
      "Count how many scores are >= 85.",
    ],
    quiz: [
      {
        question: "How does Python delimit code blocks inside an if statement?",
        options: ["Curly braces {}", "Parentheses ()", "Consistent indentation", "begin/end"],
        correctIndex: 2,
        explanation: "Python uses consistent indentation (typically 4 spaces) to define blocks.",
      },
    ],
    miniAssignment: "Write a Python script that takes a list of monthly expenses and prints total, highest, and average.",
    relatedTopicIds: ["python-functions-oop", "data-analytics-pandas"],
  },
  {
    id: "python-functions-oop",
    subjectId: "programming",
    chapter: "Python Programming",
    title: "Python Functions, Dictionaries & OOP",
    intro: "Organize Python programs using functions, lists, dictionaries, and Object-Oriented classes.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/python/python_classes.asp",
    objectives: [
      "Define reusable functions with def and return",
      "Store key-value records in dictionaries",
      "Create classes with __init__ and methods",
    ],
    explanation: [
      "Functions let you package logic once and call it anywhere. Dictionaries store fast key-value mappings (like student roll numbers to marks).",
      "With Python classes, you define __init__(self, ...) to initialize object attributes and write methods to operate on that object's data.",
    ],
    terminology: [
      { term: "Dictionary", definition: "A mutable key-value collection written with curly braces, e.g. {'name': 'Aarav'}." },
      { term: "__init__", definition: "Python's constructor method called automatically when an object is created." },
    ],
    steps: [
      "Use def function_name(params): and return the result.",
      "Use dict.get(key, default) to read dictionary keys safely.",
      "Define class MyClass: with def __init__(self, ...):.",
    ],
    codeExample: {
      language: "python",
      code: `class Student:
    def __init__(self, name, course):
        self.name = name
        self.course = course

    def summary(self):
        return f"{self.name} is enrolled in {self.course}"

s = Student("Priya", "Data Analytics")
print(s.summary())`,
      outputPreview: "Priya is enrolled in Data Analytics",
    },
    exercises: [
      "Add a marks attribute and an is_passed() method returning True if marks >= 50.",
    ],
    quiz: [
      {
        question: "What is the name of the constructor method in a Python class?",
        options: ["constructor()", "__init__()", "new()", "init()"],
        correctIndex: 1,
        explanation: "__init__() initializes a newly created class instance.",
      },
    ],
    miniAssignment: "Build a Python Inventory class that tracks items, quantities, and total stock value.",
    relatedTopicIds: ["python-basics", "java-oop"],
  },
  {
    id: "java-oop",
    subjectId: "programming",
    chapter: "Java & OOP",
    title: "Java Syntax & Object-Oriented Programming",
    intro: "Master classes, objects, encapsulation, inheritance, and polymorphism in Java.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/java/java_oop.asp",
    objectives: [
      "Write a Java class with public static void main(String[] args)",
      "Protect fields using private modifiers and constructors",
      "Reuse behavior through inheritance (extends) and interfaces",
    ],
    explanation: [
      "Java is a strongly typed, object-oriented language widely used in enterprise backends and Android development. Every Java program lives inside a class.",
      "The four pillars of OOP — Encapsulation, Abstraction, Inheritance, and Polymorphism — help keep large applications clean and maintainable.",
    ],
    terminology: [
      { term: "Encapsulation", definition: "Keeping fields private and exposing controlled public getters/setters." },
      { term: "extends", definition: "Keyword used by a subclass to inherit from a parent class." },
    ],
    steps: [
      "Match the file name to your public class name.",
      "Initialize fields inside the class constructor.",
      "Use @Override when overriding a parent method.",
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
      "Add a private int fee field and a getter getFee() to the Course class.",
      "Create a subclass DiplomaCourse extending Course.",
    ],
    quiz: [
      {
        question: "Which keyword is used in Java to inherit from a parent class?",
        options: ["implements", "inherits", "extends", "super"],
        correctIndex: 2,
        explanation: "Java uses extends for class inheritance and implements for interfaces.",
      },
    ],
    miniAssignment: "Design a Java LibraryBook class with borrow() and returnBook() methods.",
    relatedTopicIds: ["c-cpp-fundamentals", "python-functions-oop"],
  },
];
