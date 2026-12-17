
console.log("===== DAY 21: ARRAYS =====");


// ==========================================
// TASK 1: CREATE AND ACCESS
// ==========================================

// Prediction:
// First item = apple
// Last item = grape
// fruits[10] = undefined
// Length = 5
// Array.isArray = true
// typeof fruits = object

console.log("\n--- TASK 1: CREATE AND ACCESS ---");

const fruits = ["apple", "banana", "mango", "orange", "grape"];

console.log("First item:", fruits[0]);

console.log("Last item using length:", fruits[fruits.length - 1]);

console.log("Last item using at(-1):", fruits.at(-1));

console.log("Index 10:", fruits[10]);

console.log("Array length:", fruits.length);

console.log("Is array:", Array.isArray(fruits));

console.log("Type of fruits:", typeof fruits);


// ==========================================
// TASK 2: ADD AND REMOVE
// ==========================================

// Prediction:
// push and unshift return new array length.
// pop and shift return removed items.

console.log("\n--- TASK 2: ADD AND REMOVE ---");

const vegetables = ["potato", "tomato", "onion"];

console.log("Original array:", vegetables);

// Change item at index 1
vegetables[1] = "carrot";

console.log("After changing index 1:", vegetables);

// push
let pushResult = vegetables.push("cabbage");

console.log("After push:", vegetables);
console.log("Push returns:", pushResult);

// pop
let popResult = vegetables.pop();

console.log("After pop:", vegetables);
console.log("Pop returns:", popResult);

// unshift
let unshiftResult = vegetables.unshift("spinach");

console.log("After unshift:", vegetables);
console.log("Unshift returns:", unshiftResult);

// shift
let shiftResult = vegetables.shift();

console.log("After shift:", vegetables);
console.log("Shift returns:", shiftResult);

// Explanation:
// push() and unshift() return the new length.
// pop() and shift() return the removed item.


// ==========================================
// TASK 3: SLICE AND SPLICE
// ==========================================

// Prediction:
// slice creates a copy and does not change original.
// splice changes the original array.

console.log("\n--- TASK 3: SLICE AND SPLICE ---");

const numbers = [10, 20, 30, 40, 50];

console.log("Original:", numbers);

console.log("slice(1, 4):", numbers.slice(1, 4));

console.log("slice(-2):", numbers.slice(-2));

console.log("slice():", numbers.slice());

console.log("Original after slice:", numbers);

// splice(2, 1)
numbers.splice(2, 1);

console.log("After splice(2, 1):", numbers);

// splice(1, 0, 99)
numbers.splice(1, 0, 99);

console.log("After splice(1, 0, 99):", numbers);

// splice(0, 2, "a", "b")
numbers.splice(0, 2, "a", "b");

console.log('After splice(0, 2, "a", "b"):', numbers);

// Explanation:
// slice() does not change original.
// splice() changes original.


// ==========================================
// TASK 4: SEARCHING
// ==========================================

// Prediction:
// indexOf finds the position of an existing name.
// includes returns true or false.
// Duplicate name will not be added twice.

console.log("\n--- TASK 4: SEARCHING ---");

const names = ["Asha", "Rahul", "Priya", "Amit"];

console.log("Index of Rahul:", names.indexOf("Rahul"));

console.log("Index of Rohan:", names.indexOf("Rohan"));

console.log("Includes Priya:", names.includes("Priya"));

console.log("Includes Rohan:", names.includes("Rohan"));


function addName(name) {
    if (!names.includes(name)) {
        names.push(name);
        console.log(name + " added.");
    } else {
        console.log(name + " already exists.");
    }
}

addName("Rohan");
addName("Rohan");

console.log("Final names:", names);


// ==========================================
// TASK 5: REFERENCE TRAP
// ==========================================

// Prediction:
// a and b point to the same array.
// Changing b will also change a.
// Spread and slice create separate copies.

console.log("\n--- TASK 5: REFERENCE TRAP ---");

const a = [1, 2, 3];

const b = a;

b.push(4);

console.log("a after b.push(4):", a);
console.log("b:", b);

// Real copy using spread

const copySpread = [...a];

copySpread.push(5);

