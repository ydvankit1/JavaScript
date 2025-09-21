const letter = new Set(["a", "b", "c"]);

const lette = new Set();             //using new keyword

lette.add("a");
lette.add("b");

for (const x of lette) {
     console.log(x);
}


//        find

const letters = new Set(["a", "b", "c"]);
console.log(letters.has("d"));
