class Student {
    constructor(name, age, group, grades) {
        this.name = name;
        this.age = age;
        this.group = group;
        this.grades = grades;
    }

    averageGrade() {
        if (this.grades.length == 0) {
            return 0
        }
        const sum = this.grades.reduce((y, x) => y + x, 0);
        return sum / this.grades.length
    }

    getInfo() {
        return `Ism: ${this.name}, Yosh: ${this.age}, Guruh: ${this.group}, Baholar: [${this.grades.join("-")}], O'rtacha baho: ${this.averageGrade().toFixed(2)}`;
    }
}

module.exports = Student