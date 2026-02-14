// JavaScript(ES6) Advanced Concepts Assignment 2
// Topics Covered
// Array Advanced Methods
// JavaScript Behind the Scenes
// Destructuring, Rest & Spread Operators


// Section 1: Array Advanced Methods (Deep Practice)
// Task 1.1 – map vs forEach vs reduce (Behavior Study)
// Create the same data transformation using:
// map
// forEach
// reduce
// Requirements:
// Use your own dataset (numbers or objects)
// Log intermediate steps inside each method
// Clearly show how data flows differently
// Do not explain in text. The logs must tell the story


// Sample dataset: Array of numbers
const numbers = [1, 2, 3, 4, 5];

// using map
const mapResult = numbers.map(num => {
    console.log(`map → input: ${num}, output: ${num * 2}`);
    return num * 2;
});

//using forEach
let forEachResult = [];

numbers.forEach(num => {
    console.log(`forEach → input: ${num}, pushed: ${num * 2}`);
    forEachResult.push(num * 2);
});

console.log("forEach result:", forEachResult);

// using reduce
const reduceResult = numbers.reduce((acc, cur) => {
    console.log(`reduce → accumulator: ${acc}, current: ${cur}, new accumulator: ${acc + cur}`);
    return acc + cur;
}, 0);

console.log("reduce result:", reduceResult);



//Task 1.2 – filter + reduce Combination
// Build a small program that:
// Filters data based on a condition you define
// Aggregates the filtered result using reduce
// Constraint:
// You must change the condition at least twice and re-run the program
// Show how output changes


// Sample dataset: Array of objects representing products
const products = [
    { name: "Laptop", price: 56000, category: "Electronics" },
    { name: "Phone", price: 50000, category: "Electronics" },
    { name: "Shirt", price: 1200, category: "Clothing" },
    { name: "Book", price: 300, category: "Education" },
    { name: "Headphones", price: 2000, category: "Electronics" }
]

// Condition 1: filter products with price greater than 10000
const expProducts = products.filter(product => {

    const pass = product.price > 10000;

    console.log(
        `Filtering -> Product: ${product.name}, Price: ${product.price}, Condition: price > 10000, Pass: ${pass}`
    );

    return pass; // REQUIRED
});


// Aggregating the filtered result using reduce
const totalExpensive = expProducts.reduce((acc, product) => {

    const newAcc = acc + product.price;

    console.log(
        `Reducing -> Accumulator: ${acc}, Current Product: ${product.name}, Price: ${product.price}, New Accumulator: ${newAcc}`
    );

    return newAcc; // REQUIRED

}, 0); // REQUIRED initial value

console.log("Total price of expensive products:", totalExpensive);


// Condition 2: filter products in the "Electronics" category
const electronicProducts = products.filter(product => {

    const pass = product.category === "Electronics";

    console.log(
        `Filtering -> Product: ${product.name}, Condition: category is "Electronics", Pass: ${pass}`
    );

    return pass; // REQUIRED
});

// Aggregating the filtered result using reduce
const totalElectronics = electronicProducts.reduce((acc, product) => {

    const newAcc = acc + 1;

    console.log(
        `Reducing -> Accumulator: ${acc}, Current Product: ${product.name}, Category: ${product.category}, New Accumulator: ${newAcc}`
    );

    return newAcc;

}, 0);

console.log("Total electronics products:", totalElectronics);



// Section 2: JavaScript Behind the Scenes
// Task 2.1 – Hoisting Reality Check
// Write code that:
// Uses variables and functions before declaration
// Mixes var , let , const , and function declarations
// Requirement:
// Wrap risky code in try/catch
// Log what runs, what fails, and in which order

// var (hoisted)
console.log("Value of a before declaration:", a);
var a = 10;

// let
try {
    console.log("Value of b before declaration:", b);
} catch (error) {
    console.log("Error accessing b:", error.message);
}
let b = 22;

// const
try {
    console.log("Value of c before declaration:", c);
} catch (error) {
    console.log("Error accessing c:", error.message);
}
const c = 33;

// function declaration (hoisted)
console.log("Calling function before declaration:");
hoistedFunc();

function hoistedFunc() {
    console.log("I am a hoisted function!");
}

// Task 2.2 – Call Stack Observation
// Create multiple nested function calls that:
// Log entry and exit points
// Clearly show execution order
// Add one asynchronous operation and observe the difference.


function outerFunction() {
    console.log("Entered outerFunction");

    function innerFunction() {
        console.log("Entered innerFunction");

        setTimeout(() => {
            console.log("Async task inside innerFunction");
        }, 0);

        console.log("Exiting innerFunction"); //even if we are giving 0 ms, it will be executed after the synchronous code
    }

    innerFunction();
    console.log("Exiting outerFunction");
}

