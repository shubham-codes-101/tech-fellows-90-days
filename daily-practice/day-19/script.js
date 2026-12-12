
console.log("===== DAY 19: CONDITIONALS =====");


// ==========================================
// TASK 1: IF AND ELSE
// ==========================================

console.log("\n--- TASK 1: IF AND ELSE ---");

function checkAge(age) {
    age = Number(age);

    if (Number.isNaN(age)) {
        console.log("Invalid age");
    } else if (age >= 18) {
        console.log("Adult");
    } else {
        console.log("Minor");
    }
}

// Test results:
// 17 -> Minor
// 18 -> Adult
// 19 -> Adult
// abc -> Invalid age

checkAge(17);
checkAge(18);
checkAge(19);
checkAge("abc");


// ==========================================
// TASK 2: ELSE IF
// ==========================================

console.log("\n--- TASK 2: ELSE IF ---");

function checkTemperature(temp) {
    if (temp <= 0) {
        console.log(temp + "°C: Freezing");
    } else if (temp <= 15) {
        console.log(temp + "°C: Cold");
    } else if (temp <= 30) {
        console.log(temp + "°C: Pleasant");
    } else {
        console.log(temp + "°C: Hot");
    }
}

// Test results:
// 0 -> Freezing
// 15 -> Cold
// 30 -> Pleasant
// 31 -> Hot

checkTemperature(0);
checkTemperature(15);
checkTemperature(30);
checkTemperature(31);

// Wrong order demonstration:
// If temp <= 30 is checked first,
// 0 and 15 will incorrectly become Pleasant.

function wrongTemperatureCheck(temp) {
    if (temp <= 30) {
        console.log(temp + "°C: Pleasant (Wrong result)");
    } else if (temp <= 15) {
        console.log(temp + "°C: Cold");
    } else if (temp <= 0) {
        console.log(temp + "°C: Freezing");
    } else {
        console.log(temp + "°C: Hot");
    }
}

console.log("Wrong order example:");
wrongTemperatureCheck(0);
wrongTemperatureCheck(15);


// ==========================================
// TASK 3: LOGICAL OPERATORS
// ==========================================

console.log("\n--- TASK 3: LOGICAL OPERATORS ---");

// Driving eligibility

function checkDriving(age, hasLicense) {
    if (age >= 18 && hasLicense === true) {
        console.log("Allowed to drive");
    } else {
        console.log("Not allowed to drive");
    }
}

// Four test combinations:
// 20, true -> Allowed
// 20, false -> Not allowed
// 16, true -> Not allowed
// 16, false -> Not allowed

checkDriving(20, true);
checkDriving(20, false);
checkDriving(16, true);
checkDriving(16, false);


// Ticket price

function calculateTicket(age, isStudent) {
    if (age < 5) {
        console.log("Free ticket");
    } else if (isStudent === true || age >= 60) {
        console.log("Discounted ticket");
    } else {
        console.log("Full price ticket");
    }
}

// Six test cases:
// 3, false -> Free
// 10, true -> Discount
// 25, true -> Discount
// 65, false -> Discount
// 30, false -> Full price
// 60, false -> Discount

calculateTicket(3, false);
calculateTicket(10, true);
calculateTicket(25, true);
calculateTicket(65, false);
calculateTicket(30, false);
calculateTicket(60, false);


// ==========================================
// TASK 4: RANGE CHECK AND LEAP YEAR
// ==========================================

console.log("\n--- TASK 4: RANGE CHECK ---");

function checkRange(number) {
    if (number >= 1 && number <= 100) {
        console.log(number + " is within range");
    } else {
        console.log(number + " is outside range");
    }
}

// Test results:
// 0 -> Outside range
// 1 -> Within range
// 100 -> Within range
// 101 -> Outside range

checkRange(0);
checkRange(1);
checkRange(100);
checkRange(101);


// Leap year check

console.log("\nLeap Year Check:");

function checkLeapYear(year) {
    if (year % 400 === 0) {
        console.log(year + " is a leap year");
    } else if (year % 100 === 0) {
        console.log(year + " is not a leap year");
    } else if (year % 4 === 0) {
        console.log(year + " is a leap year");
    } else {
        console.log(year + " is not a leap year");
    }
}

