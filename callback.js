// passing callback function as an argument to another function

function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function sayGoodbye() { // callback function
    console.log("Goodbye!");
}

greet("Alice", sayGoodbye); // Output: Hello Alice Goodbye!

// In this example, the greet function takes a name and a callback function as arguments.
// It first prints a greeting message and then calls the callback function, which prints a goodbye message.
// This demonstrates how callback functions can be used to execute code after a certain task is completed.
// Callback functions are often used in asynchronous programming, such as when making API requests or handling events.
// They allow you to define what should happen after a certain operation is finished, without blocking the main thread of execution.
// This is particularly useful in JavaScript, where many operations are asynchronous by nature