const Student = require("./main.js");

const student1 = new Student("Ali", 20, "A1", [4, 5, 3, 5]);
const student2 = new Student("Vali", 21, "B2", [3, 4, 4, 5]);
const student3 = new Student("Guli", 19, "C3", [5, 5, 5, 4]);

console.log(student1.getInfo());
console.log(student2.getInfo());
console.log(student3.getInfo());

