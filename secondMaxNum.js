// Write a JavaScript function to find the second maximum number in an array.

const arr = [72,72,88,88,2,55,66,99,102,231,43,132]


function secondMax(arr){
    let max = -Infinity;
    let secondMax = -Infinity;

    for(let num of arr){
        if(num>max){
            secondMax = max;
            max = num;
        }else if(num>secondMax && num<max){
            secondMax = num
        }
    }
    return secondMax
}

console.log(secondMax(arr))