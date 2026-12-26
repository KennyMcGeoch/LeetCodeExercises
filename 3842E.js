/**
 * @param {number[]} bulbs
 * @return {number[]}
 * Runtime 2ms Beats 100.00%
 * Memory 66.72MB Beats 20.00%
 */
var toggleLightBulbs = function(bulbs) {
    let arr = new Array(101).fill(false)
    for (let i=0; i<bulbs.length; i++) arr[bulbs[i]] = !arr[bulbs[i]]
    let ans = []
    for (let i=1; i<arr.length; i++){
        if (arr[i]) ans.push(i)
    }
    return ans
};