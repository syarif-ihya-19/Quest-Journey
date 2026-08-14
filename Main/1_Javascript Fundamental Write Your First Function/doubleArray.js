function doubleArray(arr){
    let x = arr.map(e => {
        return e * 2
    })
    
    return x
}

function squareArray(arr){
    return arr.map(e => {
        return e*e
    })
}

function cekGanjil(arr){
    return arr.map(e => {
        if (e % 2 == 0){
            return false
        } else {
            return true
        }
    })
}

console.log(doubleArray([1,2,3]))
// output : 2,4,6

console.log(squareArray([1,2,3,4,5]))
console.log(cekGanjil([1,2,3,4,5]))