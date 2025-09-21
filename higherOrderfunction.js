// higher order function is a function that takes another function as an argument or returns a function as its result

1. // taking other function as argument: (callback function)

function add(x, y) {
    return x + y;
}

function higherOrderFunction(callback, x, y) {
    return callback(x, y);
}

console.log(higherOrderFunction(add, 5, 10)); // 15


2. // returning a function as result 

function mul(no) {
    return function (x) {
        return no * x;
    }
}

const mulBy2 = mul(2);
console.log(mulBy2(5)); // 10