outerFunction();
console.log("Program end");

// Task 2.3 – Closure Proof
// Create a function that:
// Returns another function
// Uses variables from the outer scope
// Change the outer variables after creation and observe results.


function outer() {
    let outerVar = "I am coming from outer scope";

    function inner() {
        console.log("Inner sees:", outerVar);
    }

    // Change after inner is created
    outerVar = "Outer variable changed AFTER inner creation";

    return inner;
}

const innerFunc = outer();
innerFunc();

// Section 3: Destructuring, Rest & Spread Operators
// Task 3.1 – Destructuring with Defaults
// Create an object and:
// Destructure properties with default values
// Intentionally omit some properties
// Log results and observe behavior.

const user = {
    name: "Moiz",
    age: 23,
    // city is intentionally omitted

};

const { name, age, city = "Unknown City" } = user;

console.log("Name:", name);
console.log("Age:", age);
console.log("City:", city); // should log "Unknown city" due to default value

// Task 3.2 – Rest Operator in Functions
// Write a function that:
// Accepts an unknown number of arguments
// Processes them meaningfully (not just logging)
// Demonstrate behavior with different argument counts.

function sumAll(...numbers) {

    const sum = numbers.reduce((acc, num) => acc + num, 0);

    console.log(`Summing numbers: ${numbers.join(", ")} -> Result: ${sum}`);

}

sumAll(1, 2, 3); // Should log: Summing numbers: 1, 2, 3 -> Result: 6
sumAll(10, 20); // Should log: Summing numbers: 10, 20 -> Result: 30
sumAll(100, 2300, 23, 400) // Should log: Summing numbers: 100, 2300, 23, 400 -> Result: 2823


// Task 3.3 – Spread Operator & References (Important)
// Demonstrate the difference between:
// Shallow copy using spread
// Direct reference assignment
// Modify nested values and observe effects

const original = {
    name: "Original object",
    nested: {
        value: "Nested Value"
    }
}

// Shallow copy using spread
const shallowCopy = { ...original };

// Direct reference assignment
const referenceCopy = original;

// Modifying nested value in shallow copy
shallowCopy.nested.value = "Changed in shallow copy";

console.log("Original after modifying shallow copy:", original.nested.value);

referenceCopy.nested.value = "Changed in reference copy";

console.log("Original after modifying reference copy:", original.nested.value);



// Final Project (Medium → Hard)
// JavaScript Data Processor App
// Build a small JavaScript data-processing app that:
// Accepts a dataset (array of objects you design)
// Uses map, filter, reduce together
// Applies destructuring and spread for transformations
// Demonstrates at least one closure
// Logs execution flow clearly
// Proof of Work Requirements:
// Add a section called Experiment Logs
// Log at least 3 behaviors that surprised you during execution
// These logs must be based on real runs

// Sample dataset
const employees = [
    { name: "Moiz", department: "Software Engineering", salary: 50000 },
    { name: "Rayan", department: "Accountant", salary: 45000 },
    { name: "Zaid", department: "Manager", salary: 65000 }
];

// Closure for bonus calculation
function bonusCalculator(bonusRate) {
    return (salary) => salary + salary * bonusRate;
}

// Data processing app
function processEmployeeData(data) {

    console.log("\n--- START PROCESSING ---\n");

    // STEP 1: Filter
    const highEarners = data.filter(employee => {
        const pass = employee.salary > 50000;
        console.log(
            `Filtering → ${employee.name}, Salary: ${employee.salary}, Pass: ${pass}`
        );
        return pass;
    });

    // STEP 2: Map (destructuring + spread)
    const addBonus = bonusCalculator(0.10);

    const updatedEmployees = highEarners.map(employee => {
        const { name, salary } = employee;
        const newSalary = addBonus(salary);

        console.log(
            `Mapping → ${name}, Old Salary: ${salary}, New Salary: ${newSalary}`
        );

        return {
            ...employee,
            salary: newSalary
        };
    });

    // STEP 3: Reduce (total salary)
    const totalSalary = updatedEmployees.reduce((acc, employee) => {
        console.log(
            `Reducing → Acc: ${acc}, Adding: ${employee.salary}`
        );
        return acc + employee.salary;
    }, 0);

    console.log("\n--- FINAL RESULT ---");
    console.log("Updated Employees:", updatedEmployees);
    console.log("Total Salary After Bonus:", totalSalary);

    // EXPERIMENT LOGS
    console.log("\n--- EXPERIMENT LOGS ---");
    console.log("1. Filter returned nothing until I explicitly returned a boolean.");
    console.log("2. Spread created new objects but nested references would still persist.");
    console.log("3. Closure retained bonusRate even after outer function finished.");

    console.log("\n--- END PROCESSING ---\n");
}

// Run the app
processEmployeeData(employees);
