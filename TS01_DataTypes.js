/* Variables 
Name of the storage location is called a variable. A variable is a named storage for data. 
A variable can be declared using the var, let, or const keywords. 
The var keyword is used to declare a variable that can be reassigned, 
while the let keyword is used to declare a variable that can be reassigned but has block scope. 
The const keyword is used to declare a variable that cannot be reassigned and has block scope.

-----
JS  is dynamic language and we dont need to define the type of the data

1. Primitive data type 
======================
1. number
2. string
3. boolean
4. undefined
5. null
after es6
6. BigInt ( NA for Automation testing)
7. Symbol ( NA for Automation testing)

2. Non-Primitive data type
==========================
1. Object
2. Array
3. Function
*/

console.log("-----Data Types in JS------");
let num = 10; // number
console.log("Data type of num is: " + typeof num, num);    // 1byte = 8 bits , 8bytes = 64 bits     
num = 10.5; // number
console.log(num);


num = "Hello"; // string
let string = "Hello"; // string
let string1 = 'Hello'; // string
let templateString = `Hello`; // string  can store the payload 
console.log("Data type of num is: " + typeof num);  //type of operator is used to find the data type of a variable

num = true; // boolean
console.log("Data type of num is: " + typeof num);

let num12;
console.log("Data type of num12 is: " + typeof num12);

let nullvalue = null;
console.log("Data type of nullvalue is: " + typeof nullvalue); /// Legacy bug in JS, null is an object but it should be null


// To get the maximum and minimum value of a number in JS, we can use the Number object.
console.log(Number.MIN_SAFE_INTEGER);
console.log(Number.MAX_SAFE_INTEGER);

// Big Int is a new data type that was introduced in ES2020. It is used to represent integers that are larger than the maximum safe integer value in JavaScript.
// suffix with n represents big int
let bnum=123456789156789878787877n;
console.log("Data type of bnum is: " + typeof bnum);


// Template string
let year=2026;
let requestpayload=`{
"name":"uday",
"year":"${year}"
}`;



// Symbol Type. It used to create unique keys in JS objects. It is a primitive data type that was introduced in ES6.
let sym1=Symbol("key1");
let sym2=Symbol("key2");
console.log("Data type of sym1 is: " + typeof sym1);
console.log("Data type of sym2 is: " + typeof sym2);
console.log(sym1==sym2); // false, because each symbol is unique

let userinfo={
name:"uday",
year:2026
};

userinfo.address="Hyderabad";
console.log(userinfo);
userinfo[sym1]="Bangalore";
console.log(userinfo);
userinfo.sym1="Chennai"; // this will create a new property with the name "sym1" and value "Chennai"        
console.log(userinfo);
userinfo[sym1]="Banga";
console.log(userinfo);