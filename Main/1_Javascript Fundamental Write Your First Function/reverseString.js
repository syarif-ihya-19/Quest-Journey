function reverseString(str){
    let string = []
    let size = str.length
    // size itu index + 1 jadinya perlu -1 di bagian string[...] nya
    for (s in str){
        // s mulai dari 0,1,2,3...
        string[size -1 - s] = str[s]
    }
    console.log(string)
    
    let result = ""
    for(s in string){
        result = result + string[s]
    }
    return result
}

function reverseStringNoArr(str){
    let result = ""
    for (s in str){
        result += str[str.length - 1 - s]
    }
    return result
}

console.log(reverseString('hello'))
console.log(reverseStringNoArr('hello'))
// expected: olleh


function reverseStringX(arr){
    let x = ''
    for (s in arr){
        x += arr[arr.length - 1 - s]
    }
    return x
}

console.log(reverseStringX("hello world"))