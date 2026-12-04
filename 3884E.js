/**
 * @param {string} s
 * @return {number}
 * Runtime 0ms Beats 100.00%
 * Memory 57.88MB Beats 8.62%
 */
var firstMatchingIndex = function(s) {
    let left = 0
    let right = s.length-1

    while (left <= right){
        if (s[left++] === s[right--]) return left-1
    }

    return -1
};

/**
 * @param {string} s
 * @return {number}
 * Runtime 0ms Beats 100.00%
 * Memory 57.04MB Beats 25.86%
 */
var firstMatchingIndex = function(s) {
    
    for (let i=0; i<s.length/2; i++){
        if (s[i] === s[s.length-i-1]) return i
    }

    return -1
};