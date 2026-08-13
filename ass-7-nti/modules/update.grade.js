const fs = require("fs");
const saveGrades = require("./save.grades");

function updateGrade(id, newGrade) {
    const grades = JSON.parse(fs.readFileSync("./data/grades.json", "utf8"));

    const studentGrade = grades.find(grade => grade.id === id);

    if (!studentGrade) {
        console.log("Grade not found");
        return;
    }

    studentGrade.grade = newGrade;
    saveGrades(grades);

    console.log("Grade updated successfully");
}

module.exports = updateGrade;
