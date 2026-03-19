// 1. Write a JavaScript function to find the maximum number in an array.

const arr = [1,2,2,3,4,5,23,1,22,88,33,45,72,34]



function maxNum(arr){
    let max = 0;

    for(let i =0; i<arr.length; i++){
        if(max<arr[i]){
            max = arr[i]
        }
    }
    return max
}



console.log(maxNum(arr))



