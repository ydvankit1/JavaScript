// string containing date and time

const d = new Date("2021-03-25T00:00:00Z"); // UTC date and time
console.log(d.getFullYear()); // Outputs: 2021
console.log(d.getMonth()); // Outputs: 2 (March, as months are 0-indexed)
console.log(d.getDate()); // Outputs: 25
console.log(d.getDay()); // Outputs: 4 (Thursday, as days are 0-indexed)
console.log(d.getHours()); // Outputs: 0 (midnight)
console.log(d.getMinutes()); // Outputs: 0
console.log(d.getSeconds()); // Outputs: 0
console.log(d.getMilliseconds()); // Outputs: 0

const d1 = new Date();
console.log(d1); // Outputs: current date and time

// Set the date

d.setFullYear(2020, 11, 3);

const dateString = "2021-03-25";


// convert date string to milliseconds since January 1, 1970

// Using Date.parse()
const milliseconds1 = Date.parse(dateString);
console.log(milliseconds1); // Outputs milliseconds since January 1, 1970


const millisec = dateString.getTime();
console.log(millisec); // Outputs milliseconds since January 1, 1970

