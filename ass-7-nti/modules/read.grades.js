const fs = require("fs");

function readGrades() {
    const grades = JSON.parse(fs.readFileSync("./data/grades.json", "utf8"));

    if (grades.length === 0) {
        console.log("No grades found");
        return;
    }

    console.log(grades);
}

module.exports = readGrades;
