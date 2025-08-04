/** Problem 06 :  (Current Salary )  */
var experience = 3;
var startingSalary = 15000;
//write your code here
var presentSalary = startingSalary;
for(var c = 1; c <= experience; c++){
    presentSalary = presentSalary + (presentSalary * 0.05);
} 
  console.log(presentSalary.toFixed(2));