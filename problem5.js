/** Problem 05 - ( PH Email Generator )  */
var student= { name: "mowo" , roll: 96 ,department: "cse" };
//write your code here
var emailGenerate = student.name + student.roll + student.department + '.' + '@ph.ac.bd';
console.log(emailGenerate);