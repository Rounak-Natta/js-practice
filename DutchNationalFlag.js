// Write a JavaScript function to sort an array containing only 0s, 1s, and 2s using the Dutch National Flag algorithm.

function DNF(arr){
    let low = 0; 
    let mid = 0;
    let high = arr.length - 1;

    while (mid <= high) {
        if (arr[mid] === 0) {
            [arr[low], arr[mid]] = [arr[mid], arr[low]];
            low++;
            mid++;
        }
        else if (arr[mid] === 1) {
            mid++;
        }
        else { // arr[mid] === 2
            [arr[mid], arr[high]] = [arr[high], arr[mid]];
            high--;
        }
    }
    return arr;
}

const arr = [2,1,0,2,1,0,0,1,2,1];
console.log(DNF(arr));



