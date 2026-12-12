
// ==========================================
// DAY 18: OPERATORS, TYPE CONVERSION AND STRINGS
// ==========================================


// TASK 1: ARITHMETIC

// Prediction: Addition will give 22, subtraction 12,
// multiplication 85, division 3.4, remainder 2,
// and power 1419857.

console.log("TASK 1: ARITHMETIC");

let a = 17;
let b = 5;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Remainder:", a % b);
console.log("Power:", a ** b);

// Prediction: Even numbers will print Even,
// odd numbers will print Odd.

console.log("Even or Odd:");

for (let n = 1; n <= 10; n++) {
    console.log(n, n % 2 === 0 ? "Even" : "Odd");
}


// TASK 2: INCREMENT

// Prediction: count will increase or decrease
// according to the increment and decrement operators.
// Post-increment returns the old value first.
// Pre-increment returns the updated value.

console.log("TASK 2: INCREMENT");

let count = 5;

console.log("Initial:", count);

count++;
console.log("After count++:", count);

++count;
console.log("After ++count:", count);

count--;
console.log("After count--:", count);

console.log("count++ result:", count++);
console.log("After count++:", count);

console.log("++count result:", ++count);


// TASK 3: ASSIGNMENT OPERATORS

// Prediction: Values will change after every assignment.
// Final total will be 36.

console.log("TASK 3: ASSIGNMENT OPERATORS");

let total = 100;

total += 20;
console.log("After += 20:", total);

total -= 10;
console.log("After -= 10:", total);

total *= 2;
console.log("After *= 2:", total);

total /= 4;
console.log("After /= 4:", total);

total %= 7;
console.log("After %= 7:", total);

total **= 2;
console.log("After **= 2:", total);


// TASK 4: PRECEDENCE

// Prediction: Multiplication happens before addition.
// Parentheses change the order.
// Exponentiation is right-associative.

console.log("TASK 4: PRECEDENCE");

console.log("2 + 3 * 4 =", 2 + 3 * 4);
console.log("(2 + 3) * 4 =", (2 + 3) * 4);
console.log("10 - 4 - 3 =", 10 - 4 - 3);
console.log("2 ** 3 ** 2 =", 2 ** 3 ** 2);
console.log("10 / 2 * 5 =", 10 / 2 * 5);
console.log("8 % 3 * 2 =", 8 % 3 * 2);


// TASK 5: COMPARISON

// Prediction: == allows type conversion.
// === checks both value and type.
// NaN is not equal to itself.

console.log("TASK 5: COMPARISON");

console.log('5 == "5":', 5 == "5");
console.log('5 === "5":', 5 === "5");
console.log("0 == false:", 0 == false);
console.log("0 === false:", 0 === false);
console.log("null == undefined:", null == undefined);
console.log("null === undefined:", null === undefined);
console.log("NaN === NaN:", NaN === NaN);
console.log('"apple" < "banana":', "apple" < "banana");
console.log('"10" < "9":', "10" < "9");
console.log("10 < 9:", 10 < 9);


// TASK 6: LOGICAL OPERATORS AND FALSY VALUES

// Prediction: AND and OR will return values based on conditions.
// Empty string, 0, null, undefined, false and NaN are falsy.
// "0", " ", [] and {} are truthy.

console.log("TASK 6: LOGICAL OPERATORS AND FALSY VALUES");

let age = 20;
let hasId = true;

console.log("Age >= 18 AND hasId:", age >= 18 && hasId);
console.log("Age < 18 OR hasId:", age < 18 || hasId);
console.log("NOT hasId:", !hasId);

console.log('"" || "Guest":', "" || "Guest");
console.log("0 || 10:", 0 || 10);
console.log("0 ?? 10:", 0 ?? 10);
console.log('null ?? "none":', null ?? "none");

const values = [
    false,
    0,
    "",
    null,
    undefined,
    NaN,
    "0",
    " ",
    [],
    {}
];

console.log("Boolean conversions:");

values.forEach(value => {
    console.log(value, "=>", Boolean(value));
});


// TASK 7: TYPE CONVERSION

// Prediction: Number converts valid numeric strings to numbers.
// Number("42px") gives NaN, but parseInt reads 42.
// The + operator can concatenate strings.

console.log("TASK 7: TYPE CONVERSION");

console.log('Number(""):', Number(""));
console.log('Number(" 42 "):', Number(" 42 "));
console.log('Number("42px"):', Number("42px"));
console.log('parseInt("42px"):', parseInt("42px"));
console.log('parseFloat("3.14abc"):', parseFloat("3.14abc"));
console.log("Number(true):", Number(true));
console.log("Number(null):", Number(null));
console.log("Number(undefined):", Number(undefined));

console.log('"5" + 3:', "5" + 3);
console.log('"5" - 3:', "5" - 3);
console.log('"5" * "2":', "5" * "2");
console.log("true + 1:", true + 1);

// Learning: + joins strings when one operand is a string.
// Other arithmetic operators convert numeric strings to numbers.


