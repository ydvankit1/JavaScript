// closure in JavaScript

// closure is a feature in JavaScript where an inner function has 
// access to the outer function's variables even after the outer function has returned.
//  This allows keep counter private and only change it using the returned function. This is useful for data encapsulation and creating private variables.


function outer() {
  let counter = 0; // lexical scope - static scope where varible defined
  return function inner() {
    counter++;
    console.log(counter);
  };
}

const increment = outer();         // similar to a static variable in C/C++
increment(); //1
increment(); //2

