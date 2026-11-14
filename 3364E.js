/**
 * @param {number[]} nums
 * @param {number} l
 * @param {number} r
 * @return {number}
 * Runtime 1ms Beats 94.00%
 * Memory 63.32MB Beats 6.00%
 */
var minimumSumSubarray = function(nums, l, r) {
    let ans = Infinity
    let hash = new Array(nums.length+1)
    hash[0] = 0
    for (let i=0; i<nums.length; i++){
        hash[i+1] = hash[i] + nums[i]
    }

    for (let i=0; i<nums.length; i++){
        for (let j=i+l; j<=i+r && j<= nums.length; j++){
            if (hash[j]-hash[i] > 0) ans = Math.min(ans, hash[j]-hash[i])
        }
    }

    if (ans === Infinity) return -1
    return ans

};