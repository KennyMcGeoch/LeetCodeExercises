/**
 * @param {number[]} nums
 * @return {number}
 * Runtime 18ms Beats 41.86%
 * Memory 61.99MB Beats 25.58%
 */
var subArrayRanges = function(nums) {
    let ans = 0
    let max = -Infinity
    let min = Infinity

    for (let i=0; i<nums.length; i++){
        max = nums[i]
        min = nums[i]
        for (let j=i+1; j<nums.length; j++){
            max = Math.max(max,nums[j])
            min = Math.min(min,nums[j])
            ans += (max-min)
        }
    }

    return ans
};