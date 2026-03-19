// Given an array of integers arr and an integer target, determine whether 
//  there exists a pair of elements in the array whose sum is equal to the target.

// Input: arr = [1, 4, 5, 6], target = 10  
// Output: true  

// Explanation: 4 + 6 = 10

arr = [1, 4, 5, 6], target = 10  


function pairSum(arr){
    let set = new Set()

    for(let num of arr){
        let want = target - num
        if(set.has(want)){
            return [want,num]
        }
        set.add(num)
    }
    return false
}

console.log(pairSum(arr))











