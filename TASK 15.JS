function display(result) {
    console.log("Result is: " + result);
}

// Main function
function calculate(num1, num2, callback) {
    let sum = num1 + num2;
    callback(sum); 
}
calculate(10, 20, display);

//ALGORITHM
// Start
// Create a function calculate that accepts two numbers and a callback function
// Inside calculate, add the two numbers
// Call the callback function and pass the result
// Create a callback function display to print the result
// Call calculate function and pass numbers and display function
// Stop