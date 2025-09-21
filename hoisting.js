// make code more readable and hoisting is use to move the function declaration to the top of its scope

console.log(add(5, 3)); // call add() before its declaration

function add(a, b) {
    return a + b;
}

greet(); // Calls the function before its declaration

function greet() {
    console.log("Hello, World!");
}

x = 5; // Assign value to x before its declaration
console.log(x); // 5
var x;

console.log(a); // This will log 'undefined' due to hoisting and var is function-scoped
// var declarations are hoisted with undefined, but not their initializations
var a = 10;

// cause Temporal Dead Zone (TDZ) for let-'b' and const-'c' let and  const are block scope variable
// Accessing them before declaration will throw a ReferenceError

console.log(b); // This will throw a ReferenceError because 'b' is not hoisted
// let declarations are not hoisted in the same way as var
let b = 10;

console.log(c); // This will throw a ReferenceError because 'c' is not hoisted
// const declarations are not hoisted in the same way as var
const c = 10;

