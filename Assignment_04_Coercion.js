//Problem 1 — UI Price and Quantity. A product page returns the following values as strings:
let price = "500";
let quantity = "3";
let totalprice = (Number(price) * Number(quantity));
console.log(totalprice);  // Expected Output:1500



//Problem 2 — UI Price + Tax The UI returns:
let price = "1000";
let tax = "200";
//Calculate the final price. Expected Output: 1200
let finalPice =(Number(price) + Number(tax));
console.log(finalPice);  // Expected Output: 1200


//Problem 3 — Understand + Coercion Consider:
let actual = "100";
let expected = 20;
//What will be the output of:
console.log(actual + expected); //10020


//Problem 4 — Understand - CoercionConsider:
let actual = "100";
let expected = 20;
//What will be the output of:
console.log(actual - expected); //80


//Problem 5 — UI Value and Assertion A UI displays: 100
//The automation code receives it as:
let actualPrice = "100";
let expectedPrice = 100;
//Check the result of:
console.log(actualPrice == expectedPrice); true
console.log(actualPrice === expectedPrice); false


//Problem 6 — Fix the Assertion The following automation code is failing:
let actualPrice = "500";
let expectedPrice = 500;
console.log(actualPrice === expectedPrice);
//Modify the code so that the assertion gives: true
console.log(Number(actualPrice) === expectedPrice);  // true


// Problem 7 — Environment Variable An automation framework reads the timeout from an environment variable:
let timeout = "30000";
console.log(typeof timeout); //string
//Convert it into a number and print: The value Its data type Expected Output: 30000 number
let timeoutnum=Number(timeout);
console.log(typeof timeoutnum); //string


//Problem 8 — Order ID An API returns:
let orderId = 12345;
//Convert the order ID into a string and create: ORDER-12345
let orderStr=String(orderId);
console.log(orderStr);


// Problem 9 — Boolean API Value An API returns:
let status = "true";
//Convert this value into an actual Boolean.
let stat=Boolean(status)
console.log(typeof stat);


//Problem 10 — Input Field Value A Playwright test retrieves a quantity from an input field:
let quantity = "5";
//The expected quantity is: 
let expectedQuantity = Number(quantity); // Expected Output: 5
console.log(expectedQuantity);


//Problem 11 — Calculate Cart Total An e-commerce application provides:
let price = "799";
let quantity = "2";
let discount = "100";
//Calculate:  (price × quantity) - discount  Expected Output: 1498 
let cartTotal= ((price * quantity) - discount);
console.log(cartTotal);  // Expected Output: 1498