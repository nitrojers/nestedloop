// i declared a data site

const students = [
  { id: 1,  name: "joy",     age: 20, grade: 85, passed: true,  courses: ["Math", "Physics"] },
  { id: 2,  name: "elijah",  age: 19, grade: 78, passed: true,  courses: ["English", "History"] },
  { id: 3,  name: "gaius",   age: 22, grade: 92, passed: true,  courses: ["Biology", "Chemistry"] },
  { id: 4,  name: "donatus", age: 21, grade: 40, passed: false, courses: ["Math", "Art"] },
  { id: 5,  name: "jerry",   age: 20, grade: 88, passed: true,  courses: ["Physics", "Computer Science"] },
  { id: 6,  name: "Frank",   age: 23, grade: 40, passed: true,  courses: ["Math", "Physics", "CS"] },
  { id: 7,  name: "Grace",   age: 18, grade: 72, passed: true,  courses: ["History", "English"] },
  { id: 4,  name: "john",    age: 21, grade: 40, passed: false, courses: ["Math", "Art"] }
];


const highPerformers = students.filter(student => student.grade >= 85);
console.log("1. Students with grade >= 85:", highPerformers);

const nameAndGrade = students.map(s => ({ name: s.name, grade: s.grade }));
console.log("2. Name + Grade only:", nameAndGrade);

const totalGrade = students.reduce((acc, s) => acc + s.grade, 0);
const averageGrade = (totalGrade / students.length).toFixed(1);
console.log("3. Average grade:", averageGrade); 

const sortedByAge = [...students].sort((a, b) => a.age - b.age);
console.log("4. Sorted by age (youngest first):", sortedByAge.map(s => s.name));

const hasFailed = students.some(s => !s.passed);
console.log("5. Any student failed?", hasFailed); 

const allPassed = students.every(s => s.passed);
console.log("6. Did everyone pass?", allPassed);