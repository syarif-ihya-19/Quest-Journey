function findMax(arr){
    let x = arr[0]
    for (i in arr){
        if (arr[i] > x ){
            x = arr[i]
        }
    }

    return x
}

console.log(findMax([1,5,2,10,7,8,100]))