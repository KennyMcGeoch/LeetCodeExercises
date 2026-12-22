/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 * Runtime 2ms Beats 100.00%
 * Memory 63.30MB Beats 77.27%
 */
var minDeletion = function(s, k) {
    if (k >= s.length) return 0
    let arr = new Array(26).fill(0)
    for (let i=0; i<s.length; i++) arr[s.charCodeAt(i)-97]++
    arr.sort((a,b)=>b-a)
    let ans = 0
    for (let i=k; i<26; i++){
        if (arr[i] === 0) return ans
        else ans += arr[i]
    }
    return ans
};