function sumArray(arr){
    let x = 0
    for (i in arr){
        x += arr[i]
    }
    return x
}

console.log(sumArray([1,2,3,4]))