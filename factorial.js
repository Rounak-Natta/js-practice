// Factorial of a Number

// Problem Statement:

// Given an integer n, return the factorial of n.

// The factorial of a number is the product of all positive integers less than or equal to n.

// Input: n = 5
// Output: 120   
// Input: n = 3
// Output: 6
// Input: n = 0
// Output: 1

function factorial(n) {
    if (n < 0) return "Not defined"; // optional edge case

    let result = 1;

    for (let i = 1; i <= n; i++) {
        result = result * i;
    }

    return result;
}

console.log(factorial(5)); // 120
console.log(factorial(3)); // 6
console.log(factorial(0)); // 1