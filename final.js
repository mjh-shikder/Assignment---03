/** Problem -01 ( Divide the Asset ) */
var area = 2060;
//write your code here

var eachWillGet = area / 2;

console.log(eachWillGet);




/** Problem -02 ( Cycle or Laptop ) */
var money = 9999;
//write your code here

if (money >= 25000) {
    console.log('Laptop');
}

else if (money >= 10000) {
    console.log('Cycle')
}

else {
    console.log('Chocolate')
}




/** Problem -03 ( Medicine Planner ) */
var lastDay = 6;
//write your code here

for (var i = 1; i <= lastDay; i++) {
    if (i % 3 === 0) {
        console.log(i, '- medicine')
    }
    else {
        console.log(i, '- rest')
    }
}




/** Problem 04 - (Delete / Store) */
var fileName = "slipdf.txt";
//write your code here

if (fileName.startsWith('#')) {
    console.log('Store')
}

else if (fileName.toLowerCase().endsWith('.pdf')) {
    console.log('Store')
}

else if (fileName.toLowerCase().endsWith('.docx')) {
    console.log('Store')
}

else {
    console.log('Delete')
}



/** Problem 05 - ( PH Email Generator )  */
var student = { name: "mewo", roll: 96, department: "cse" };
//write your code here

console.log(student.name + student.roll + '.' + student.department + '@ph.ac.bd')




/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here

var currentSalary = startingSalary * Math.pow(1.05, experience);

currentSalary = currentSalary.toFixed(2);

console.log(currentSalary)
