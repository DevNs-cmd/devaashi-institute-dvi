import type { HubTopic } from "../learning-hub";

export const PROGRAMMING_TOPICS: HubTopic[] = [
  // ================= C (L1, L2, L3) =================
  {
    id: "c-fundamentals",
    subjectId: "programming",
    languageName: "C",
    level: "Level 1: Beginner",
    chapter: "Chapter 1: C Programming",
    title: "C L1: Syntax, Variables, Operators & Loops",
    intro: "Learn the foundational syntax of C — data types, printf/scanf, operators, if-else, and loops.",
    access: "public",
    objectives: [
      "Write a valid C program with #include <stdio.h> and int main()",
      "Declare int, float, and char variables",
      "Control execution with if-else, switch, for, and while",
    ],
    explanation: [
      "C is a fast, compiled procedural language powering operating systems and embedded devices. Execution starts at int main() and statements end with semicolons (;).",
    ],
    terminology: [
      { term: "Format Specifier", definition: "%d (int), %f (float), %c (char), %s (string) used in printf/scanf." },
      { term: "Compiler", definition: "Translates C source code into machine-executable binary." },
    ],
    steps: ["Include <stdio.h>.", "Initialize variables before use.", "Return 0 at the end of main()."],
    codeExample: {
      language: "c",
      code: `#include <stdio.h>

int main() {
    int marks = 86;
    if (marks >= 75) printf("Distinction: %d\\n", marks);
    else printf("Passed: %d\\n", marks);
    return 0;
}`,
      outputPreview: "Distinction: 86",
    },
    exercises: ["Print numbers 1 to 10 using a for loop."],
    quiz: [
      {
        question: "Which format specifier prints an integer in C?",
        options: ["%s", "%f", "%d", "%c"],
        correctIndex: 2,
        explanation: "%d prints signed decimal integers.",
      },
    ],
    miniAssignment: "Write a C program printing the multiplication table of any integer.",
    relatedTopicIds: ["c-cpp-fundamentals", "c-level-3"],
  },
  {
    id: "c-cpp-fundamentals",
    subjectId: "programming",
    languageName: "C",
    level: "Level 2: Intermediate",
    chapter: "Chapter 2: C Functions & Arrays",
    title: "C L2: Functions, Recursion, Arrays & Strings",
    intro: "Modularize C programs with user-defined functions, recursion, 1D/2D arrays, and character strings.",
    access: "public",
    objectives: [
      "Write reusable functions with return types and parameters",
      "Pass 1D and 2D arrays to functions",
      "Manipulate null-terminated strings (<string.h>)",
    ],
    explanation: [
      "Functions break complex problems into testable units. Arrays store fixed-size sequential elements, and strings in C are char arrays ending with '\\0'.",
    ],
    terminology: [
      { term: "Recursion", definition: "A function calling itself with a base case to terminate." },
      { term: "Null Terminator", definition: "'\\0' marking the end of a C string." },
    ],
    steps: ["Always pass array length alongside the array parameter.", "Include <string.h> for strlen/strcpy."],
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
    printf("Total: %d\\n", sumArray(marks, 3));
    return 0;
}`,
      outputPreview: "Total: 255",
    },
    exercises: ["Write maxArray(int arr[], int n) returning the largest element."],
    quiz: [
      {
        question: "What character marks the end of every C string?",
        options: ["\\n", "\\0", "\\t", "EOF"],
        correctIndex: 1,
        explanation: "The null character '\\0' terminates C strings.",
      },
    ],
    miniAssignment: "Write a recursive factorial(int n) function in C.",
    relatedTopicIds: ["c-fundamentals", "c-level-3"],
  },
  {
    id: "c-level-3",
    subjectId: "programming",
    languageName: "C",
    level: "Level 3: Advanced",
    chapter: "Chapter 3: C Pointers & File I/O",
    title: "C L3: Pointers, Structures, Dynamic Memory & File I/O",
    intro: "Master memory addresses, pointers, struct records, malloc/free, and FILE* operations in C.",
    access: "public",
    objectives: [
      "Use address-of (&) and dereference (*) pointer operators",
      "Bundle mixed fields using struct",
      "Allocate dynamic memory with malloc/free and read/write files",
    ],
    explanation: [
      "Pointers store memory addresses, enabling call-by-reference swaps and dynamic heap allocation via malloc(). Always free() dynamically allocated memory to avoid leaks.",
    ],
    terminology: [
      { term: "Pointer", definition: "Variable storing the memory address of another variable." },
      { term: "malloc / free", definition: "Heap memory allocation and deallocation in <stdlib.h>." },
    ],
    steps: ["Initialize pointers before dereferencing.", "Check fopen() != NULL before reading/writing files."],
    codeExample: {
      language: "c",
      code: `#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a; *a = *b; *b = temp;
}
int main() {
    int x = 10, y = 25;
    swap(&x, &y);
    printf("x=%d, y=%d\\n", x, y);
    return 0;
}`,
      outputPreview: "x=25, y=10",
    },
    exercises: ["Define a struct Student with roll, name, and marks."],
    quiz: [
      {
        question: "Which operator retrieves the memory address of a variable in C?",
        options: ["*", "&", "::", "->"],
        correctIndex: 1,
        explanation: "& returns the memory address of a variable.",
      },
    ],
    miniAssignment: "Build a menu-driven Student Record Manager using struct.",
    relatedTopicIds: ["c-cpp-fundamentals", "cpp-level-1"],
  },

  // ================= C++ (L1, L2, L3) =================
  {
    id: "cpp-level-1",
    subjectId: "programming",
    languageName: "C++",
    level: "Level 1: Beginner",
    chapter: "Chapter 4: C++ Programming",
    title: "C++ L1: I/O Streams, References & Function Overloading",
    intro: "Transition from C to C++ with cin/cout, std::string, references (&), and function overloading.",
    access: "public",
    objectives: [
      "Use std::cout and std::cin with <iostream>",
      "Pass arguments efficiently by reference (&)",
      "Overload functions with different parameter signatures",
    ],
    explanation: [
      "C++ introduces type-safe I/O streams (cout, cin), native std::string handling, and references that act as safe aliases to existing variables.",
    ],
    terminology: [
      { term: "Reference", definition: "An alias (int &ref = x;) bound to an existing variable." },
      { term: "Overloading", definition: "Multiple functions sharing a name with different parameter lists." },
    ],
    steps: ["Include <iostream> and <string>.", "Use const string& when passing strings read-only."],
    codeExample: {
      language: "cpp",
      code: `#include <iostream>
