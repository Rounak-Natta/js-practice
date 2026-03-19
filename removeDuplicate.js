// Remove duplicates from an array . 

arr = [2,1,3,5,6,2,3,4,5,8,2,]


function removeDuplicate(arr){
    let map ={}
    const result = []

    for(let num of arr){
        if(map[num]===undefined){
            map[num]= true;
            result.push(num)
        }
    }
    return result
}

console.log(removeDuplicate(arr))
