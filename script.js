/**
 * Student Grade Calculator
 * * This function determines the letter grade based on the provided marks.
 * * Grading Criteria:
 * A Grade: > 90
 * B Grade: > 70 and <= 90
 * C Grade: > 50 and <= 70
 * F Grade: <= 50
 *
 * @param {number} marks - The student's score (expected to be 0-100).
 * @returns {string} The corresponding letter grade or an error message.
 */
function calculateGrade(marks) {
    // 1. Input Validation: Check if the input is a valid number between 0 and 100
    if (typeof marks !== 'number' || isNaN(marks) || marks < 0 || marks > 100) {
        return "Error: Please enter a valid score between 0 and 100.";
    }

    // 2. Grade Assignment Logic
    if (marks > 90) {
        return "A Grade";
    } 
    // If marks are not > 90, we proceed. 'marks <= 90' is implicit here.
    else if (marks > 70) {
        return "B Grade";
    }
    // If marks are not > 70, we proceed. 'marks <= 70' is implicit here.
    else if (marks > 50) {
        return "C Grade";
    }
    // If none of the above conditions are met, the score must be <= 50.
    else {
        return "F Grade";
    }
}

// --- Test Cases and Demonstration ---

console.log("--- Grade Calculation Results ---");

// A Grade tests
console.log(`Marks 95: ${calculateGrade(95)} (Expected: A Grade)`);
console.log(`Marks 91: ${calculateGrade(91)} (Expected: A Grade)`);

// B Grade tests
console.log(`Marks 90: ${calculateGrade(90)} (Expected: B Grade)`); // Edge case
console.log(`Marks 75: ${calculateGrade(75)} (Expected: B Grade)`);
console.log(`Marks 71: ${calculateGrade(71)} (Expected: B Grade)`);

// C Grade tests
console.log(`Marks 70: ${calculateGrade(70)} (Expected: C Grade)`); // Edge case
console.log(`Marks 60: ${calculateGrade(60)} (Expected: C Grade)`);
console.log(`Marks 51: ${calculateGrade(51)} (Expected: C Grade)`);

// F Grade tests
console.log(`Marks 50: ${calculateGrade(50)} (Expected: F Grade)`); // Edge case
console.log(`Marks 20: ${calculateGrade(20)} (Expected: F Grade)`);
console.log(`Marks 0: ${calculateGrade(0)} (Expected: F Grade)`);

// Invalid Input tests
console.log(`Marks 101: ${calculateGrade(101)}`);
console.log(`Marks -5: ${calculateGrade(-5)}`);
console.log(`Marks 'abc': ${calculateGrade('abc')}`);

console.log("-----------------------------------");