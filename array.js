// Method1
const cars = ["BMW", "AUDI", "LAMBO"];
console.log(cars);

// Method2
const name = [];
name[0] = "Ankit";
name[1] = 20;
console.log(name);

// Method3
const animal = new Array("volvo", "bmw");
console.log(animal);
let length = animal.length;
console.log(length)
console.log(animal[animal.length - 1]);

// loop in array

const num12 = ["Apple", "Banana", "Orange"];
let flen = num12.length;
for (let i = 0; i < flen; i++) {
  console.log(num12[i], '\n');
  // console.log('\n');
  // console.log('\b');
}

// adding array element

const fruit = ["Apple"];
fruit.push("Banana");       // end add
console.log(fruit);
delete (fruit[1]);
console.log(fruit);
fruit.pop();   // end delete
console.log(fruit);
fruit.push("Orange");
fruit.shift();    // delete from start
console.log(fruit);
fruit.unshift("Mango");    // add to start
console.log(fruit);

// nested loop

const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] }
  ]
}

for (let i in myObj.cars) {
  console.log(myObj.cars[i].name)
  for (let j in myObj.cars[i].models) {
    console.log(myObj.cars[i].models[j]);
  }
  console.log('\n');
}

// sorting and reverse in array

const fruits = ["Mango", "Orange", "Apple"];
fruits.sort();
console.log(fruits); // [ 'Apple', 'Mango', 'Orange' ]
fruits.reverse();
console.log(fruits); // [ 'Apple', 'Orange', 'Mango' ]


// num.toSorted();   // return new array
// num.toReversed();     // return new array


// Ascending order (a - b):

// If the result is negative (a < b), a comes before b.
// If the result is zero, their order stays the same.
// If the result is positive (a > b), b comes before a.


// Descending order (b - a):

// If the result is negative (b < a), b comes before a (so a comes first).
// If the result is zero, their order stays the same.
// If the result is positive (b > a), a comes before b (so b comes first).


const num = [120, 34, 67];
num.sort((a, b) => a - b);                   // sort in ascending order
console.log(num); // [34, 67, 120]
num.sort((a, b) => b - a);                     // sort in descending order
console.log(num); // [120, 67, 34]


// foreach method

const num1 = [1, 2, 3, 4, 5];
num1.forEach((element) => {
  console.log(element);   // print element only
});
num1.forEach((element, index) => {
  console.log(element, index); // element and index both print
});

num1.forEach((element, index) => { // cant change this to (index, element) because clalback element taking value first then index always
  console.log(index, element); // to print in reverse order
});
