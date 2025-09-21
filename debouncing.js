// debounce function is the higher order function that take fuction and delay as arguments
// and returns a new function that will only execute the original function after the specified delay
// if the new function is called again before the delay has passed, the previous call is cancelled and the timer is reset.


function debounc(func, delay) { // control the execution of the program 
    let timeout;
    return function (...args) { //takes any number of arguments wait for the delay and then call the original function
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            func.apply(this, args); // call original function with provided cotext and arguments 
        }, delay);
    };
}
function search(query) {
    console.log("Searching for:", query);
}
const dSrch = debounc(search, 100);
dSrch("Hello");
dSrch("Hello, ");
dSrch("Hello, World!");  // output will be "Searching for: Hello, World!" after 100ms