// Test results:
// 1900 -> Not a leap year
// 2000 -> Leap year
// 2024 -> Leap year
// 2026 -> Not a leap year

checkLeapYear(1900);
checkLeapYear(2000);
checkLeapYear(2024);
checkLeapYear(2026);


// ==========================================
// TASK 5: FIZZBUZZ
// ==========================================

console.log("\n--- TASK 5: FIZZBUZZ ---");

function fizzBuzz(number) {
    if (number % 3 === 0 && number % 5 === 0) {
        console.log(number + ": FizzBuzz");
    } else if (number % 3 === 0) {
        console.log(number + ": Fizz");
    } else if (number % 5 === 0) {
        console.log(number + ": Buzz");
    } else {
        console.log(number + ": " + number);
    }
}

// Test results:
// 15 -> FizzBuzz
// 9 -> Fizz
// 10 -> Buzz
// 7 -> 7

fizzBuzz(15);
fizzBuzz(9);
fizzBuzz(10);
fizzBuzz(7);

// Wrong order example:
// Checking divisibility by 3 first means 15
// will print Fizz instead of FizzBuzz.

function wrongFizzBuzz(number) {
    if (number % 3 === 0) {
        console.log(number + ": Fizz (Wrong)");
    } else if (number % 5 === 0) {
        console.log(number + ": Buzz");
    } else if (number % 3 === 0 && number % 5 === 0) {
        console.log(number + ": FizzBuzz");
    }
}

console.log("Wrong FizzBuzz example:");
wrongFizzBuzz(15);


// ==========================================
// TASK 6: SWITCH STATEMENT
// ==========================================

console.log("\n--- TASK 6: SWITCH ---");

// Day of the week

function checkDay(day) {
    switch (day) {
        case 1:
            console.log("Monday");
            break;
        case 2:
            console.log("Tuesday");
            break;
        case 3:
            console.log("Wednesday");
            break;
        case 4:
            console.log("Thursday");
            break;
        case 5:
            console.log("Friday");
            break;
        case 6:
            console.log("Saturday: Weekend");
            break;
        case 7:
            console.log("Sunday: Weekend");
            break;
        default:
            console.log("Invalid day");
    }
}

// Test values: 1 to 7

checkDay(1);
checkDay(2);
checkDay(3);
checkDay(4);
checkDay(5);
checkDay(6);
checkDay(7);


// Month days

console.log("\nMonth Days:");

function checkMonth(month) {
    switch (month) {
        case 1:
        case 3:
        case 5:
        case 7:
        case 8:
        case 10:
        case 12:
            console.log("31 days");
            break;

        case 4:
        case 6:
        case 9:
        case 11:
            console.log("30 days");
            break;

        case 2:
            console.log("February: 28 days");
            break;

        default:
            console.log("Invalid month");
    }
}

// Number() is used to convert prompt input
// from a string into a number.

checkMonth(Number("1"));
checkMonth(Number("4"));
checkMonth(Number("2"));
checkMonth(Number("13"));


// ==========================================
// TASK 7: TERNARY OPERATOR
// ==========================================

console.log("\n--- TASK 7: TERNARY OPERATOR ---");

// Pass or fail

function checkResult(marks) {
    const result = marks >= 40 ? "Pass" : "Fail";
    console.log(marks + " marks: " + result);
}

// Test results:
// 40 -> Pass
// 39 -> Fail

checkResult(40);
checkResult(39);


// Even or odd

function checkEvenOdd(number) {
    const result = number % 2 === 0 ? "Even" : "Odd";
    console.log(number + ": " + result);
}

checkEvenOdd(4);
checkEvenOdd(7);


// Delivery charge

function deliveryCharge(total) {
    const charge = total >= 500 ? 0 : 40;
    console.log("Total: " + total + ", Delivery charge: " + charge);
}

deliveryCharge(500);
deliveryCharge(300);


// Same delivery example using if/else

