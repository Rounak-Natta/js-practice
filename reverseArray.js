const arr = [1,2,2,3,4,5,23,1,22,88,33,45,72,34]


// //RETURNS A NEW ARRAY
// function reverseArray(){
//     let result = []

//     for(let i = arr.length-1; i>=0; i--){
//         result.push(arr[i])
//     }
// return result
// }



// console.log(reverseArray(arr))


//USING SAME ARRAY

function reverseArr(arr){

    let left = 0;
    let right = arr.length-1;



    for(let i =0;i<arr.length; i++){
        let temp = arr[left]
        arr[left]= arr[right]
        arr[right]= temp

        left++
        right--
    }

    return arr
}

console.log(reverseArr(arr))

