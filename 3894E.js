/**
 * @param {number} timer
 * @return {string}
 * Runtime 0ms Beats 100.00%
 * Memory 60.98MB Beats 56.52%
 */
var trafficSignal = function(timer) {
    if (timer === 0) return "Green"
    else if (timer === 30) return "Orange"
    else if (timer > 30 && timer < 91) return "Red"
    return "Invalid"
};