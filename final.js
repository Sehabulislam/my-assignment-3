/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
var result = area/2;
console.log(result);


/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if(money >= 25000){
    console.log('Laptop');
}
else if(money >= 10000){
    console.log('Cycle');
}
else{
    console.log('Chocolate');
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here
for(var i =1; i <= lastDay; i+=1){
    if(i%3 === 0){
        console.log(i,'-','medicine');
    }
    else{
        console.log(i,'-','rest');
    }
}


/** Problem 04 - (Delete / Store) */
var fileName= 'pdfData.jpg' ;
//write your code here

if(fileName.includes('.pdf')){
    console.log('store');
}
else if(fileName.includes('.docx')){
    console.log('store');
}
else if(fileName.includes('#')){
    console.log('store');
}
else{
    console.log('Delete')
}

/** Problem 05 - ( PH Email Generator )  */

var student= { name: "mewo" , roll: 96 ,department: "cse" };
//write your code here
var emailGenerate = student.name + student.roll + '.' + student.department + '@ph.ac.bd';
console.log(emailGenerate);

/** Problem 06 :  (Current Salary )  */
var experience = 3;
var startingSalary = 15000;
//write your code here
var presentSalary = startingSalary;
for(var c = 1; c <= experience; c++){
    presentSalary = presentSalary + (presentSalary * 0.05);
} 
  console.log(presentSalary.toFixed(2));