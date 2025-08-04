/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here

var currentSalary = startingSalary * Math.pow(1.05, experience);

currentSalary = currentSalary.toFixed(2);

console.log(currentSalary)