console.log("Spread copy:", copySpread);
console.log("Original a:", a);

// Real copy using slice

const copySlice = a.slice();

copySlice.push(6);

console.log("Slice copy:", copySlice);
console.log("Original a:", a);

// Array comparison

console.log("[1, 2] === [1, 2]:", [1, 2] === [1, 2]);

console.log("a === b:", a === b);

// Explanation:
// Two separate arrays have different references,
// so [1, 2] === [1, 2] is false.
// a and b point to the same array,
// so a === b is true.


// ==========================================
// TASK 6: JOIN, SPLIT AND CONCAT
// ==========================================

// Prediction:
// split creates an array.
// join creates a string.
// Words will be reversed to JavaScript love I.

console.log("\n--- TASK 6: JOIN, SPLIT AND CONCAT ---");

const colors = "red,green,blue";

const colorArray = colors.split(",");

console.log("Split array:", colorArray);

const joinedColors = colorArray.join(" - ");

console.log("Joined colors:", joinedColors);


// Concat two arrays

const firstArray = [1, 2, 3];

const secondArray = [4, 5, 6];

const combinedConcat = firstArray.concat(secondArray);

console.log("Using concat:", combinedConcat);


// Using spread

const combinedSpread = [...firstArray, ...secondArray];

console.log("Using spread:", combinedSpread);


// Reverse words in sentence

const sentence = "I love JavaScript";

const words = sentence.split(" ");

const reversedWords = words.reverse();

const reversedSentence = reversedWords.join(" ");

console.log("Reversed sentence:", reversedSentence);


// ==========================================
// TASK 7: SORTING
// ==========================================

// Prediction:
// sort() without a compare function sorts numbers
// alphabetically as strings.
// Correct numeric sorting uses a - b or b - a.

console.log("\n--- TASK 7: SORTING ---");

const sortNumbers = [10, 9, 1, 100];

console.log("Original:", sortNumbers);

console.log("Default sort:", sortNumbers.sort());

// Explanation:
// Default sort result is [1, 10, 100, 9].
// It compares values as strings.

const ascendingNumbers = [10, 9, 1, 100];

ascendingNumbers.sort((a, b) => a - b);

console.log("Ascending:", ascendingNumbers);


const descendingNumbers = [10, 9, 1, 100];

descendingNumbers.sort((a, b) => b - a);

console.log("Descending:", descendingNumbers);


// String sorting

const fruitsToSort = ["banana", "apple", "Cherry"];

console.log("Original fruits:", fruitsToSort);

fruitsToSort.sort();

console.log("Sorted fruits:", fruitsToSort);

// Explanation:
// Default string sorting uses Unicode order.
// Uppercase letters come before lowercase letters.
// sort() changes the original array.


// ==========================================
// TASK 8: LOOPS WITH ARRAYS
// ==========================================

// Prediction:
// Sum = 396
// Average = 66
// Highest = 91
// Lowest = 33
// Passed marks = 5

console.log("\n--- TASK 8: LOOPS WITH ARRAYS ---");

const marks = [72, 45, 88, 91, 33, 67];

let marksSum = 0;
let highest = marks[0];
let lowest = marks[0];
let passedCount = 0;

const passed = [];

for (let i = 0; i < marks.length; i++) {

    marksSum += marks[i];

    if (marks[i] > highest) {
        highest = marks[i];
    }

    if (marks[i] < lowest) {
        lowest = marks[i];
    }

    if (marks[i] >= 40) {
        passed.push(marks[i]);
        passedCount++;
    }
}

const marksAverage = marksSum / marks.length;

console.log("Sum:", marksSum);
console.log("Average:", marksAverage);
console.log("Highest:", highest);
console.log("Lowest:", lowest);
console.log("Passed count:", passedCount);
console.log("Passed marks:", passed);


// Print marks with index using for loop

console.log("Marks with index:");

for (let i = 0; i < marks.length; i++) {
    console.log("Index:", i, "Mark:", marks[i]);
}


// Print marks using for...of

console.log("Marks using for...of:");

for (const mark of marks) {
    console.log(mark);
}


// ==========================================
// TASK 9: 2D ARRAY
// ==========================================

