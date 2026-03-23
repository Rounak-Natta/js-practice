// Problem Statement: Reverse Integer

// Given a signed 32-bit integer x, return x with its digits reversed.

// If reversing x causes the value to go outside the signed 32-bit integer range
// [-2³¹, 2³¹ - 1], then return 0.

// Input: x = 123
// Output: 321
// Input: x = -123
// Output: -321
// Input: x = 1534236469
// Output: 0   (because it overflows)

function reverseNum(x){
    let number = x;
    let result = 0

    while(number>0){
        lastDigit = (number%10);
        number = Math.floor(number/10)
        result = result*10 + lastDigit
    }

    return result
}

console.log(reverseNum(123))
console.log(reverseNum(-123))
console.log(reverseNum(1534236469))