// TASK 8: MATH AND NUMBERS

// Prediction: Math methods will round, floor, ceil,
// truncate, find maximum, square root and absolute value.
// Random numbers will be between 1 and 10.

console.log("TASK 8: MATH AND NUMBERS");

console.log("Math.round(4.5):", Math.round(4.5));
console.log("Math.floor(4.9):", Math.floor(4.9));
console.log("Math.ceil(4.1):", Math.ceil(4.1));
console.log("Math.trunc(-4.9):", Math.trunc(-4.9));
console.log("Math.max(3, 9, 1):", Math.max(3, 9, 1));
console.log("Math.sqrt(81):", Math.sqrt(81));
console.log("Math.abs(-7):", Math.abs(-7));

console.log("5 Random Numbers:");

for (let i = 1; i <= 5; i++) {
    let randomNumber = Math.floor(Math.random() * 10) + 1;
    console.log(randomNumber);
}

console.log("(3.14159).toFixed(2):", (3.14159).toFixed(2));
console.log("Type:", typeof (3.14159).toFixed(2));


// TASK 9: TEMPLATE LITERALS

// Prediction: Both concatenation and template literals
// will print the same personal introduction.
// Next year's age will be one more.

console.log("TASK 9: TEMPLATE LITERALS");

let name = "Shubham";
let personAge = 21;
let city = "Vapi";

console.log(
    "My name is " + name +
    ", I am " + personAge +
    " years old and I live in " + city + "."
);

console.log(
    `My name is ${name}, I am ${personAge} years old and I live in ${city}.`
);

console.log(`Next year I will be ${personAge + 1} years old.`);

let address = `
House No. 101
Vapi, Gujarat
India
`;

console.log("Address:", address);


// TASK 10: STRING METHODS

// Prediction: trim() will remove spaces from the beginning
// and end. String methods will return new values.
// The original text will not change.

console.log("TASK 10: STRING METHODS");

const raw = " JavaScript is Fun ";
const text = raw.trim();

console.log("Length before trim:", raw.length);
console.log("Length after trim:", text.length);

console.log("slice(0, 10):", text.slice(0, 10));
console.log("slice(-3):", text.slice(-3));
console.log('indexOf("is"):', text.indexOf("is"));
console.log('includes("Fun"):', text.includes("Fun"));
console.log('startsWith("Java"):', text.startsWith("Java"));
console.log('endsWith("Fun"):', text.endsWith("Fun"));
console.log('replace("Fun", "Awesome"):', text.replace("Fun", "Awesome"));
console.log('split(" "):', text.split(" "));
console.log('"Ha".repeat(3):', "Ha".repeat(3));

console.log("Original text again:", text);


// TASK 11: PATTERNS

// Prediction: Name will become Asha.
// Phone number will show only first two and last two digits.
// Invoice number will contain four digits.

console.log("TASK 11: PATTERNS");

// (a) Fix name
let typedName = " aSHA ";
let fixedName = typedName.trim().toLowerCase();
fixedName = fixedName.charAt(0).toUpperCase() + fixedName.slice(1);

console.log("Fixed name:", fixedName);

// (b) Mask phone number
let phone = "9876543210";
let maskedPhone = phone.slice(0, 2) + "XXXXXX" + phone.slice(-2);

console.log("Masked phone:", maskedPhone);

// (c) Invoice number
let invoiceNumber = "INV-" + String(27).padStart(4, "0");

console.log("Invoice number:", invoiceNumber);


// TASK 12: DEBUG CHALLENGE

// Prediction: Fix all 7 mistakes.
// Convert strings where arithmetic is intended,
// use strict comparison, save string method results,
// call trim(), convert fixed decimal result to number,
// handle floating-point precision and fix string quotes.

console.log("TASK 12: DEBUG CHALLENGE");

// Mistake 1: String + number gives "105".
// Fix: Convert a to Number for arithmetic.
const debugA = "10";
const debugB = 5;

console.log("Correct addition:", Number(debugA) + debugB);

// Mistake 2: Use strict equality instead of loose equality.
console.log("Strict comparison:", debugA === "10");

// Mistake 3: toUpperCase() returns a new string.
// Save the returned value.
let userName = " asha ";
userName = userName.toUpperCase();

console.log("Uppercase name:", userName);

// Mistake 4: trim is a method and needs parentheses.
console.log("Hello " + userName.trim());

// Mistake 5: toFixed() returns a string.
// Convert it to Number before adding.
const percent = 45.678;
console.log("Correct percentage addition:", Number(percent.toFixed(2)) + 1);

// Mistake 6: Floating-point calculations can be imprecise.
// Compare rounded values instead.
console.log(
    "Correct decimal comparison:",
    Number((0.1 + 0.2).toFixed(2)) === 0.3
);

// Mistake 7: Incorrect quote usage caused SyntaxError.
// Use template literals to combine the sentence safely.
console.log(`It's a "test", don't worry.`);
