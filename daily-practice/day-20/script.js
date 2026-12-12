
console.log("===== DAY 20: LOOPS =====");


// ==========================================
// TASK 1: FOR LOOP
// ==========================================

console.log("\n--- TASK 1: FOR LOOP ---");

// Prediction:
// First loop prints 1 to 10.
// Second loop prints 10 to 1.
// Third loop prints even numbers 2 to 20.
// Fourth loop prints multiples of 5 up to 50.

console.log("Numbers 1 to 10:");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

console.log("Numbers 10 to 1:");

for (let i = 10; i >= 1; i--) {
    console.log(i);
}

console.log("Even numbers 2 to 20:");

for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}

console.log("Multiples of 5:");

for (let i = 5; i <= 50; i += 5) {
    console.log(i);
}


// ==========================================
// TASK 2: SUM, AVERAGE AND FACTORIAL
// ==========================================

console.log("\n--- TASK 2: SUM AND FACTORIAL ---");

// Prediction:
// Sum 1 to 100 = 5050.
// Sum of even numbers = 2550.
// Average 1 to 10 = 5.5.
// 5 factorial = 120.

let sum = 0;

for (let i = 1; i <= 100; i++) {
    sum += i;
}

console.log("Sum 1 to 100:", sum);


let evenSum = 0;

for (let i = 2; i <= 100; i += 2) {
    evenSum += i;
}

console.log("Sum of even numbers:", evenSum);


let total = 0;

for (let i = 1; i <= 10; i++) {
    total += i;
}

let average = total / 10;

console.log("Average 1 to 10:", average);


let factorial = 1;

for (let i = 5; i >= 1; i--) {
    factorial *= i;
}

console.log("5 Factorial:", factorial);


// ==========================================
// TASK 3: WHILE LOOP
// ==========================================

console.log("\n--- TASK 3: WHILE LOOP ---");

// Prediction:
// Doubling values: 1, 2, 4, 8 ... 512.
// Total printed values = 10.
// Digits in 98765 = 5.

let n = 1;
let count = 0;

while (n <= 1000) {
    console.log("Value:", n);
    n *= 2;
    count++;
}

console.log("Total values printed:", count);


// Count digits

let num = 98765;
let digitCount = 0;

while (num > 0) {
    num = Math.floor(num / 10);
    digitCount++;
}

console.log("Digits in 98765:", digitCount);


// ==========================================
// TASK 4: DO WHILE MENU
// ==========================================

console.log("\n--- TASK 4: DO WHILE MENU ---");

// Prediction:
// Menu repeats until option 3.
// Option 1 says Hello.
// Option 2 generates random number.
// Cancel exits the menu.

let choice;

do {
    let input = prompt(
        "Choose an option:\n" +
        "1 = Say Hello\n" +
        "2 = Random number (1 to 100)\n" +
        "3 = Exit"
    );

    if (input === null) {
        console.log("Menu cancelled.");
        break;
    }

    choice = Number(input);

    switch (choice) {
        case 1:
            console.log("Hello!");
            break;

        case 2:
            console.log(
                "Random number:",
                Math.floor(Math.random() * 100) + 1
            );
            break;

        case 3:
            console.log("Exiting menu.");
            break;

        default:
            console.log("Invalid option. Choose 1, 2 or 3.");
    }

} while (choice !== 3);


// ==========================================
// TASK 5: BREAK AND CONTINUE
// ==========================================

console.log("\n--- TASK 5: BREAK AND CONTINUE ---");

// Prediction:
// Multiples of 3 will be skipped.
// First number divisible by both 7 and 9 = 63.

console.log("Numbers 1 to 20 excluding multiples of 3:");

for (let i = 1; i <= 20; i++) {

    if (i % 3 === 0) {
        continue;
    }

    console.log(i);
}


console.log("First number divisible by 7 and 9:");

for (let i = 1; i <= 100; i++) {

    if (i % 7 === 0 && i % 9 === 0) {
        console.log(i);
        break;
    }
}


// ==========================================
// TASK 6: NESTED LOOPS
// ==========================================

console.log("\n--- TASK 6: NESTED LOOPS ---");

// Prediction:
// Multiplication grid will have 5 rows and 5 columns.
// Triangle, inverted triangle and pyramid will print stars.

console.log("5 x 5 Multiplication Grid:");

for (let i = 1; i <= 5; i++) {

    let line = "";

    for (let j = 1; j <= 5; j++) {
        line += String(i * j).padStart(4, " ");
    }

    console.log(line);
}


// Right triangle

console.log("Right Triangle:");

for (let i = 1; i <= 5; i++) {

    let line = "";

    for (let j = 1; j <= i; j++) {
        line += "* ";
    }

    console.log(line);
}


// Inverted triangle

console.log("Inverted Triangle:");

for (let i = 5; i >= 1; i--) {

    let line = "";

    for (let j = 1; j <= i; j++) {
        line += "* ";
    }

    console.log(line);
}


// Centered pyramid

console.log("Centered Pyramid:");

for (let i = 1; i <= 5; i++) {

    let line = "";

    for (let j = 1; j <= 5 - i; j++) {
        line += " ";
    }

    for (let j = 1; j <= (2 * i - 1); j++) {
        line += "*";
    }

    console.log(line);
}


// ==========================================
// TASK 7: LOOPS WITH STRINGS
// ==========================================

console.log("\n--- TASK 7: LOOPS WITH STRINGS ---");

// Prediction:
// JavaScript will reverse the string.
// Hello World has 3 vowels.
// madam, level and Madam are palindromes.
// hello is not a palindrome.


