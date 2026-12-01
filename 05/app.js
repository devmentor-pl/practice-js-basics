function Student(firstName, lastName) {
  this.name = firstName;
  this.lastName = lastName;
  this.grades = {};
}

Student.prototype.addGrade = function(subject, grade) {
  if(typeof this.grades[subject] === 'undefined') {
    this.grades[subject] = [];
  }
  this.grades[subject].push(grade);
}

Student.prototype.getAverageGrade = function(subject) {
  let gradesAvg;
  if(typeof this.grades[subject] !== 'undefined') {
    gradesAvg = this.grades[subject];
  } else {
    gradesAvg = Object.values(this.grades).flat();
  }

  // Reduce of empty array with no initial value
  if(gradesAvg.length === 0) {
    return 0;
  }

  const sum = gradesAvg.reduce((acc, cur) => acc + cur);
  const avg = sum / gradesAvg.length;
  return Number(avg.toFixed(2));
}

const student = new Student('Jan', 'Kowalski');
student.addGrade('maths', 5);
student.addGrade('maths', 6);
student.addGrade('maths', 16);
student.addGrade('english', 10);
console.log(student);
console.log(student.getAverageGrade('maths'))
console.log(student.getAverageGrade())