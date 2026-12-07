/**
 * @param {string} hamsters
 * @return {number}
 * Runtime 2ms Beats 100.00%
 * Memory 62.78MB Beats 20.00%
 */
var minimumBuckets = function(hamsters) {
    let ans = 0
    let last = -1

    for (let i=0; i<hamsters.length; i++){
        if (hamsters[i] === "H"){
            if (last !== i){
                if (hamsters[i+1] === "."){
                    last = i+2
                    ans++
                    i++
                }
                else if(hamsters[i-1] === "."){
                    ans++
                }
                else return -1
            }
        }
    }

    return ans
};

/**
 * @param {string} hamsters
 * @return {number}
 * Runtime 2ms Beats 100.00%
 * Memory 62.97MB Beats 20.00%
 */
var minimumBuckets = function(hamsters) {
    let ans = 0

    for (let i=0; i<hamsters.length; i++){
        if (hamsters[i] === "H"){
            if (hamsters[i+1] === "."){
                ans++
                i+=2
            }
            else if(hamsters[i-1] === "."){
                ans++
            }
            else return -1
        }
    }

    return ans
};