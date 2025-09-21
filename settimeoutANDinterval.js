// setTimeout (execute after specific delay)

setTimeout(() => {
    console.log("print after 2 sec");
}, 2000);

// setInterval (execute after specific interval until stopped)

let count = 0;
const intervalId = setInterval(() => {
    console.log("print after every 2 second");
    count++;
    if (count == 5) {
        clearInterval(intervalId);
        console.log("stopped");
    }
}, 2000);

