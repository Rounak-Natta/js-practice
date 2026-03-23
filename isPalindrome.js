// Palindrome Number (LeetCode Style)

// Problem Statement:

// Given an integer x, return true if x is a palindrome, and false otherwise.

// A number is a palindrome if it reads the same forward and backward.

// Input: x = 121
// Output: true

// Input: x = -121
// Output: false


function isPalindrome(x) {
    if (x < 0) return false;

    let number = x;
    let result = 0;

    while (number > 0) {
        let lastDigit = number % 10;
        result = result * 10 + lastDigit;
        number = Math.floor(number / 10);
    }

    return x === result;
}

console.log(isPalindrome(121));   
console.log(isPalindrome(-121));  
console.log(isPalindrome(10));    