using namespace std;

int add(int a, int b) { return a + b; }
double add(double a, double b) { return a + b; }

int main() {
    cout << add(3, 4) << " | " << add(2.5, 1.5) << endl;
    return 0;
}`,
      outputPreview: "7 | 4",
    },
    exercises: ["Write an overloaded printInfo() for int and string."],
    quiz: [
      {
        question: "Which header provides std::cout and std::cin in C++?",
        options: ["<stdio.h>", "<iostream>", "<string>", "<vector>"],
        correctIndex: 1,
        explanation: "<iostream> defines standard C++ input/output streams.",
      },
    ],
    miniAssignment: "Write a C++ swap function using reference parameters.",
    relatedTopicIds: ["cpp-oop-stl", "cpp-level-3"],
  },
  {
    id: "cpp-oop-stl",
    subjectId: "programming",
    languageName: "C++",
    level: "Level 2: Intermediate",
    chapter: "Chapter 5: C++ Classes & OOP",
    title: "C++ L2: Classes, Constructors, Encapsulation & Inheritance",
    intro: "Design modular C++ programs using classes, constructors, access specifiers, and inheritance.",
    access: "public",
    objectives: [
      "Encapsulate private data inside C++ classes",
      "Initialize objects cleanly with member initializer lists",
      "Derive subclasses using public inheritance",
    ],
    explanation: [
      "Classes bundle data and methods together. Keeping attributes private and exposing validated public methods protects object invariants.",
    ],
    terminology: [
      { term: "Constructor", definition: "Special method invoked automatically when creating an object." },
      { term: "Encapsulation", definition: "Hiding internal state behind controlled public methods." },
    ],
    steps: ["Keep member fields under private:.", "Use initializer lists in constructors."],
    codeExample: {
      language: "cpp",
      code: `#include <iostream>
#include <string>
using namespace std;

