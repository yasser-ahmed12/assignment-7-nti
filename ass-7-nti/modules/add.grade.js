const fs = require("fs");
const saveGrades = require("./save.grades");

function addGrade(studentName, subject, grade) {
    const grades = JSON.parse(fs.readFileSync("./data/grades.json", "utf8"));

    const newGrade = {
        id: grades.length + 1,
        studentName,
        subject,
        grade
    };

    grades.push(newGrade);
    saveGrades(grades);

    console.log("Grade added successfully");
}

module.exports = addGrade;
