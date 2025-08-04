// ===== HOMEWORK ASSIGNMENT =====
// Grade Calculator for 5 Subjects

console.log("=== Homework: Grade Calculator ===");

// TODO: Step 1 - Declare an array with 5 subject marks
let array = [98, 79, 80, 88, 100];
let sum = 0;
// TODO: Step 2 - Loop through the array to compute the total
for(i = 0; i < 5; i++){
    sum += array[i];
}
console.log("Total mark", sum);
// TODO: Step 3 - Calculate average from the total
let average = sum / 5;
console.log("Average", average);
// TODO: Step 4 - Use if-else to print the overall grade
// Grade rules: A (90+), B (80–89), C (70–79), F (<70)
if (average >= 90) {
    console.log("Grade: A");
} else if (average >= 80) {
    console.log("Grade: B");
} else if (average >= 70) {
    console.log("Grade: C");
} else {
    console.log("Grade: F");
}