// Given an array of integers arr, find the maximum possible sum of elements such that the result is even.

Input: arr = [1, 2, 3, 4, 1]  
Output: 10  

// Explanation: 1 + 2 + 3 + 4 = 10 (even)


function maxEvenSum(arr){
    let totalSum = 0;
    let smallest = Infinity

    for(let num of arr){
        totalSum += num;
        if(num%2!==0 && num<smallest){
            smallest = num
        }
    }
    
    if(totalSum%2===0){
        return totalSum
    }else if(totalSum%2!==0){
        return totalSum - smallest
    }
}



console.log(maxEvenSum(arr))





