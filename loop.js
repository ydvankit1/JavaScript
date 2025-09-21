// for loop

const tname = ["Ank", "Yad", "it", "av"];
for (let i = 0; i < tname.length; i++) {
  console.log(tname[i]);
}


// for in - use when index order is not important mainly in objects

const person = { fname: "Ankit", lname: "Yadav" };
for (let x in person) {
  console.log(person[x]);
}


let string = "AnkitYadav";          //return the index number of each char in string
for (let x in string) {
  console.log(x);
}


// for of loop

let string1 = "AnkitYadav";        // return the char of string
for (let x of string1) {
  console.log(x);
}


const name1 = ["Ank", "Yad", "it", "av"];         // return all element of array
for (let x of name1) {
  console.log(x);
}

//  do while

let i = 1;
do {
  i += 1;
  console.log(i);
} while (i <= 5)


// for loop with var and let ( only when a closure (like in setTimeout) captures the variable for later use.)

for (let i = 0; i < 3; i++) {// let creates a new scope/binding for each iteration because it is block-scoped
  // This will log the current value of i after 1 second (callback remind perv val of i)
  setTimeout(() => {
    console.log(i); // print 0,1,2
  }, 1000);
}

for (var j = 0; j < 3; j++) { // var does not create a new scope/binding for each iteration, so it shares the same i variable
  // This will log the final value of i after 1 second  
  // because var is function-scoped, it will be 3 after the loop completes
  // and all setTimeout callbacks will see the same value of i
  setTimeout(() => {
    console.log(j); // print 3,3,3
  }, 1000);
}
