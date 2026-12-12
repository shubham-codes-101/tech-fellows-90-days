
// ==========================================
// DAY 17: INTRODUCTION TO JAVASCRIPT
// ==========================================


// TASK 1: HELLO JAVASCRIPT

// Prediction: Four messages will appear in the Console.
// log, info, warn and error have different display styles.

console.log("Hello, JavaScript!");
console.info("This is an information message.");
console.warn("This is a warning message.");
console.error("This is an error message.");


// TASK 2: SCRIPT PLACEMENT AND DEFER

// Prediction:
// With defer in head: h1 element will be printed.
// Without defer in head: null will be printed because HTML is not parsed yet.
// Before closing body without defer: h1 element will be printed.

console.log("TASK 2: SCRIPT PLACEMENT AND DEFER");

console.log("H1 element:", document.querySelector("h1"));

// Actual result with defer: h1 element is found.
// To test without defer, temporarily remove defer from the script tag.
// Then test a script tag without defer just before </body>.
// Restore defer in head after testing.


// TASK 3: LET AND CONST

// Prediction: studentName, age and isStudent will print.
// age can be changed because it uses let.
// studentName cannot be changed because it uses const.

console.log("TASK 3: LET AND CONST");

const studentName = "Shubham";
let age = 21;
let isStudent = true;

console.log("Student Name:", studentName);
console.log("Age:", age);
console.log("Is Student:", isStudent);

age = 22;
console.log("Updated Age:", age);

// Error experiment:
// Uncomment the next line to test changing a const variable.
// studentName = "Rahul";

// Expected error in browser:
// TypeError: Assignment to constant variable.


// TASK 4: UNDEFINED

// Prediction: score will initially be undefined.
// After assigning 10, it will print 10.
// mentor will print null.

console.log("TASK 4: UNDEFINED");

let score;

console.log("Initial score:", score);

score = 10;
console.log("Updated score:", score);

let mentor = null;

console.log("Mentor:", mentor);
console.log("Score:", score);

// Difference:
// undefined means a variable has been declared but has no value.
// null means an intentional empty value.


// TASK 5: TYPEOF

// Prediction: string, number, boolean, undefined and object
// will be printed as their respective typeof results.
// typeof null returns "object".

console.log("TASK 5: TYPEOF");

let courseName = "JavaScript";
let marks = 85;
let passed = true;
let result;
let emptyValue = null;

console.log("String:", typeof courseName);
console.log("Number:", typeof marks);
console.log("Boolean:", typeof passed);
console.log("Undefined:", typeof result);
console.log("Null:", typeof emptyValue);

// Surprising result:
// typeof null returns "object".
// This is a historical JavaScript behavior.


// TASK 6: NUMBER QUIRKS

// Prediction:
// 0.1 + 0.2 may not be exactly 0.3.
// Division by zero gives Infinity.
// Invalid numeric conversion gives NaN.

console.log("TASK 6: NUMBER QUIRKS");

console.log("0.1 + 0.2:", 0.1 + 0.2); 
// Actual result: 0.30000000000000004

console.log("10 / 0:", 10 / 0);
// Actual result: Infinity

console.log('"abc" * 2:', "abc" * 2);
// Actual result: NaN

console.log('Number("42"):', Number("42"));
// Actual result: 42

console.log('Number("hello"):', Number("hello"));
// Actual result: NaN

console.log("typeof NaN:", typeof NaN);
// Actual result: number


// TASK 7: STRINGS

// Prediction: All three strings will print correctly.
// + joins strings. .length counts characters.
// "5" + 3 gives "53", while "5" - 3 gives 2.

console.log("TASK 7: STRINGS");

let doubleQuote = "Hello JavaScript";
let singleQuote = 'Welcome to JavaScript';
let apostrophe = "It's a beautiful day";

console.log(doubleQuote);
console.log(singleQuote);
console.log(apostrophe);

let firstName = "Shubham";
let lastName = "Singh";

let fullName = firstName + " " + lastName;

console.log("Full Name:", fullName);
console.log("Full Name Length:", fullName.length);

console.log('"5" + 3:', "5" + 3);
console.log('"5" - 3:', "5" - 3);

// Observation:
// + joins strings when one operand is a string.
// - converts numeric strings into numbers.


// TASK 8: NAMING RULES

// Prediction:
// firstName, _count and $price are valid variable names.
// 1stName, first-name and let are invalid.

// Valid variable names:

console.log("TASK 8: NAMING RULES");

let firstNameValid = "Asha";
let _count = 10;
let $price = 500;

console.log("firstName:", firstNameValid);
console.log("_count:", _count);
console.log("$price:", $price);

// Invalid examples are kept in comments because
// they would stop JavaScript from running.

// let 1stName = "Asha";
// Error: SyntaxError because variable names cannot start with a number.

// let first-name = "Asha";
// Error: SyntaxError because hyphens are not allowed in variable names.

// let let = "JavaScript";
// Error: SyntaxError because let is a reserved keyword.


// TASK 9: PROMPT

// Prediction: prompt returns a string.
// Number() converts the answer into a number.
// If Cancel is pressed, prompt returns null.

console.log("TASK 9: PROMPT");

let userAge = prompt("Enter your age:");

console.log("Original answer:", userAge);
console.log("Original type:", typeof userAge);

let convertedAge = Number(userAge);

console.log("Converted age:", convertedAge);
console.log("Converted type:", typeof convertedAge);

let birthYear = 2026 - convertedAge;

console.log("Birth year:", birthYear);

// Cancel observation:
// When Cancel is pressed, prompt returns null.
// Number(null) becomes 0.
// Therefore, the calculation gives 2026.
// A Cancel response should not be treated as a real age.


// TASK 10: DEBUG CHALLENGE

// Prediction: The original code contains 6 mistakes.
// Syntax errors must be fixed before JavaScript can run.
// Corrected code should print the expected student details.

console.log("TASK 10: DEBUG CHALLENGE");

// Mistake 1:
// let age = 20;
// let age = 25;
// Error: SyntaxError: Identifier 'age' has already been declared.
// Reason: The same let variable cannot be declared twice in the same scope.
// Fix: Declare it once and update its value.

const debugStudentName = "Asha";
let debugAge = 20;
debugAge = 25;

// Mistake 2:
// const city = "Pune";
// city = "Delhi";
// Error: TypeError: Assignment to constant variable.
// Reason: A const variable cannot be reassigned.
// Fix: Use let if the value needs to change.

let city = "Pune";
city = "Delhi";

// Mistake 3:
// let 2ndCourse = "Node";
// Error: SyntaxError: Invalid or unexpected token.
// Reason: Variable names cannot start with a number.
// Fix: Start the variable name with a letter.

let secondCourse = "Node";

// Mistake 4:
// let isStudent = True;
// Error: ReferenceError: True is not defined.
// Reason: JavaScript boolean values are lowercase.
// Fix: Use true.

let isStudentDebug = true;

// Mistake 5:
// console.log("Name: " + nme);
// Error: ReferenceError: nme is not defined.
// Reason: The variable name is incorrect.
// Fix: Use debugStudentName.

console.log("Name: " + debugStudentName);

// Mistake 6:
// console.Log("City: " + city);
// Error: TypeError: console.Log is not a function.
// Reason: JavaScript is case-sensitive.
// Fix: Use console.log.

console.log("City: " + city);

console.log("Age:", debugAge);
console.log("Second Course:", secondCourse);
console.log("Is Student:", isStudentDebug);
