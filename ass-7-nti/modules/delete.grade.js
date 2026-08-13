const fs = require("fs");
const saveGrades = require("./save.grades");

function deleteGrade(id) {
    const grades = JSON.parse(fs.readFileSync("./data/grades.json", "utf8"));

    const index = grades.findIndex(grade => grade.id === id);

    if (index === -1) {
        console.log("Grade not found");
        return;
    }

    grades.splice(index, 1);
    saveGrades(grades);

    console.log("Grade deleted successfully");
}

module.exports = deleteGrade;