function deliveryChargeIfElse(total) {
    let charge;

    if (total >= 500) {
        charge = 0;
    } else {
        charge = 40;
    }

    console.log("Using if/else: " + charge);
}

deliveryChargeIfElse(500);
deliveryChargeIfElse(300);

// Nested ternary example:
// const result = marks >= 40 ? "Pass" : marks >= 35 ? "Grace" : "Fail";
// Nested ternary can become difficult to read.
// if/else is clearer for multiple conditions.


// ==========================================
// TASK 8: USERNAME VALIDATION
// ==========================================

console.log("\n--- TASK 8: USERNAME VALIDATION ---");

function validateUsername(username) {
    if (username === null || username === "") {
        console.log("Error: Username is required");
    } else if (username.length < 3) {
        console.log("Error: Username must be at least 3 characters");
    } else if (username.length > 12) {
        console.log("Error: Username cannot be more than 12 characters");
    } else if (username.includes(" ")) {
        console.log("Error: Username cannot contain spaces");
    } else {
        console.log("Valid username: " + username);
    }
}

// Test results:
// Cancel (null) -> Required error
// Empty string -> Required error
// "ab" -> Minimum length error
// "asha sharma" -> Spaces error
// "asha123" -> Valid username
// "abcdefghijkl" -> Valid username (12 characters)
// "abcdefghijklm" -> Maximum length error

validateUsername(null);
validateUsername("");
validateUsername("ab");
validateUsername("asha sharma");
validateUsername("asha123");
validateUsername("abcdefghijkl");
validateUsername("abcdefghijklm");


// ==========================================
// TASK 9: TRUTHY AND FALSY VALUES
// ==========================================

console.log("\n--- TASK 9: TRUTHY AND FALSY ---");

const values = [
    0,
    "0",
    "",
    [],
    null,
    NaN,
    "false",
    " "
];

values.forEach(function(value) {
    console.log(
        value,
        "=>",
        Boolean(value)
    );
});

// Results:
// 0       -> false
// "0"     -> true
// ""      -> false
// []      -> true
// null    -> false
// NaN     -> false
// "false" -> true
// " "     -> true

// Why if(age) can be a problem:
// If age is 0, JavaScript treats it as false.
// But 0 can be a valid age value.
// Use age !== null or a proper validation check
// when zero should be accepted.

let age = 0;

if (age) {
    console.log("Age exists");
} else {
    console.log("Age is treated as falsy");
}


// ==========================================
// TASK 10: DEBUG CHALLENGE
// ==========================================

console.log("\n--- TASK 10: DEBUG CHALLENGE ---");

// Error 1: Assignment instead of comparison
// Wrong: if (age = 18)
// Correct:

let testAge = 18;

if (testAge === 18) {
    console.log("Error 1 fixed: Age is 18");
}


// Error 2: Incomplete logical condition
// Wrong: age > 12 && < 20
// Correct:

if (testAge > 12 && testAge < 20) {
    console.log("Error 2 fixed: Age is between 12 and 20");
}


// Error 3: Incorrect OR condition
// Wrong: age === 18 || 20
// Correct:

if (testAge === 18 || testAge === 20) {
    console.log("Error 3 fixed: Age is 18 or 20");
}


// Error 4: Semicolon after if
// Wrong: if (testAge === 18);
// Correct:

if (testAge === 18) {
    console.log("Error 4 fixed: If condition works correctly");
}


// Error 5: Missing break in switch

let dayNumber = 2;

switch (dayNumber) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    default:
        console.log("Invalid day");
}


// Error 6: String case instead of number

let selectedNumber = 3;

switch (selectedNumber) {
    case 1:
        console.log("One");
        break;

    case 2:
        console.log("Two");
        break;

    case 3:
        console.log("Error 6 fixed: Three");
        break;

    default:
        console.log("Invalid number");
}


// Error 7: Missing false expression in ternary

let marks = 75;

let result = marks >= 40 ? "Pass" : "Fail";

console.log("Error 7 fixed: " + result);


console.log("\n===== ALL DAY 19 TASKS COMPLETED =====");
