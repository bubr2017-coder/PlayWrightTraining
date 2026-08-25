
//function declaration
function sample1(){
console.log("This is sample1 function");
};
sample1();

//Annonymous function or expression function
let sample2=function(){
console.log("This is sample2 function");

};
sample2();

//Arrow function
let sample3=()=>{
console.log("This is sample3 function");
};
sample3();
/*
Any variable with in function is function scope
Var is function scope and let and const are block scope
*/

function variables(){
    var java='oldversion';
    let js='newversion';
    const ts='latestversion';

    console.log("java: "+java);
    console.log("js: "+js);
    console.log("ts: "+ts); 
}


 

