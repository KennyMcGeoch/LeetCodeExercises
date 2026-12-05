/**
 * @param {string} s
 * @return {string}
 * Runtime 1813ms Beats-%
 * Memory 87.98MB Beats 80.00%
 */
var resultingString = function(s) {
    for (let i=1; i<s.length; i++){
        if (Math.abs(s.charCodeAt(i)-s.charCodeAt(i-1)) === 1 || Math.abs(s.charCodeAt(i)-s.charCodeAt(i-1)) === 25){
            s = s.slice(0,Math.max(0, i-1)) + s.slice(i+1)
            i-=2
        }
    }
    return s
};

/**
 * @param {string} s
 * @return {string}
 * Runtime 105ms Beats 100.00%
 * Memory 92.24MB Beats 40.00%
 */
var resultingString = function(s) {
    let stack = []

    for (let i=0; i<s.length; i++){
        if (stack.length === 0) stack.push(s[i])
        else if(Math.abs(s.charCodeAt(i)- stack[stack.length-1].charCodeAt(0)) === 1 || Math.abs(s.charCodeAt(i)-stack[stack.length-1].charCodeAt(0)) === 25) stack.pop()
        else stack.push(s[i])
    }

    return stack.join("")
};