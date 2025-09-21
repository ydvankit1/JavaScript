
// before arrow function in es5 we used to write function like this

function greet() {
    console.log("Hello, World!");
}
greet();

//  arrow function comes in es6- ECMA-SCRIPT-6

let myfun = (a, b) => a * b;
console.log(myfun(2, 4));

const arrfun = ((a, b) => { // Arrow function
    return a + b;
});

const arrfun1 = (a, b) => { // Arrow function
    return a + b;
};

let y = arrfun(4, 6);
console.log(y);

