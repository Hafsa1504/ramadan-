var today = new Date();

// Set the start date of Ramadan next year (example: 18 Feb 2026)
var ramadanNextYear = new Date(2026, 1, 18); // Month 1 = February

// Difference in milliseconds
var diffInMs = ramadanNextYear - today;

// Convert milliseconds to days
var diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));

console.log("Days until Ramadan next year:", diffInDays);