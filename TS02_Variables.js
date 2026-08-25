/* Variables 
Name of the storage location is called a variable. A variable is a named storage for data. 
A variable can be declared using the var, let, or const keywords. 
The var keyword is used to declare a variable that can be reassigned, 
while the let keyword is used to declare a variable that can be reassigned but has block scope. 
The const keyword is used to declare a variable that cannot be reassigned and has block scope.



var
===============
- Scope: Global or function scope
- var is fully hoisted
- redeclaration is allowed
- reassignment is allowed

let
===============
- Scope: Global + Block scope
- for mutable data use let
- redeclaration is not allowed
- reassignment is allowed

const
===============
- Scope: Block scope
- for Immutable data use const
- redeclaration is not allowed
- reassignment is not allowed

*/ 




variables();

   //console.log("java: Global"+java);
   // console.log("js: "+js);
    //console.log("ts: "+ts); 

   //=======Var 

   var a=10
   console.log("1st"+a); 
   
   function varScope(){
    var a=20;
    console.log("2nd"+a); 
    if(true){
        var a=30;
        console.log("3rd"+a); 
    }
    console.log("4th"+a);
   }
   varScope();

// block scope for var, let and const
if(true){   
    var a=40;
    let b=50;
    const c=60;
    console.log("var a: "+a);
    console.log("let b: "+b);
    console.log("const c: "+c); 

}
     console.log("var a: "+a);
  //  console.log("let b: "+b);
    //console.log("const c: "+c); 

   //=======Let

   let b=10
   console.log("1st"+b);
   function letScope(){
    let b=20;
    console.log("2nd"+b);
    if(true){
        let b=30;
        console.log("3rd"+b);
    }
    console.log("4th"+b);
    }
    letScope();

    