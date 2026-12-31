function Student(initName, initSurname) {
    this.name = initName;
    this.surname = initSurname;
    this.grades = {};
}

const student1 = new Student('Mietek', 'Podnietek');
const student2 = new Student('Zosia', 'Samosia');

console.log(student1, student2);

Student.prototype.addGrade = function (subject, grade) {
    if (typeof this.grades[subject] === 'undefined') {
        this.grades[subject] = [];
    }
    this.grades[subject].push(grade);
}

student1.addGrade('maths', 3);
student1.addGrade('maths', 6);
student1.addGrade('spanish', 4);
console.log(student1.grades);

Student.prototype.getAverageGrade = function (subject) {
    if (subject !== undefined) {
        const grades = this.grades[subject];
        let sum = 0;
        grades.forEach(function (grade) {
            sum += grade;
        });
        const avgGrade = sum / grades.length
        return parseFloat(avgGrade.toFixed(2));
    } else {
        const gradesArray = Object.values(this.grades);
        let sum = 0;
        let count = 0;
        gradesArray.forEach(function (array) {
            count += array.length;
            array.forEach(function (number) {
                sum += number;
            })
        });
        const avgTotalGrade = sum / count;
        return parseFloat(avgTotalGrade.toFixed(2));
    }
}
console.log(student1.getAverageGrade('maths'));
console.log(student1.getAverageGrade('spanish'));
console.log(student1.getAverageGrade());