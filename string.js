let text = "Visit W3Schools!";
let n = text.search("W3Schools");

console.log(n);

let str = "Hello World!";
str.search("World"); // Returns 6 (the position of the first match)
str.search("world"); // Returns -1 (not found)
str.search("Hello"); // Returns 0 (the position of the first match)
str.search("o"); // Returns 4 (the position of the first match)
str.search("l"); // Returns 2 (the position of the first match)
