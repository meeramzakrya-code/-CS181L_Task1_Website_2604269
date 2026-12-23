// Task 1: Connect JavaScript to HTML

console.log("JavaScript is connected");

const statusParagraph = document.getElementById("status");

const changeButton = document.getElementById("changeButton");

changeButton.addEventListener("click", function() {
    statusParagraph.textContent = "Button clicked successfully";
});
// Task 2: Variables and Operators

const studentName = "Sara";
let marks = 72;
const bonusMarks = 5;

console.log("Student Name:", studentName);
console.log("Original Marks:", marks);

marks = marks + bonusMarks;

console.log("Updated Marks:", marks);

console.log("Type of studentName:", typeof studentName);
console.log("Type of marks:", typeof marks);

console.log("Marks are 50 or above:", marks >= 50);
// Task 3: Grade Checker Using Conditions

function checkGrade(studentMarks) {

    if (studentMarks >= 80) {
        return "A";
    }
    else if (studentMarks >= 70) {
        return "B";
    }
    else if (studentMarks >= 60) {
        return "C";
    }
    else if (studentMarks >= 50) {
        return "D";
    }
    else {
        return "F";
    }
}

console.log("Grade for 85:", checkGrade(85));
console.log("Grade for 65:", checkGrade(65));
console.log("Grade for 40:", checkGrade(40));
// Task 4: Function for PASS or FAIL

function checkResult(marks) {

    if (marks >= 50) {
        return "PASS";
    }
    else {
        return "FAIL";
    }
}

console.log("Result for 75:", checkResult(75));
console.log("Result for 35:", checkResult(35));
// Task 5: Array and For Loop

const sampleMarks = [62, 75, 81, 49, 90];

console.log("First value:", sampleMarks[0]);

console.log("Third value:", sampleMarks[2]);

for (let i = 0; i < sampleMarks.length; i++) {

    console.log("Mark:", sampleMarks[i]);

}
// Task 6: Student Information Object and JSON

const student = {
    name: "Sara",
    rollNumber: "BSCS-001",
    marks: 72
};

console.log("Student Name:", student.name);

console.log("Student Marks:", student.marks);

const studentJSON = JSON.stringify(student);

console.log("JSON Text:", studentJSON);

const parsedStudent = JSON.parse(studentJSON);

console.log("Roll Number:", parsedStudent.rollNumber);
// Task 7: Simple Marks Calculator

const addButton = document.getElementById("addButton");

addButton.addEventListener("click", function() {

    const firstMarks = Number(document.getElementById("firstMarks").value);

    const secondMarks = Number(document.getElementById("secondMarks").value);

    const total = firstMarks + secondMarks;

    document.getElementById("total").textContent = "Total: " + total;

});
