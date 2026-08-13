const addGrade = require("./modules/add.grade");
const readGrades = require("./modules/read.grades");
const updateGrade = require("./modules/update.grade");
const deleteGrade = require("./modules/delete.grade");

addGrade("Yasser", "JavaScript", 90);
addGrade("Ahmed", "Node.js", 85);

readGrades();

updateGrade(1, 95);

readGrades();

deleteGrade(2);

readGrades();
