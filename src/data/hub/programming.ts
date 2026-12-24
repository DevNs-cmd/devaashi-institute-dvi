import type { HubTopic } from "../learning-hub";

export const PROGRAMMING_TOPICS: HubTopic[] = [
  {
    id: "c-fundamentals",
    subjectId: "programming",
    chapter: "C Programming",
    title: "C Basics, Variables, Operators & Control Flow",
    intro: "Master C fundamentals: data types, printf/scanf, operators, if-else, switch, and loops.",
    access: "public",
    objectives: [
      "Write and compile a C program with #include <stdio.h> and int main()",
      "Work with int, float, double, and char variables",
      "Control program flow using if-else, switch, for, while, and do-while",
    ],
    explanation: [
      "C is a fast, compiled procedural language that underpins operating systems, compilers, and embedded devices. Every C program starts execution at int main().",
      "Variables must be declared with a specific type before use, and statements end with a semicolon (;).",
    ],
    terminology: [
      { term: "Format Specifier", definition: "Placeholders like %d (int), %f (float), %c (char), %s (string) in printf/scanf." },
      { term: "Compiler", definition: "Software (such as GCC) that translates C source code into executable machine code." },
    ],
    steps: [
      "Include <stdio.h> for standard input and output.",
      "Initialize variables before reading them.",
      "Return 0 from main() to indicate normal termination.",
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
      "Write a for loop printing numbers from 1 to 10.",
      "Compute the factorial of 5 using a while loop.",
    ],
    quiz: [
      {
        question: "Which format specifier prints an integer in C's printf()?",
        options: ["%s", "%f", "%d", "%c"],
        correctIndex: 2,
        explanation: "%d formats signed decimal integers.",
      },
    ],
    miniAssignment: "Write a C program that prints a multiplication table for any given integer.",
    relatedTopicIds: ["c-cpp-fundamentals", "python-basics"],
  },
  {
    id: "c-cpp-fundamentals",
    subjectId: "programming",
    chapter: "C & C++",
    title: "C Arrays, Functions, Pointers & Structures",
    intro: "Understand memory addresses, pointers, arrays, functions, and struct records in C.",
    access: "public",
    objectives: [
      "Pass 1D and 2D arrays to functions",
      "Use address-of (&) and dereference (*) pointer operators",
      "Group related fields using struct",
    ],
    explanation: [
      "Every variable in C occupies a memory address. A pointer stores that address, enabling efficient array traversal, call-by-reference function arguments, and dynamic memory.",
      "Structures (struct) let you bundle heterogeneous fields — such as a student's roll number, name, and marks — into a single custom type.",
    ],
    terminology: [
      { term: "Pointer", definition: "A variable that holds the memory address of another variable." },
      { term: "struct", definition: "A composite data type grouping multiple named fields." },
    ],
    steps: [
      "Pass array length alongside the array parameter in helper functions.",
      "Initialize pointers (e.g., int *p = &x;) before dereferencing.",
      "Use struct to represent real-world records cleanly.",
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
      "Write a function maxArray(int arr[], int n) returning the highest value.",
      "Define a struct Student with id and marks and print its values.",
    ],
    quiz: [
      {
        question: "Which operator returns the memory address of a variable in C?",
        options: ["*", "&", "::", "->"],
        correctIndex: 1,
        explanation: "The address-of operator (&) returns a variable's memory address.",
      },
    ],
    miniAssignment: "Write a C program that swaps two numbers using pointers (call by reference).",
    relatedTopicIds: ["c-fundamentals", "cpp-oop-stl"],
  },
  {
    id: "cpp-oop-stl",
    subjectId: "programming",
    chapter: "C++ Programming",
    title: "C++ Classes, Inheritance, Polymorphism & STL",
    intro: "Build object-oriented C++ programs with classes, constructors, virtual functions, and STL vectors.",
    access: "public",
    objectives: [
      "Create C++ classes with private attributes and public constructors",
      "Implement inheritance and virtual function polymorphism",
      "Use std::vector and std::string from the C++ Standard Template Library",
    ],
    explanation: [
      "C++ builds directly on C by adding Object-Oriented Programming (classes, encapsulation, inheritance, polymorphism), references, function overloading, and templates.",
      "The Standard Template Library (STL) provides battle-tested containers like std::vector (dynamic arrays) and algorithms like std::sort.",
    ],
    terminology: [
      { term: "Constructor", definition: "A special method with the same name as the class that initializes new objects." },
      { term: "STL Vector", definition: "std::vector<T> — a resizable array container in C++." },
    ],
    steps: [
      "Include <iostream> and <vector>.",
      "Keep member variables private and expose public methods.",
      "Use std::vector instead of raw C arrays when size changes dynamically.",
    ],
    codeExample: {
      language: "cpp",
      code: `#include <iostream>
#include <string>
using namespace std;

class Student {
private:
    string name;
    int score;
public:
    Student(string n, int s) : name(n), score(s) {}
    void display() {
        cout << name << " -> Score: " << score << endl;
    }
};

int main() {
    Student s1("Aarav", 91);
    s1.display();
    return 0;
}`,
      outputPreview: "Aarav -> Score: 91",
    },
    exercises: [
      "Add a boolean passed() method returning score >= 50.",
      "Store 3 Student objects in a std::vector<Student> and loop through them.",
    ],
    quiz: [
      {
        question: "Which STL container represents a dynamic, resizable array in C++?",
        options: ["std::array", "std::vector", "std::pair", "std::tuple"],
        correctIndex: 1,
        explanation: "std::vector grows dynamically as elements are added with push_back().",
      },
    ],
    miniAssignment: "Create a C++ BankAccount class with deposit(), withdraw(), and insufficient-balance checks.",
    relatedTopicIds: ["c-cpp-fundamentals", "java-oop"],
  },
  {
    id: "java-oop",
    subjectId: "programming",
    chapter: "Java Programming",
    title: "Java OOP, Interfaces, Exceptions & Collections",
    intro: "Master Core Java: classes, inheritance, interfaces, try-catch exception handling, and ArrayList/HashMap.",
    access: "public",
    objectives: [
      "Write object-oriented Java classes with constructors and getters/setters",
      "Reuse behavior via extends (inheritance) and implements (interfaces)",
      "Handle runtime errors with try-catch-finally and store data in ArrayList",
    ],
    explanation: [
      "Java is a strongly typed, platform-independent language running on the Java Virtual Machine (JVM). Every Java application is structured around classes and objects.",
      "Java's Collections Framework (ArrayList, HashSet, HashMap) and checked exception handling make enterprise applications reliable and maintainable.",
    ],
    terminology: [
      { term: "JVM", definition: "Java Virtual Machine — executes compiled Java bytecode on any OS." },
      { term: "Interface", definition: "A contract specifying abstract methods that implementing classes must provide." },
    ],
    steps: [
      "Define private fields and initialize them in a constructor.",
      "Use @Override when overriding parent or interface methods.",
      "Wrap risky I/O or parsing in try { ... } catch (Exception e) { ... }.",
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
      "Add a private int fee field and getFee() method.",
      "Create an ArrayList<String> of 4 courses and print them with a for-each loop.",
    ],
    quiz: [
      {
        question: "Which keyword is used in Java to inherit from a parent class?",
        options: ["implements", "inherits", "extends", "super"],
        correctIndex: 2,
        explanation: "Java uses extends for class inheritance and implements for interfaces.",
      },
    ],
    miniAssignment: "Design a Java LibraryBook class with borrow(), returnBook(), and availability tracking.",
    relatedTopicIds: ["cpp-oop-stl", "python-functions-oop"],
  },
  {
    id: "python-basics",
    subjectId: "programming",
    chapter: "Python Programming",
    title: "Python Variables, Conditions, Loops & Strings",
    intro: "Write clean, readable Python code using variables, conditional logic, loops, and string formatting.",
    access: "public",
    objectives: [
      "Work with int, float, str, and bool types",
      "Write if / elif / else branching logic",
      "Iterate over sequences using for, while, and enumerate()",
    ],
    explanation: [
      "Python uses clean indentation (4 spaces) instead of curly braces to define code blocks. This makes Python expressive and beginner-friendly while powering web backends, automation, and AI.",
      "Python's f-strings (f'Score: {score}') and slicing (text[0:5]) make string manipulation effortless.",
    ],
    terminology: [
      { term: "Indentation", definition: "Leading whitespace used in Python to delimit blocks." },
      { term: "f-string", definition: "Formatted string literal embedding expressions inside { }." },
    ],
    steps: [
      "Use descriptive snake_case variable names.",
      "End if, elif, else, for, and while headers with a colon (:).",
      "Use range(start, stop) and enumerate() for clean loops.",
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
      "Count how many students scored 85 or above.",
    ],
    quiz: [
      {
        question: "How does Python delimit code blocks inside an if statement?",
        options: ["Curly braces {}", "Parentheses ()", "Consistent indentation", "begin/end"],
        correctIndex: 2,
        explanation: "Python uses consistent indentation (typically 4 spaces).",
      },
    ],
    miniAssignment: "Write a Python script that takes a list of monthly expenses and prints total, highest, and average.",
    relatedTopicIds: ["python-functions-oop", "numpy-fundamentals"],
  },
  {
    id: "python-functions-oop",
    subjectId: "programming",
    chapter: "Python Programming",
    title: "Python Functions, Data Structures, File I/O & OOP",
    intro: "Organize Python programs with functions, lists, dictionaries, sets, exception handling, and classes.",
    access: "public",
    objectives: [
      "Define reusable functions with def, default parameters, and return",
      "Manipulate lists, tuples, dictionaries, and list comprehensions",
      "Build classes with __init__ and inheritance",
    ],
    explanation: [
      "Python's built-in data structures — list (ordered, mutable), tuple (ordered, immutable), dict (key-value map), and set (unique items) — solve most data organization problems out of the box.",
      "List comprehensions like [x * 2 for x in nums if x > 0] combine looping and filtering in one readable line.",
    ],
    terminology: [
      { term: "Dictionary", definition: "A mutable key-value collection written with curly braces, e.g. {'name': 'Aarav'}." },
      { term: "__init__", definition: "Python's constructor method called when instantiating a class." },
    ],
    steps: [
      "Use def function_name(params): and return values explicitly.",
      "Use dict.get(key, default) to avoid KeyError.",
      "Use with open(...) as f: for safe automatic file closing.",
    ],
    codeExample: {
      language: "python",
      code: `class Student:
    def __init__(self, name, course, marks):
        self.name = name
        self.course = course
        self.marks = marks

    def summary(self):
        status = "Pass" if self.marks >= 50 else "Retry"
        return f"{self.name} ({self.course}) -> {self.marks} [{status}]"

s = Student("Priya", "Data Analytics", 89)
print(s.summary())`,
      outputPreview: "Priya (Data Analytics) -> 89 [Pass]",
    },
    exercises: [
      "Create a list of 3 Student objects and print only those with marks >= 80.",
    ],
    quiz: [
      {
        question: "Which Python data structure stores unique, unordered elements?",
        options: ["list", "tuple", "set", "dict"],
        correctIndex: 2,
        explanation: "A set automatically deduplicates elements.",
      },
    ],
    miniAssignment: "Build a Python Inventory class that tracks items, quantities, and total stock value.",
    relatedTopicIds: ["python-basics", "numpy-fundamentals"],
  },
];