class Student {
private:
    string name; int score;
public:
    Student(string n, int s) : name(n), score(s) {}
    void display() { cout << name << " -> " << score << endl; }
};
int main() {
    Student s1("Aarav", 91);
    s1.display();
    return 0;
}`,
      outputPreview: "Aarav -> 91",
    },
    exercises: ["Add a boolean isPassed() method returning score >= 50."],
    quiz: [
      {
        question: "What is the default access specifier for members of a C++ class?",
        options: ["public", "private", "protected", "static"],
        correctIndex: 1,
        explanation: "Class members are private by default in C++.",
      },
    ],
    miniAssignment: "Build a C++ BankAccount class with deposit() and withdraw() methods.",
    relatedTopicIds: ["cpp-level-1", "cpp-level-3"],
  },
  {
    id: "cpp-level-3",
    subjectId: "programming",
    languageName: "C++",
    level: "Level 3: Advanced",
    chapter: "Chapter 6: C++ Polymorphism & STL",
    title: "C++ L3: Polymorphism, Templates & STL Containers",
    intro: "Master runtime polymorphism (virtual functions), generic templates, and std::vector / std::map.",
    access: "public",
    objectives: [
      "Implement virtual functions and override in derived classes",
      "Write generic functions with template <typename T>",
      "Use std::vector, std::sort, and std::map from the STL",
    ],
    explanation: [
      "Runtime polymorphism lets a base pointer call derived implementations via virtual functions. The STL provides fast, reusable containers and algorithms.",
    ],
    terminology: [
      { term: "virtual", definition: "Enables dynamic dispatch of overridden methods in subclasses." },
      { term: "STL Vector", definition: "std::vector<T> — a dynamic, resizable array." },
    ],
    steps: ["Include <vector> and <algorithm>.", "Prefer range-based for loops: for (auto x : vec)."],
    codeExample: {
      language: "cpp",
      code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> scores = {88, 72, 95, 81};
    sort(scores.begin(), scores.end());
    for (int s : scores) cout << s << " ";
    return 0;
}`,
      outputPreview: "72 81 88 95",
    },
    exercises: ["Write a template function maxVal(T a, T b) returning the larger value."],
    quiz: [
      {
        question: "Which STL container represents a resizable array in C++?",
        options: ["std::array", "std::vector", "std::pair", "std::tuple"],
        correctIndex: 1,
        explanation: "std::vector grows dynamically as items are added.",
      },
    ],
    miniAssignment: "Store 5 Student scores in a std::vector and compute the median.",
    relatedTopicIds: ["cpp-oop-stl", "java-level-1"],
  },

  // ================= JAVA (L1, L2, L3) =================
  {
    id: "java-level-1",
    subjectId: "programming",
    languageName: "Java",
    level: "Level 1: Beginner",
    chapter: "Chapter 7: Java Programming",
    title: "Java L1: JVM, Data Types, Control Flow & Strings",
    intro: "Start Java programming: understand JDK/JVM, primitive types, loops, and String methods.",
    access: "public",
    objectives: [
      "Write a Java class with public static void main(String[] args)",
      "Use int, double, boolean, char, and String",
      "Write if-else and for/while loops",
    ],
    explanation: [
      "Java compiles source code (.java) into platform-independent bytecode (.class) executed by the Java Virtual Machine (JVM).",
    ],
    terminology: [
      { term: "JVM", definition: "Java Virtual Machine running compiled bytecode on any OS." },
      { term: ".equals()", definition: "Method used to compare String contents in Java (never use ==)." },
    ],
    steps: ["Match the filename to the public class name.", "Compare Strings with .equals()."],
    codeExample: {
      language: "java",
      code: `public class Intro {
    public static void main(String[] args) {
        String course = "Java";
        int marks = 90;
        System.out.println(course + " Score: " + marks);
    }
}`,
      outputPreview: "Java Score: 90",
    },
    exercises: ["Loop from 1 to 5 and print squares of each number."],
    quiz: [
      {
        question: "Which method compares the text content of two Strings in Java?",
        options: ["==", ".equals()", ".compare()", ".match()"],
        correctIndex: 1,
        explanation: ".equals() compares string content; == compares object references.",
      },
    ],
    miniAssignment: "Write a Java program checking whether a number is prime.",
    relatedTopicIds: ["java-oop", "java-level-3"],
  },
  {
    id: "java-oop",
    subjectId: "programming",
    languageName: "Java",
    level: "Level 2: Intermediate",
    chapter: "Chapter 8: Java OOP & Interfaces",
    title: "Java L2: Classes, OOP, Inheritance & Interfaces",
    intro: "Master object-oriented Java: constructors, encapsulation, extends, and implements.",
    access: "public",
    objectives: [
      "Encapsulate private fields with constructors and getters/setters",
      "Inherit behavior using extends and @Override",
      "Define contracts using interface and implements",
    ],
    explanation: [
      "Java enforces clean OOP architecture. Classes can extend one superclass and implement multiple interfaces to achieve flexible polymorphism.",
    ],
    terminology: [
      { term: "extends", definition: "Inherits from a parent class." },
      { term: "implements", definition: "Fulfills an interface contract." },
    ],
    steps: ["Keep fields private.", "Use this.field inside constructors."],
    codeExample: {
      language: "java",
      code: `public class Course {
    private String title;
    private int months;
    public Course(String title, int months) {
        this.title = title; this.months = months;
    }
    public void show() { System.out.println(title + " (" + months + " months)"); }
    public static void main(String[] args) {
        new Course("Java Programming", 2).show();
    }
}`,
      outputPreview: "Java Programming (2 months)",
    },
    exercises: ["Add a subclass DiplomaCourse with a semesterCount field."],
    quiz: [
      {
        question: "Which keyword inherits from a parent class in Java?",
        options: ["implements", "inherits", "extends", "super"],
        correctIndex: 2,
        explanation: "extends is used for class inheritance.",
      },
    ],
    miniAssignment: "Design a Java LibraryBook class with borrow() and returnBook() methods.",
    relatedTopicIds: ["java-level-1", "java-level-3"],
  },
  {
    id: "java-level-3",
    subjectId: "programming",
    languageName: "Java",
    level: "Level 3: Advanced",
    chapter: "Chapter 9: Java Collections & Exceptions",
    title: "Java L3: Exception Handling, Generics & Collections",
    intro: "Write resilient Java apps using try-catch-finally, ArrayList, HashMap, and custom exceptions.",
    access: "public",
    objectives: [
      "Handle exceptions cleanly with try-catch-finally",
      "Use ArrayList<T> and HashMap<K, V> with generics",
      "Iterate collections with enhanced for-loops",
    ],
    explanation: [
      "Java's Collections Framework provides dynamic lists, sets, and key-value maps. Generics (<String>) catch type errors at compile time.",
    ],
    terminology: [
      { term: "ArrayList", definition: "Dynamic ordered list in java.util." },
      { term: "HashMap", definition: "Fast key-value dictionary in java.util." },
    ],
    steps: ["Import java.util.*.", "Handle specific exceptions before generic Exception."],
    codeExample: {
      language: "java",
      code: `import java.util.*;

public class GradeBook {
    public static void main(String[] args) {
        HashMap<String, Integer> scores = new HashMap<>();
        scores.put("Aarav", 92);
        scores.put("Priya", 88);
        for (String name : scores.keySet()) {
            System.out.println(name + ": " + scores.get(name));
        }
    }
}`,
      outputPreview: "Aarav: 92\nPriya: 88",
    },
    exercises: ["Wrap Integer.parseInt(\"abc\") in a try-catch(NumberFormatException e) block."],
    quiz: [
      {
        question: "Which Java collection stores key-value pairs?",
        options: ["ArrayList", "HashSet", "HashMap", "LinkedList"],
        correctIndex: 2,
        explanation: "HashMap maps unique keys to values.",
      },
    ],
    miniAssignment: "Build a Java Contact Directory using HashMap<String, String>.",
    relatedTopicIds: ["java-oop", "python-basics"],
  },

  // ================= PYTHON (L1, L2, L3) =================
  {
    id: "python-basics",
    subjectId: "programming",
    languageName: "Python",
    level: "Level 1: Beginner",
    chapter: "Chapter 10: Python Programming",
    title: "Python L1: Variables, Data Types, Conditions & Loops",
    intro: "Start Python from scratch: indentation, variables, f-strings, if/elif/else, and for/while loops.",
    access: "public",
    objectives: [
      "Work with int, float, str, and bool types",
      "Write if / elif / else branching logic",
      "Iterate cleanly with for, range(), and enumerate()",
    ],
    explanation: [
      "Python uses 4-space indentation instead of curly braces, making code clean and readable.",
      "Variables are dynamically typed: assigning x = 10 creates an integer, and assigning name = 'Aarav' creates a string. Use type(x) anytime to inspect a variable's runtime type.",
      "Conditional statements (if / elif / else) and loops (for / while) control program flow, while enumerate() gives both the index and value during iteration.",
    ],
    commonMistakes: [
      "Mixing tabs and spaces for indentation, which raises IndentationError.",
      "Using = (assignment) instead of == (comparison) inside if conditions.",
      "Forgetting that range(1, 5) stops at 4 (the end value is exclusive).",
    ],
    terminology: [
      { term: "Indentation", definition: "Leading whitespace grouping statements inside blocks." },
      { term: "f-string", definition: "Formatted string literal f'Score: {score}'." },
    ],
    steps: ["Use snake_case variable names.", "End if/for/while headers with a colon (:)."],
    codeExample: {
      language: "python",
      code: `scores = [78, 92, 65, 88]
for i, score in enumerate(scores, start=1):
    grade = "A" if score >= 85 else "B" if score >= 70 else "C"
    print(f"Student {i}: Score={score}, Grade={grade}")`,
      outputPreview: "Student 1: Score=78, Grade=B\nStudent 2: Score=92, Grade=A\nStudent 3: Score=65, Grade=C\nStudent 4: Score=88, Grade=A",
    },
    exercises: ["Print the average of scores."],
    quiz: [
      {
        question: "How does Python delimit code blocks?",
        options: ["Curly braces {}", "Parentheses ()", "Consistent indentation", "Semicolons"],
        correctIndex: 2,
        explanation: "Python relies on consistent indentation.",
      },
    ],
    miniAssignment: "Write a Python script computing total, max, and average monthly expenses.",
    relatedTopicIds: ["python-level-2", "python-functions-oop"],
  },
  {
    id: "python-level-2",
    subjectId: "programming",
    languageName: "Python",
    level: "Level 2: Intermediate",
    chapter: "Chapter 11: Python Functions & Dicts",
    title: "Python L2: Functions, Lists, Tuples, Dicts & Sets",
    intro: "Master Python's core data structures, list comprehensions, and modular functions.",
    access: "public",
    objectives: [
      "Write functions with default arguments and return values",
      "Use lists, tuples, sets, and dictionaries effectively",
      "Write concise list comprehensions",
    ],
    explanation: [
      "Python's built-in collections cover ordered lists, immutable tuples, deduplicated sets, and fast key-value dicts.",
    ],
    terminology: [
      { term: "Comprehension", definition: "[x * 2 for x in nums if x > 0] — concise list transformation." },
      { term: "Dictionary", definition: "Mutable key-value mapping {'course': 'Python'}." },
    ],
    steps: ["Use dict.get(key, default) for safe lookups.", "Return clean values from functions."],
    codeExample: {
      language: "python",
      code: `fees = {"Python": 5700, "SQL": 3600, "HTML/CSS": 2400}
under_4k = [k for k, v in fees.items() if v < 4000]
print("Under ₹4000:", under_4k)`,
      outputPreview: "Under ₹4000: ['SQL', 'HTML/CSS']",
    },
    exercises: ["Add a function total_fee(fee_dict) returning the sum of all fees."],
    quiz: [
      {
        question: "Which Python collection automatically stores only unique items?",
        options: ["list", "tuple", "set", "str"],
        correctIndex: 2,
        explanation: "A set removes duplicate values.",
      },
    ],
    miniAssignment: "Write a word-frequency counter using a Python dictionary.",
    relatedTopicIds: ["python-basics", "python-functions-oop"],
  },
  {
    id: "python-functions-oop",
    subjectId: "programming",
    languageName: "Python",
    level: "Level 3: Advanced",
    chapter: "Chapter 12: Python OOP & File I/O",
    title: "Python L3: OOP Classes, Inheritance, Exceptions & File I/O",
    intro: "Build structured Python applications with classes, __init__, inheritance, try/except, and file handling.",
    access: "public",
    objectives: [
      "Define classes with __init__, attributes, and methods",
      "Inherit from base classes with super()",
      "Handle errors with try/except and read/write files with 'with open(...)'",
    ],
    explanation: [
      "Object-Oriented Python organizes larger applications into clean classes, while context managers (with open(...) as f) guarantee files are closed safely.",
    ],
    terminology: [
      { term: "__init__", definition: "Constructor method initializing object attributes." },
      { term: "Context Manager", definition: "with statement ensuring automatic resource cleanup." },
    ],
    steps: ["Use self as the first parameter of instance methods.", "Catch specific exceptions in except blocks."],
    codeExample: {
      language: "python",
      code: `class Student:
    def __init__(self, name, course, marks):
        self.name = name; self.course = course; self.marks = marks
    def summary(self):
        return f"{self.name} ({self.course}) -> {self.marks}"

s = Student("Priya", "Data Analytics", 89)
print(s.summary())`,
      outputPreview: "Priya (Data Analytics) -> 89",
    },
    exercises: ["Add a subclass GraduateStudent with a project_title attribute."],
    quiz: [
      {
        question: "What is Python's constructor method called?",
        options: ["constructor()", "__init__()", "new()", "create()"],
        correctIndex: 1,
        explanation: "__init__() initializes a new class instance.",
      },
    ],
    miniAssignment: "Build a Python Inventory class with add_item(), remove_item(), and total_value().",
    relatedTopicIds: ["python-level-2", "numpy-level-1"],
  },
];
