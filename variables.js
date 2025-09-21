//    var can redeclared and updated
var x = 5;
var y = 6;
var z = x + y;
console.log(z);

// let can't redeclared but updated
let x = 5;
let y = 6;
let z = x + y;
console.log(z);

// const can't redeclared and updated
const x = 5;
const y = 6;
const z = x + y;
console.log(z);

// this is also correct
var x = 5;
const y = 6;
let z = x + y;
console.log(z);

// x++ increments x to 11 (but returns 10).
// x + 1 is now 12 (but its value is ignored).
// x * 2 is 22 (since x is now 11), and this is the value assigned to y.
// So, y becomes 22.

let x = 10;
let y = (x++, x + 1, x * 2); // x++= 11, x + 1 = 12, x * 2 = 22
console.log(y); // 22



// 1. Scope:

//    - `var` is function-scoped, meaning it is accessible within the function it is declared in or globally if declared outside any function.
//    - `let` and `const` are block-scoped, meaning they are only accessible within the block (enclosed by `{}`) they are declared in.

// 2. Hoisting:

//    - `var` declarations are hoisted to the top of their scope, meaning they can be used before they are declared, but their value will be `undefined` until the declaration is reached.
//    - `let` and `const` declarations are also hoisted, but they are not initialized until their declaration is encountered in the code, leading to a "Temporal Dead Zone" error if accessed before declaration.

// example of hoisting:

// console.log(a); // undefined
// var a = 5; // var is hoisted, so this will not throw an error

// console.log(b); // ReferenceError: Cannot access 'b' before initialization
// let b = 10; // let is not hoisted in the same way, so this will throw an error

// console.log(c); // ReferenceError: Cannot access 'c' before initialization
// const c = 15; // const is also not hoisted in the same way, so this will throw an error

