// Write a JavaScript function to check whether an array is sorted in ascending order.

const arr = [1,24,3,4,5]


function isArraySorted(arr){
    for(let i =0; i<arr.length-1; i++){
        if(arr[i]>arr[i+1]){
            console.log("array is not sorted")
            return 

        }
    }
    return console.log("Sorted Array")
}

isArraySorted(arr)






























// function isArraySorted(){
//     for(let i=0; i<arr.length-1;i++){
//         if(arr[i]>arr[i+1]){
//             console.log("Not Sorted !!!")
//             return 
//         }
//     }

//     console.log("Sorted !!!")
// }



// isArraySorted(arr)