// Prediction:
// Student totals = 240, 220, 275
// Subject averages = 78.33, 84.33, 82.33
// Highest mark = 95 at row 2, column 0

console.log("\n--- TASK 9: 2D ARRAY ---");

const scores = [
    [80, 90, 70],
    [60, 75, 85],
    [95, 88, 92]
];


// Print each row and student total

for (let i = 0; i < scores.length; i++) {

    console.log("Student row:", scores[i]);

    let studentTotal = 0;

    for (let j = 0; j < scores[i].length; j++) {
        studentTotal += scores[i][j];
    }

    console.log("Student", i + 1, "total:", studentTotal);
}


// Average of each subject

for (let j = 0; j < scores[0].length; j++) {

    let subjectTotal = 0;

    for (let i = 0; i < scores.length; i++) {
        subjectTotal += scores[i][j];
    }

    let subjectAverage = subjectTotal / scores.length;

    console.log("Subject", j + 1, "average:", subjectAverage);
}


// Find highest mark with row and column

let highestMark = scores[0][0];
let highestRow = 0;
let highestColumn = 0;

for (let i = 0; i < scores.length; i++) {

    for (let j = 0; j < scores[i].length; j++) {

        if (scores[i][j] > highestMark) {
            highestMark = scores[i][j];
            highestRow = i;
            highestColumn = j;
        }
    }
}

console.log("Highest mark:", highestMark);
console.log("Row index:", highestRow);
console.log("Column index:", highestColumn);


// ==========================================
// TASK 10: DESTRUCTURING AND SWAP
// ==========================================

// Prediction:
// first = 1
// second = 2
// rest = [3, 4, 5]
// Swap will exchange two variable values.

console.log("\n--- TASK 10: DESTRUCTURING AND SWAP ---");

const [first, second, ...rest] = [1, 2, 3, 4, 5];

console.log("First:", first);
console.log("Second:", second);
console.log("Rest:", rest);


// Swap values

let x = 10;
let y = 20;

console.log("Before swap:", x, y);

[x, y] = [y, x];

console.log("After swap:", x, y);


// ==========================================
// TASK 11: DEBUG CHALLENGE
// ==========================================

// Original code was incomplete after:
// for (let i = 0; i
//
// So the following seven common array mistakes
// are demonstrated and corrected separately.
//
// Prediction:
// Each corrected example should work as expected.

console.log("\n--- TASK 11: DEBUG CHALLENGE ---");


// Mistake 1: length is a property, not a method.

// Wrong: console.log(nums.length());
// Correct:

const nums = [10, 9, 1, 100];

console.log("Mistake 1 fixed, length:", nums.length);


// Mistake 2: Index 4 does not exist.
// Valid indexes are 0, 1, 2, 3.

console.log("Mistake 2 fixed, last item:", nums[3]);

console.log("Index 4:", nums[4]); // undefined


// Mistake 3: Default sort is not numeric sorting.
// Correct:

const sorted = [...nums].sort((a, b) => a - b);

console.log("Mistake 3 fixed, sorted:", sorted);


// Mistake 4: Assignment creates a reference, not a copy.
// Correct:

const copy = [...nums];

copy.push(200);

console.log("Mistake 4 fixed, copy:", copy);
console.log("Original nums:", nums);


// Mistake 5: splice(1) removes everything from index 1.
// Use splice(1, 1) to remove only one item.

const removedArray = [...nums];

const removed = removedArray.splice(1, 1);

console.log("Mistake 5 fixed, removed:", removed);
console.log("Array after removal:", removedArray);


// Mistake 6: Wrong loop condition can cause an error
// or an infinite loop.
// Correct loop condition:

console.log("Mistake 6 fixed:");

for (let i = 0; i < nums.length; i++) {
    console.log(nums[i]);
}


// Mistake 7: Changing a const array variable
// by reassignment causes an error.
// But changing its contents is allowed.

const safeArray = [1, 2, 3];

safeArray.push(4);

console.log("Mistake 7 fixed:", safeArray);


// ==========================================
// COMPLETED
// ==========================================

console.log("\n===== ALL DAY 21 TASKS COMPLETED =====");

