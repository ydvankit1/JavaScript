// Create a Map

const frui = new Map([
    ["apples", 500],
    ["bananas", 300],
    ["oranges", 200]
]);


// map methods

const fruit = new Map();

fruit.set("apple", 500);
fruit.set("mango", 600);

console.log(fruit.get("apple"));

console.log(fruit.size);

console.log(fruit.delete("apple"));

console.log(fruit.clear);     //remove all element

console.log(fruit.has("apple"));    //  to find pair


// ITERATING OVER MAPARRAY

const fruits = new Map();
fruits.set("apple", 500);
fruits.set("mango", 600);
fruits.set("banana", 300);
fruits.forEach((value, key) => {                          // printing each eleamnt
    console.log(`the price of ${key} is ${value}`)
});

//  filter method in map

const filteredfruits = new Map();
fruits.forEach((value, key) => {
    if (value > 300) {
        filteredfruits.set(key, value);
    }
});

filteredfruits.forEach((value, key) => {
    console.log(`price of ${key} is ${value}`);
});


// reduce method in array

const fruits1 = new Map();

fruits1.set("apple", 500);
fruits1.set("mango", 600);
fruits1.set("banana", 300);

const totalValue = Array.from(fruits1.values()).reduce((sum, value) => sum + value, 0);   // sum store addition of all value
const averageValue = totalValue / fruits1.size;

console.log(`The average value of all fruits1 is ${averageValue.toFixed(2)}`);


// Map Array Method using Function

const arr = [1, 2, 3, 4, 5];
const newArr = arr.map(myFunc);
console.log(newArr);

function myFunc(val) {
    return val * 2;
}

// Map Array Method using Arrow Function

const arr1 = [1, 2, 3, 4, 5];
const newArray1 = arr1.map((val) => {
    return val * 2;
})
console.log(newArray1); // [ 2, 4, 6, 8, 10 ]
console.log(arr1); // [ 1, 2, 3, 4, 5 ]

// reduce method

// On the first call, if no initialValue is provided, acc is the first element of the array (1), and val is the second element (2).
// Then the return value (1 + 2 = 3) becomes the new acc, and it continues through the array.


const arr2 = [1, 2, 3, 4, 5];
let sum = arr2.reduce((acc, val) => { // sm is accumulator initially 0, val is current value
    return acc + val;
});
console.log(sum);  // 15

// filter method in array

const tarr = [1, 2, 3, 4];
const narr = tarr.filter((val) => {
    return val > 2;
})
console.log(narr) // [ 3, 4 ]
console.log(tarr) // [ 1, 2, 3, 4 ]


// map vs forEach


const arry = [1, 2, 3, 4, 5];
const narry = arry.map((val) => { // map creates a new array with the results of calling a provided function on every element in the calling array
    return val * 2;
})
console.log(narry);

arry.forEach((val) => { // forEach executes a provided function once for each array element, but does not create a new array
    console.log(val * 2);
})
