// An iterator is an object that enables traversal through a collection(like an array or list) one element at a time
// iterator functions is a special type of function that returns an iterator object.
// An iterator object is an object that implements the iterator protocol, which consists of a next()
// method that returns an object with two properties: value and done.
// The value property is the next value in the sequence, and the done property is a boolean

function createIterator(arr) {
    let index = 0;
    return {
        next: function () {   // iteration handle manually
            if (index < arr.length) {
                return { value: arr[index++], done: false };
            } else {
                return { value: undefined, done: true };
            }
        }
    };
}

const iterator = createIterator(['a', 'b', 'c']);

console.log(iterator.next()); // { value: 'a', done: false }
console.log(iterator.next()); // { value: 'b', done: false }
console.log(iterator.next()); // { value: 'c', done: false }
console.log(iterator.next()); // { value: undefined, done: true }



// A generator is a special type of function (declared with function*) that can pause its execution and resume later.
// A generator function is declared with function* and uses yield to return values one at a time. 
// Each call to .next() resumes execution until the next yield.

function* noGenerator() { // * is used to define a generator function
    yield 1; // yield 1 is used to pause the function and return a value
    // The next time the function is called, it resumes from where it left off (iteration automatically handle by yield)
    yield 2;
    yield 3;
}
const gen = noGenerator(); // gen is an iterator object that can be used to iterate over the values yielded by the generator function
console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }
console.log(gen.next()); // { value: 3, done: false }
console.log(gen.next()); // { value: undefined, done: true }
