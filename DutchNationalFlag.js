// Write a JavaScript function to sort an array containing only 0s, 1s, and 2s using the Dutch National Flag algorithm.

const arr = [2,1,0,2,1,0,0,1,2,1]




function DNF(arr){
    let low; 
    let mid;
    let high = arr.length-1


    while(low<high){
        if(arr[mid]===0){
            [arr[low],arr[mid]] = [arr[mid], arr[low]]
            low++;
            mid++
        }
        else if(arr[mid]===1){
            mid++
        }
        else if(arr[mid]===2){
            [arr[mid],arr[high]] = [arr[high], add[mid]]
            mid++;
            high--
        }
    }
    return arr
}

console.log(dnf(arr))




