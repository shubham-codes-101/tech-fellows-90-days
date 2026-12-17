
// DAY 22 DAILY TASKS: OBJECTS

console.log("========== DAY 22: OBJECTS ==========");


// TASK 1: CREATE AN OBJECT

console.log("\n========== TASK 1: CREATE AN OBJECT ==========");

// Prediction: Object ki properties dot notation se access hongi.

const student = {
    name: "Shubham",
    age: 21,
    city: "Vapi",
    isStudent: true,
    skills: ["HTML", "CSS", "JavaScript"],
    address: {
        city: "Vapi",
        pincode: 396191
    }
};

console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("City:", student.city);
console.log("Is Student:", student.isStudent);
console.log("Skills:", student.skills);
console.log("Address:", student.address);
console.log("Whole Student Object:", student);
console.log("Type of student:", typeof student);


// TASK 2: BRACKET NOTATION

console.log("\n========== TASK 2: BRACKET NOTATION ==========");

// Prediction: student[key] age property dega,
// lekin student.key undefined dega.

console.log("Name using brackets:", student["name"]);

const key = "age";

console.log("Using student[key]:", student[key]);
console.log("Using student.key:", student.key);

// Property name containing a space
student["favourite color"] = "Blue";

console.log("Favourite color:", student["favourite color"]);

// Property that does not exist
console.log("Missing property:", student.country);


// TASK 3: ADD, CHANGE AND DELETE

console.log("\n========== TASK 3: ADD, CHANGE AND DELETE ==========");

// Prediction: Email add hoga, age change hogi,
// aur city property delete ho jayegi.

student.email = "shubham@example.com";

console.log("After adding email:", student);

student.age = 22;

console.log("After changing age:", student);

delete student.city;

console.log("After deleting city:", student);

console.log("Email exists:", "email" in student);
console.log("City exists:", Object.hasOwn(student, "city"));

// Prediction: const object ko dobara assign karne par TypeError aayega.

try {
    student = {};
} catch (error) {
    console.log("Reassignment error:", error.message);
}

// Error example:
// TypeError: Assignment to constant variable.


// TASK 4: NESTED DATA AND OPTIONAL CHAINING

console.log("\n========== TASK 4: NESTED DATA AND OPTIONAL CHAINING ==========");

// Prediction: Nested city aur second skill print honge.
// Missing job property access karne par TypeError aayega.

console.log("Address city:", student.address.city);
console.log("Second skill:", student.skills[1]);

try {
    console.log(student.job.title);
} catch (error) {
    console.log("Nested property error:", error.message);
}

// Error example:
// TypeError: Cannot read properties of undefined (reading 'title')

// Fix using optional chaining and nullish coalescing
console.log("Job title:", student.job?.title ?? "Unknown");


// TASK 5: KEYS, VALUES AND ENTRIES

console.log("\n========== TASK 5: KEYS, VALUES AND ENTRIES ==========");

// Prediction: Object.keys keys, Object.values values,
// aur Object.entries key-value pairs return karega.

const product = {
    name: "Laptop",
    price: 55000,
    stock: 12,
    category: "Electronics"
};

console.log("Object keys:", Object.keys(product));
console.log("Object values:", Object.values(product));
console.log("Object entries:", Object.entries(product));

console.log("Property count:", Object.keys(product).length);

// Loop using for...in
console.log("Using for...in:");

for (const key in product) {
    console.log(key, ":", product[key]);
}

// Loop using Object.entries()
console.log("Using Object.entries():");

for (const [key, value] of Object.entries(product)) {
    console.log(key, ":", value);
}

// Build a string
const productDescription = Object.entries(product)
    .map(([key, value]) => `${key}: ${value}`)
    .join(" | ");

console.log("Product description:", productDescription);


// TASK 6: ARRAY OF OBJECTS

console.log("\n========== TASK 6: ARRAY OF OBJECTS ==========");

// Prediction: Four students print honge.
// Highest marks wale student ka naam milega.

const students = [
    { name: "Amit", marks: 85 },
    { name: "Priya", marks: 92 },
    { name: "Rahul", marks: 78 },
    { name: "Neha", marks: 88 }
];

console.log("Original students:");
console.table(students);

// Print all names
console.log("Student names:");

for (const studentItem of students) {
    console.log(studentItem.name);
}

// Find student with highest marks
const highestStudent = students.reduce((highest, current) => {
    return current.marks > highest.marks ? current : highest;
});

console.log("Highest marks student:", highestStudent);

// Add a new student
students.push({ name: "Rohan", marks: 95 });

console.log("After adding Rohan:");
console.table(students);

// Remove a student by name
const removeIndex = students.findIndex(
    studentItem => studentItem.name === "Rahul"
);

if (removeIndex !== -1) {
    students.splice(removeIndex, 1);
}

console.log("After removing Rahul:");
console.table(students);


// TASK 7: SORTING OBJECTS

console.log("\n========== TASK 7: SORTING OBJECTS ==========");

// Prediction: Copy ka order change hoga,
// original students array ka order same rahega.

// Copy array
const sortedStudents = [...students];

// Highest marks to lowest
sortedStudents.sort((a, b) => b.marks - a.marks);

