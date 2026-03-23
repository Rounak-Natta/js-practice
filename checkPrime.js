// Prime Number Check (LeetCode Style)

// Problem Statement:

// Given an integer n, return true if it is a prime number, otherwise return false.

// A prime number is a number greater than 1 that has only two divisors: 1 & itself

// Input: n = 2
// Output: true

// Input: n = 4
// Output: false

// Input: n = 17
// Output: true

// Input: n = 1
// Output: false

function checkPrime(num) {
    if (num <= 1) return false;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

console.log(checkPrime(2));   
console.log(checkPrime(4));   
console.log(checkPrime(17));  