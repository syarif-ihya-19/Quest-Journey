/** @param {string} str */
function isPalindrome(str){
    let reverse = ''
    for (s in str){
        reverse += str[str.length - 1 - s].toLowerCase()
    }

    if (str.toLowerCase() == reverse){
        return true
    } else {
        return false
    }
}

console.log(isPalindrome('level'))
console.log(isPalindrome('Hello'))
console.log(isPalindrome('Apa'))

// 