console.log("Sorted by highest marks:");
console.table(sortedStudents);

// Sort names A to Z
const nameSortedStudents = [...students];

nameSortedStudents.sort((a, b) =>
    a.name.localeCompare(b.name)
);

console.log("Sorted by name A to Z:");
console.table(nameSortedStudents);

// Original array
console.log("Original array remains unchanged:");
console.table(students);


// TASK 8: COPYING AND MERGING

console.log("\n========== TASK 8: COPYING AND MERGING ==========");

// Prediction: b.x change karne par a.x bhi 2 ho jayega.

const a = { x: 1 };
const b = a;

b.x = 2;

console.log("Original a after changing b:", a);

// Copy using spread
const copiedA = { ...a };

copiedA.x = 10;

console.log("Copied object:", copiedA);
console.log("Original a:", a);

// Merge objects
const defaults = {
    theme: "light",
    fontSize: 16
};

const userSettings = {
    theme: "dark"
};

const settings = {
    ...defaults,
    ...userSettings
};

console.log("Merged settings:", settings);

// New student object with increased age
const olderStudent = {
    ...student,
    age: student.age + 1
};

console.log("Original student age:", student.age);
console.log("Older student age:", olderStudent.age);

// Shallow copy problem with nested object
const copy = { ...student };

copy.address.city = "Surat";

console.log("Original address after shallow copy change:", student.address);
console.log("Copied address:", copy.address);

// Fix using structuredClone
const deepCopy = structuredClone(student);

deepCopy.address.city = "Ahmedabad";

console.log("Original after deep copy change:", student.address);
console.log("Deep copy address:", deepCopy.address);


// TASK 9: JSON

console.log("\n========== TASK 9: JSON ==========");

// Prediction: stringify object ko JSON text mein convert karega.

const jsonText = JSON.stringify(student);

console.log("JSON text:", jsonText);

// JSON with indentation
const formattedJSON = JSON.stringify(student, null, 2);

console.log("Formatted JSON:");
console.log(formattedJSON);

// Convert JSON back to object
const parsedStudent = JSON.parse(jsonText);

console.log("Parsed student name:", parsedStudent.name);

// Invalid JSON example
try {
    JSON.parse("{'a': 1}");
} catch (error) {
    console.log("Invalid JSON error:", error.message);
}

// Error example:
// SyntaxError: Expected property name or '}' in JSON at position 1
// (Exact wording can differ between browsers.)

// Undefined property in JSON
student.temporaryData = undefined;

const jsonWithUndefined = JSON.stringify(student);

console.log("JSON with undefined property:", jsonWithUndefined);
console.log(
    "Temporary data in JSON:",
    jsonWithUndefined.includes("temporaryData")
);

// Undefined object properties are omitted by JSON.stringify.


// TASK 10: WORD COUNTER

console.log("\n========== TASK 10: WORD COUNTER ==========");

// Prediction: apple = 3, banana = 2, mango = 1.

const text = "apple banana apple mango banana apple";

const words = text.split(" ");
const counts = {};

for (const word of words) {
    counts[word] = (counts[word] || 0) + 1;
}

console.log("Word counts:", counts);

// Find most frequent word
let mostFrequentWord = "";
let highestCount = 0;

for (const word in counts) {
    if (counts[word] > highestCount) {
        highestCount = counts[word];
        mostFrequentWord = word;
    }
}

console.log("Most frequent word:", mostFrequentWord);
console.log("Frequency:", highestCount);


// TASK 11: DEBUG CHALLENGE

console.log("\n========== TASK 11: DEBUG CHALLENGE ==========");

// Mistake 1: Semicolon after age instead of comma.
// Fix: Object properties must be separated by commas.

const debugStudent = {
    name: "Asha",
    age: 20,
    skills: ["HTML", "CSS"],
    address: {
        city: "Pune"
    }
};

console.log("Corrected object:", debugStudent);

// Mistake 2: student.name() treats name as a function.
// Fix: Access the property without parentheses.

console.log("Name:", debugStudent.name);

// Mistake 3: JavaScript property names are case-sensitive.
// Fix: Use age instead of Age.

console.log("Age:", debugStudent.age);

// Mistake 4: address.key looks for a property literally named key.
// Fix: Use bracket notation with the variable.

const debugKey = "city";

console.log("City:", debugStudent.address[debugKey]);

// Mistake 5: job does not exist.
// Fix: Use optional chaining to prevent an error.

console.log("Job title:", debugStudent.job?.title ?? "Unknown");

// Mistake 6: const copy = debugStudent creates a reference.
// Fix: Use spread to create a separate shallow copy.

const debugCopy = { ...debugStudent };

debugCopy.name = "Ravi";

console.log("Original name:", debugStudent.name);
console.log("Copied name:", debugCopy.name);

// Mistake 7: Objects cannot be compared by matching their contents
// using ==. Object comparison checks references.
// Fix: Compare the required property.

if (debugCopy.name === "Ravi") {
    console.log("Name matches Ravi");
} else {
    console.log("Name does not match Ravi");
}


console.log("\n========== ALL DAY 22 TASKS COMPLETED ==========");
