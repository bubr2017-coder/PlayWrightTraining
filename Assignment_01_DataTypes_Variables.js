/*Assignment 1 — Student Information
Problem Statement Create variables to store the following information about a student:
•Student name
•Student age
•Is the student currently enrolled?
•Student grade
•Student email

Print all the values and their data types.*/

let studentName = "Uday";
let studentAge = 21;
let isEnrolled = true;
let studentGrade = "A";
let studentEmail = "uday@example.com";

console.log(studentName, typeof studentName); 
console.log(studentAge, typeof studentAge);
console.log(isEnrolled, typeof isEnrolled);
console.log(studentGrade, typeof studentGrade);
console.log(studentEmail, typeof studentEmail);

/* Assignment 2 — Identify the Data Type
Problem Statement Create variables for the following values:
100
"100"
true
undefined
null
12345678901234567890n
 */

let numbervalue=100;
let stringnumber="100";
let booleanvalue=true;
let undefined=undefined;
let nullvalue=null;
let bigIntValue=123456789123456789123n;


/*  Assignment 3 — var, let, and const
Problem Statement Create three variables:
companyName
employeeName
employeeId
Use:
• var for company name
• let for employee name
• const for employee ID
Then:
1. Print all values.
2. Reassign companyName.
3. Reassign employeeName.
4. Try to reassign employeeId.
Observe what happens.
Assignment */

var compName = "companyName";
let employeeName = "employeeName";
const empId = "employeeId";
//Print all values.
console.log("Details :  ", compName, employeeName, empId);

//Reassign companyName.
var compName = "companyrenamed"; console.log("Company Name after reassignment: ", compName);
//Reassign employeename
let employeeName = "enamechanged"; console.log("Employee Name after reassignment: ", employeeName);  // SyntaxError
//Reassign employeeId
const empId = "empIdchanged"; console.log("Employee ID after reassignment: ", empId);  // SyntaxError


/* Assignment 4 — Predict the Output
Give students the following code without the solution initially.
Problem Statement Predict the output before executing the program. */

var x = 10;
let y = 20;
const z = 30;
console.log(x);  //10
console.log(y); //20
console.log(z); //30
x = 100;
y = 200;
console.log(x); //100
console.log(y); //200
console.log(z); //30

/*
Assignment 5 — Find the Error
Problem Statement
Identify which statements will produce an error.*/
var a = 10;
a = 20;
let b = 30;
b = 40;
const c = 50;
c = 60; // error 

/*  Assignment 6 — Mixed Data Types Problem Statement
Create variables representing an employee:
Employee name
Employee ID
Salary
Is employee permanent?
Joining date
Manager name
Use appropriate primitive data types.
Print the values and their types. */
let employeeName = "Bhasker";
let employeeId = 12345;
let salary = 50000;
let isPermanent = true;
let joiningDate = "2020-01-15";
let managerName = "June"; 
console.log("employeeName: ", employeeName, typeof employeeName);
console.log("employeeId: ", employeeId, typeof employeeId);
console.log("salary: ", salary, typeof salary);
console.log("isPermanent: ", isPermanent, typeof isPermanent);
console.log("joiningDate: ", joiningDate, typeof joiningDate);
console.log("managerName: ", managerName, typeof managerName);




/*
Assignment 7 — Employee Profile Problem Statement
Create an employee profile using JavaScript variables.
Your program should store:
•Employee name
•Employee ID
•Age
•Salary
•Department
•Is employee active?
•Manager
•Employee joining date
•A very large employee reference number using BigInt
Use a suitable variable declaration (var, let, or const) for each.*/
const empname = "Reddy";
const empid = 123456;
let empage = 35;
let empsalary = 75000;
let empdepartment ='IT';
let isEmpActive =true;
let manager='Naga';
let empJoinDate="26-08-2026";
let emprefNum= 123456789789456123789456n;
console.log(empname, typeof empname,empid, typeof empid,empage, typeof empage,empsalary, typeof empsalary,empdepartment, typeof empdepartment,isEmpActive, typeof isEmpActive,manager, typeof manager,empJoinDate, typeof empJoinDate,emprefNum, typeof emprefNum);

//=============JavaScript – Find the Error Questions================
//Question 1
let name = "Rahul";
let name = "Amit";
console.log(name); // Syntax error: Identifier 'name' has already been declared

//Question 2
const age = 25;
age = 30;
console.log(age); // Type error Assignment to constant variable.

//Question 3
const city;
city = "Pune";
console.log(city); // SyntaxError: Missing initializer in const declaration

//Question 4
let salary = 50000;
salary = 60000;
console.log(salary); // No error, output: 60000

//Question 5
var company = "ABC";
var company = "XYZ";
console.log(company); // No error, output: XYZ

//Question 6
let age = 25;
var age = 30;
console.log(age); //SyntaxError: Identifier 'age' has already been declared

//Question 7
let age = 25;
age = "Twenty Five";
console.log(age); // No error, output: Twenty Five

//Question 8
const value = 100;
value = "Hello";
console.log(value); // TypeError: Assignment to constant variable.

//===============Tricky Questions==================
//Explain Output of following programs

//Question 1
var x = 10;
{var x = 20;}
console.log(x); //20

//Question2
let x = 10;
{let x = 20;}
console.log(x);//10

//Question 3
const x = 10;
{const x = 20;}
console.log(x); //10

//Question 4
let age = 25;
{let age = 30;
console.log(age); //30
}
console.log(age); //25

//Question 5
var x = 10;
{var x = 20;
console.log(x);} //20
console.log(x); //20

//Question 6
console.log(age);
let age = 25; //ReferenceError: Cannot access 'age' before initialization


//Question 7
console.log(age); // Undefined
var age = 25;

//Question 8
var x = 10;
{let x = 20;
console.log(x); //20
} console.log(x); //10

// Question 9
let x = 10;
{var x = 20;}
console.log(x); //SyntaxError: Identifier 'x' has already been declared

//Question 10
const x = 10;
{
var x = 20;
}
console.log(x); // SyntaxError: Identifier 'x' has already been declared

/*
************************Interview Questions***************************
1.What is a variable in JavaScript?
2.What is the difference between declaration and initialization?
3.What is the difference between var, let, and const?
4.Can a const variable be reassigned?
5.Can a let variable be reassigned?
6.Can a var variable be reassigned?
7.What are the seven primitive data types?
8.What is the result of typeof null?
9.Why does typeof null return "object"?
10.What is the difference between undefined and null?
11.What is BigInt?
12.How do you create a BigInt?
13.What is the purpose of Symbol?
14.What does typeof do?
15.What is Number.MAX_SAFE_INTEGER?
16.Explain Hoisting with example
17.What happens when you try to reassign a const variable?
18.Can a variable declared with let be declared again in the same scope?
19.Can a variable declared with var be declared again in the same scope?
20.Which is generally preferred for variables whose value should not change: let or const?
*/

console.log(true+true);