/**
 * @param {number} n
 * @return {boolean}
 * Runtime 0ms Beats 100.00%
 * Memory 55.51MB Beats 34.62%
 */
var canAliceWin = function(n) {
    if (n < 10) return false
    if (n < 19) return true
    if (n < 27) return false
    if (n < 34) return true
    if (n < 40) return false
    if (n < 45) return true
    if (n < 49) return false
    return true
};

/**
 * @param {number} n
 * @return {boolean}
 * Runtime 0ms Beats 100.00%
 * Memory 55.50MB Beats 38.46%
 */
var canAliceWin = function(n) {
    return Math.floor((21 - Math.sqrt(441 - 8 * n)) / 2) % 2
};