/**
 * Define the Course and Assignment concepts using the constructor functions
 */



// Prints info about a course and its assignments
function courseInfo() {
    console.log(
        "Course: " + this.courseName +
        " | Instructor: " + this.instructor +
        " | Credit Hours: " + this.creditHours
    );

    console.log("Assignments >>>");
    for (let a of this.assignments) {        // loop through assignment list
        a.printAssignment();                 // print each assignment
    }
}

// Prints information about a single assignment
function printAssignment() {
    console.log("Title: " + this.title + " | Due Date: " + this.dueDate);
}

// Constructor for Assignment objects
function Assignment(title, dueDate) {
    this.title = title;                      // assignment title
    this.dueDate = dueDate;                  // assignment due date
    this.printAssignment = printAssignment;  // attach method
}

// Constructor for Course objects
function Course(courseName, instructor, creditHours, assignments) {
    this.courseName = courseName;            // course name
    this.instructor = instructor;            // instructor name
    this.creditHours = creditHours;          // credit hours count
    this.assignments = assignments;          // array of Assignment objects
    this.courseInfo = courseInfo;            // attach method
}

// Assignment objects
let a1 = new Assignment("Project Proposal", "Jan 15");
let a2 = new Assignment("Midterm Report", "Feb 20");
let a3 = new Assignment("Final Report", "Mar 30");
let a4 = new Assignment("Presentation", "Apr 10");

// Course objects
let c1 = new Course("Software Engineering", "Dr. Pepper", 3, [a1, a2]);
let c2 = new Course("Data Science", "Dr. Evil", 6, [a3, a4]);

// Display info
c1.courseInfo();
c2.courseInfo();