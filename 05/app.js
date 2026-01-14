function Student(firstName, lastName) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.grades = {};
};


Student.prototype.addGrade = function (className, grade) {
  if (this.grades[className]) {
    this.grades[className].push(grade)
  } else (
    this.grades[className] = [grade]
  )
};

Student.prototype.getAverageGrade = function (className) {

  if (!className) {
    let avg = 0;

    for (const key in this.grades) {
      const avgKey = this.grades[key].reduce((inc, curr) => {
        return inc += curr
      }, 0) / this.grades[key].length;
      avg += avgKey;
    }

    return avg / Object.keys(this.grades).length;
  } else if (typeof className === "string") {
    const avgSub = this.grades[className].reduce((inc, curr) => {
      return inc += curr
    }, 0) / this.grades[className].length;

    return avgSub
  } else {
    return console.error('Zły format parametru getAverageGrade()')
  }
}