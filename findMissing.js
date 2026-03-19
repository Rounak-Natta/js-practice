// Find missing number in an array

let arr = [1,2,4,5]
let n = 5

function findMissing(){
    let expSum = (n*(n+1))/2 ;

    let actualSum = 0;

    for(let num of arr){
        actualSum += num;
    }

    return expSum - actualSum
}

console.log(findMissing(arr,n))




// // USING XOR



// function findMissing(arr, n){
//     let xorAll = 0;
//     let xorArr = 0;

//     // XOR from 1 to n
//     for(let i = 1; i <= n; i++){
//         xorAll ^= i;
//     }

//     // XOR all array elements
//     for(let num of arr){
//         xorArr ^= num;
//     }

//     return xorAll ^ xorArr;
// }

// console.log(findMissing(arr, n)); // 3