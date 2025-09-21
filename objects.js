const car = { type: "hyundai", model: "500", color: "white" };
console.log(car.color);

// to add and delete properties of object
const car1 = {};
car1.model = "400";
car1.type = "hyundai";
console.log(car1.type);

delete car.type();
console.log(car.type);

// also declare object using new keyword

const car2 = new Object();
car2.model = "400";
car2.type = "hyundai";
console.log(car2.type);



// object methods

const person = {
    firstName: "Ankit",
    lastName: "Yadav",
    fullname: function () {
        return this.firstName + " " + this.lastName;
    }
};
console.log(person.fullname());


// Object constructor

function person(first, last, age) {
    this.firstname = first;
    this.lastname = last;
    this.age = age;
}

const mymother = new person("madhuri", "Yadav", "50");

console.log(mymother.age);


// mutable and immutable object

const obj = {
    class: 12,
    sect: "A"
};
// mutable object
obj.class = 10; // changing the value of class property
console.log(obj.class); // 10


// immutable object

const obj1 = Object.freeze({
    class: 12,
    sect: "A"
});
obj1.class = 10; // error cannot assign read only property
console.log(obj1.class);


let obj = {
    item: "pen",
    price: 10
};
let op = `the  cost ${obj.item} is ${obj.price} in rupees`; // backtick during string interpolation
console.log(op);