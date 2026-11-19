/**
 * @param {number[]} nums
 * @return {number}
 * Runtime 1ms Beats 100.00%
 * Memory 65.55MB Beats 60.00% 
 */
var minimizeSum = function(nums) {
    if (nums.length === 3) return 0
    else if (nums.length < 6){
        nums.sort((a,b)=>b-a)
        return Math.min(nums[0] - nums[nums.length-3],nums[1] - nums[nums.length-2],nums[2] - nums[nums.length-1])
    }

    let arr = [nums[0],nums[1],nums[2],nums[3]].sort((a,b)=>a-b)

    let min = arr[0]
    let minTwo = arr[1]
    let minThree = arr[2]
    let max = arr[3] 
    let maxTwo = arr[2]
    let maxThree = arr[1]
    


    for (let i=4; i<nums.length; i++){
        if (nums[i] > maxThree){
            if (nums[i] > maxTwo){
                if (nums[i] > max){
                    maxThree = maxTwo
                    maxTwo = max
                    max = nums[i]
                }
                else{
                    maxThree = maxTwo
                    maxTwo = nums[i]
                }
            }
            else maxThree = nums[i]
        }
        if (nums[i] < minThree){
            if (nums[i] < minTwo){
                if (nums[i] < min){
                    minThree = minTwo
                    minTwo = min
                    min = nums[i]
                }
                else{
                    minThree = minTwo
                    minTwo = nums[i]
                }
            }
            else minThree = nums[i]
        }
    }

    return Math.min(maxTwo-minTwo, max-minThree, maxThree-min)
};