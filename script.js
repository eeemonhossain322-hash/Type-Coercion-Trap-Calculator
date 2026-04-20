let a = "30";
let b = "0";
let numA = +a;
let numB = +b;
// console.log(`My name is ${numB}. I'm ${numA} years old.`);
if (Number.isNaN(numA) || Number.isNaN(numB)) {
  console.log("Error: Input must be a valid number.");
} else {
  let operator = "/";
  if (operator === "+") {
    console.log(numA + numB);
  } else if (operator === "-") {
    console.log(numA - numB);
  } else if (operator === '*') {
    console.log(numA * numB);
  } else if (operator === '/') {
    if (numB === 0) {
        console.log("Error: Cannot divide by zero.");
    } else {
        console.log(numA / numB )
    }
  }
}
