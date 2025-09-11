function Student(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.grades = {}; 
}


Student.prototype.addGrade = function(subject, grade) {
    if (typeof this.grades[subject] === 'undefined') {
        this.grades[subject] = [];
    }
    this.grades[subject].push(grade);
};


Student.prototype.getAverageGrade = function(subject) {
    if (typeof subject !== 'undefined') {
        
        const grades = this.grades[subject];
        if (!grades || grades.length === 0) return 0;

        const sum = grades.reduce((acc, g) => acc + g, 0);
        return (sum / grades.length).toFixed(2);
    } else {
       
        let allGrades = [];
        for (const key in this.grades) {
            allGrades = allGrades.concat(this.grades[key]);
        }
        if (allGrades.length === 0) return 0;

        const sum = allGrades.reduce((acc, g) => acc + g, 0);
        return (sum / allGrades.length).toFixed(2);
    }
};

Student.prototype.getFullName = function() {
    return `${this.firstName} ${this.lastName}`;
};


const student = new Student('Jan', 'Kowalski');

student.addGrade('maths', 4);
student.addGrade('maths', 6);
student.addGrade('english', 3);


console.log(student.getFullName());
console.log(student.getAverageGrade('maths')); 
console.log(student.getAverageGrade());        
