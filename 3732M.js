/**
 * @param {number[]} nums
 * @return {number}
 * Runtime
2ms Beats 100.00%
Memory 76.70MB Beats 91.67%
 */
var maxProduct = function(nums) {
    let min = Infinity
    let minTwo = Infinity
    let max = -Infinity
    let maxTwo = -Infinity

    for (let i=0; i<nums.length; i++){
        if (nums[i] < min){
            minTwo = min
            min = nums[i]
        }
        else if (nums[i] < minTwo) minTwo = nums[i]
        if (nums[i] > max){
            maxTwo = max
            max = nums[i]
        }
        else if (nums[i] > maxTwo) maxTwo = nums[i]
    }

    return Math.max(Math.abs(max * maxTwo * 100000), Math.abs(min * minTwo * 100000), Math.abs(max * min * 100000))
};