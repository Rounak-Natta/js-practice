// Move all zeros to the right while keeping order of non-zero elements.
const arr = [2,1,0,2,1,0,0,1,2,1]

//MOVE ZERO TO THE LEFT

function moveLeft(arr){
    let right = arr.length-1

    for(let i =arr.length-1; i>=0; i--){
        if(arr[i]!==0){
            let temp = arr[i]
        arr[i]= arr[right]
        arr[right] = temp;

        right --
        }
    }

    return arr
}


console.log(moveLeft(arr))


//MOVE ZERO TO THE RIGHT

function moveRight(){
    let left = 0;
    for(let i =0; i<arr.length; i++){
        if(arr[i]!==0){
            let temp = arr[i]
            arr[i]=arr[left]
            arr[left] = temp
            left++
        }
    }
    return arr
}

console.log(moveRight(arr))

