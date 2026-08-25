/* Hoisting is the behavior to access the variables and functions before they are declared. 
Hoisting means declare the variable and function at the top of the scope before execution.
In JavaScript, variable and function declarations are hoisted to the top of their containing scope during the compilation phase. 
This means that you can use variables and functions before they are actually declared in the code.

*/

console.log(x);
var x=100;  // No temporal dead zone for var, it is hoisted to the top of the scope and initialized with undefined
console.log(x);


console.log(y);  //error/ reference error
let y=200; //temporal dead zone
console.log(y);
