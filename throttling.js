// throttling is a middleware that limits the number of requests from a user
// within a certain time frame. It is useful for preventing abuse of APIs or services.


function throttling(func, limit) {
    let lastCall = 0;
    return function (...args) {
        const now = Date.now();
        if (now - lastCall >= limit) {
            lastCall = now;
            return func.apply(this, args);
        }
    };
}
function apiCall(data) {
    console.log("API called with data:", data);
}
const throttledApiCall = throttling(apiCall, 2000); // 2 seconds limit
throttledApiCall("Request 1"); // This will execute immediately because it is first call
throttledApiCall("Request 2"); // This will not execute because it is within the 2 seconds limit
setTimeout(() => throttledApiCall("Request 3"), 1000); // This
// will not execute because it is within the 2 seconds limit
setTimeout(() => throttledApiCall("Request 4"), 3000); // This
// will execute because it is after the 2 seconds limit
