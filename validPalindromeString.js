// Valid Palindrome String (Proper LeetCode Version)

// Problem Statement:

// Given a string s, return true if it is a palindrome, otherwise false.

// 👉 You must:

// Ignore non-alphanumeric characters
// Ignore case (uppercase/lowercase)

// Input: s = "A man, a plan, a canal: Panama"
// Output: true
// Input: s = "race a car"
// Output: false
// Input: s = " "
// Output: true

let string = "abba";

function validPalindrome(str){
    let left = 0;
    let right = str.length - 1;

    while(left < right){
        if(str[left] !== str[right]){
            return false;
        }
        left++;
        right--;
    }
    return true;
}

console.log(validPalindrome(string)); 