// Reverse string

let original = "JavaScript";
let reversed = "";

for (let i = original.length - 1; i >= 0; i--) {
    reversed += original[i];
}

console.log("Original:", original);
console.log("Reversed:", reversed);


// Count vowels

let text = "Hello World";
let vowels = "aeiou";
let vowelCount = 0;

for (let i = 0; i < text.length; i++) {

    if (vowels.includes(text[i].toLowerCase())) {
        vowelCount++;
    }
}

console.log("Vowels in Hello World:", vowelCount);


// Palindrome check

function isPalindrome(word) {

    let cleanWord = word.toLowerCase();
    let reverseWord = "";

    for (let i = cleanWord.length - 1; i >= 0; i--) {
        reverseWord += cleanWord[i];
    }

    return cleanWord === reverseWord;
}

console.log("madam:", isPalindrome("madam"));
console.log("level:", isPalindrome("level"));
console.log("hello:", isPalindrome("hello"));
console.log("Madam:", isPalindrome("Madam"));


// ==========================================
// TASK 8: VALIDATION LOOP
// ==========================================

console.log("\n--- TASK 8: VALIDATION LOOP ---");

// Prediction:
// Loop will repeat until a valid number from 1 to 10 is entered.
// Cancel will stop the loop.
// Invalid attempts will be counted.

let invalidAttempts = 0;

while (true) {

    let input = prompt("Enter a number between 1 and 10:");

    if (input === null) {
        console.log("User cancelled.");
        break;
    }

    if (input.trim() === "") {
        console.log("Error: Input cannot be empty.");
        invalidAttempts++;
        continue;
    }

    let value = Number(input);

    if (Number.isNaN(value)) {
        console.log("Error: Please enter a valid number.");
        invalidAttempts++;
        continue;
    }

    if (value < 1 || value > 10) {
        console.log("Error: Number must be between 1 and 10.");
        invalidAttempts++;
        continue;
    }

    console.log("Valid number:", value);
    break;
}

console.log("Invalid attempts:", invalidAttempts);


// ==========================================
// TASK 9: DIGITS AND PRIMES
// ==========================================

console.log("\n--- TASK 9: DIGITS AND PRIMES ---");

// Prediction:
// Sum of digits of 4823 = 17.
// Reverse of 12345 = 54321.
// 17 and 29 are prime.
// 18 and 1 are not prime.


// Sum of digits

let digitNumber = 4823;
let digitSum = 0;

while (digitNumber > 0) {

    let digit = digitNumber % 10;
    digitSum += digit;

    digitNumber = Math.floor(digitNumber / 10);
}

console.log("Sum of digits of 4823:", digitSum);


// Reverse number

let originalNumber = 12345;
let reverseNumber = 0;

while (originalNumber > 0) {

    let digit = originalNumber % 10;

    reverseNumber = reverseNumber * 10 + digit;

    originalNumber = Math.floor(originalNumber / 10);
}

console.log("Reverse of 12345:", reverseNumber);


// Prime number check

function checkPrime(number) {

    if (number <= 1) {
        return false;
    }

    for (let i = 2; i <= Math.sqrt(number); i++) {

        if (number % i === 0) {
            return false;
        }
    }

    return true;
}

console.log("17 is prime:", checkPrime(17));
console.log("18 is prime:", checkPrime(18));
console.log("29 is prime:", checkPrime(29));
console.log("1 is prime:", checkPrime(1));


// ==========================================
// TASK 10: DEBUG CHALLENGE
// ==========================================

console.log("\n--- TASK 10: DEBUG CHALLENGE ---");

// The original debug code is incomplete in the assignment.
// These are 7 common loop mistakes with their corrections.
// Prediction: Each corrected example should give the expected output.


// Mistake 1: Wrong starting condition
// Wrong: for (let i = 1; i >= 5; i++)
// Correct:

console.log("Mistake 1 fixed:");

for (let i = 1; i <= 5; i++) {
    console.log(i);
}


// Mistake 2: Wrong update direction
// Wrong: for (let i = 5; i >= 1; i++)
// Correct:

console.log("Mistake 2 fixed:");

for (let i = 5; i >= 1; i--) {
    console.log(i);
}


// Mistake 3: Infinite while loop
// Wrong: while (i <= 5) without increasing i
// Correct:

console.log("Mistake 3 fixed:");

let a = 1;

while (a <= 5) {
    console.log(a);
    a++;
}


// Mistake 4: Wrong condition in while loop
// Wrong: while (i > 5) when starting from 1
// Correct:

console.log("Mistake 4 fixed:");

let b = 1;

while (b <= 5) {
    console.log(b);
    b++;
}


// Mistake 5: continue placed incorrectly
// Correct: Skip even numbers.

console.log("Mistake 5 fixed:");

for (let i = 1; i <= 10; i++) {

    if (i % 2 === 0) {
        continue;
    }

    console.log(i);
}


// Mistake 6: Missing break in switch inside loop
// Correct:

console.log("Mistake 6 fixed:");

for (let i = 1; i <= 3; i++) {

    switch (i) {
        case 1:
            console.log("One");
            break;

        case 2:
            console.log("Two");
            break;

        case 3:
            console.log("Three");
            break;
    }
}


// Mistake 7: Wrong factorial initialization
// Wrong: let fact = 0;
// Correct:

console.log("Mistake 7 fixed:");

let fact = 1;

for (let i = 1; i <= 5; i++) {
    fact *= i;
}

console.log("Factorial of 5:", fact);


console.log("\n===== ALL DAY 20 TASKS COMPLETED =====");
