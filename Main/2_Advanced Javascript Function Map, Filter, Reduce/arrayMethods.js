function doubleArray(arr) {
    return arr.map(e => {
        return e * 2
    })
}

function filterEven(arr){
    let x = []
    let i = 0
    for (e of arr) {
        if (e % 2 == 0){
            x[i] = e
            i++
        }
    }
    return x
}

function sumArray(arr){
    let x = arr.reduce((a,b) => {
        return a + b
    }, 0)
    return x
}

console.log(doubleArray([1,2,3,4,5]))
console.log(filterEven([1,2,3,4,5]))
console.log(sumArray([1,2,3,4,5]))

// Versi yang lebih efisien

const doubleArrayX = arr => arr.map(e => e * 2)
const filterEvenX = arr => arr.filter(e => e % 2 === 0)
const sumArrayX = arr => arr.reduce((a,b) => a + b, 0)

console.log(doubleArrayX([1,2,3,4,5]))
console.log(filterEvenX([1,2,3,4,5]))
console.log(sumArrayX([1,2,3,4,5]))