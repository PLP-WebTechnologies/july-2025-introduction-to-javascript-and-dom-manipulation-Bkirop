/*******************************************************
 * Part 1: Variable Declarations and Conditionals
 *******************************************************/
let userName = "Brian"; 
let userAge = 22;

// Simple conditional
if (userAge >= 18) {
  console.log(`${userName} is an adult.`);
} else {
  console.log(`${userName} is a minor.`);
}

/*******************************************************
 * Part 2: Custom Functions
 *******************************************************/

// Function 1: Display a greeting message
function showGreeting() {
  document.getElementById("outputBox").innerText = `Hello, ${userName}! Welcome to the project demo.`;
}

// Function 2: Calculate sum of numbers 1 to N
function calculateSum(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  document.getElementById("outputBox").innerText = `The sum of numbers from 1 to ${n} is: ${sum}`;
}

/*******************************************************
 * Part 3: Loops
 *******************************************************/

// Example 1: For loop - Generate number list
function generateNumberList() {
  let list = document.getElementById("numberList");
  list.innerHTML = ""; // Clear previous list

  for (let i = 1; i <= 10; i++) {
    let li = document.createElement("li");
    li.innerText = `Number: ${i}`;
    list.appendChild(li);
  }
}

// Example 2: While loop - Count down in console
function countdown(start) {
  let num = start;
  while (num > 0) {
    console.log(`Countdown: ${num}`);
    num--;
  }
}

/*******************************************************
 * Part 4: DOM Interactions
 *******************************************************/

// Interaction 1: Button click event to show greeting
document.getElementById("greetBtn").addEventListener("click", showGreeting);

// Interaction 2: Button click event to calculate sum
document.getElementById("calcBtn").addEventListener("click", function() {
  calculateSum(10);
});

// Interaction 3: Button click event to generate list
document.getElementById("generateListBtn").addEventListener("click", generateNumberList);

// Extra: Run a countdown in console automatically
countdown(5);
