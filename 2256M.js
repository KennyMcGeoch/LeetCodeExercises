/**
 * @param {number[]} nums
 * @return {number}
 * Runtime 12ms Beats 90.91% 
 * Memory 72.59MB Beats 36.36%
 */
var minimumAverageDifference = function(nums) {
    if (nums.length === 1) return 0
    let min = Infinity
    let ind = 0
    let left = 0
    let right = nums.reduce((a,b)=>a+b)
    let rightInd = nums.length
    let lastInd = Math.floor(right/rightInd)

    for (let i=0; i<nums.length-1; i++){
        left+= nums[i]
        right-= nums[i]
        rightInd--
        if (Math.abs(Math.floor(left/(i+1)-Math.floor(right/rightInd))) < min){
            min = Math.abs(Math.floor(left/(i+1)-Math.floor(right/rightInd)))
            ind = i
        }
    }

    if (lastInd < min) return nums.length-1

    return ind
};