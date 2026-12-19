/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 * Runtime 0ms Beats 100.00%
 * Memory 55.64MB Beats 62.50%
 */
var isPrefixString = function(s, words) {
    let total = s.length

    for (let i=0; i<words.length; i++){
        total -= words[i].length
        if (total === 0){
            words.length = i+1
            return s === words.join("")
        }
        else if (total < 0) return false
    }

    return false
};