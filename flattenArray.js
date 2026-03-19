// Flatten this nested Array

const arr = [1, [2, [3, 4], 5], 6];



function flatten(arr){

    let result = []

    for(let num of arr){
        if(Array.isArray(num)){
            result = result.concat(flatten(num))
        }else{
            result.push(num)
        }
    }
    return result
}

console.log(flatten(arr))



