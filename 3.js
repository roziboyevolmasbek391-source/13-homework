class University {
  constructor(name) {
    this.name = name;
    this.departments = [];
  }

  addDepartment(dept) {
    this.departments.push(dept);
  }

  removeDepartment(dept) {
    this.departments = this.departments.filter(d => d !== dept);
  }

  showDepartments() {
    console.log(this.departments);
  }
}

let uni = new University("TATU");

uni.addDepartment("Matematika");
uni.addDepartment("Fizika");
uni.addDepartment("Dasturlash");
uni.addDepartment("Axborot xavfsizligi");
uni.addDepartment("Telekommunikatsiya");

uni.removeDepartment("Fizika");
uni.removeDepartment("Telekommunikatsiya");

uni.showDepartments(); 