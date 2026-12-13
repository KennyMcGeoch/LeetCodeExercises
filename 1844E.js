/**
 * @param {string} s
 * @return {string}
 * Runtime 0ms Beats 100.00%
 * Memory 55.81MB Beats 62.22%
 */
var replaceDigits = function(s) {
    s = s.split("")
    for (let i=1; i<s.length; i++){
        if (s[i].charCodeAt(0) < 58) s[i] = String.fromCharCode(s[i-1].charCodeAt(0) + Number(s[i]))
    }

    return s.join("")
};

/**
 * @param {string} s
 * @return {string}
 * Runtime 0ms Beats 100.00%
 * Memory 55.66MB Beats 66.67%
 */
var replaceDigits = function(s) {
    s = s.split("")
    for (let i=1; i<s.length; i+=2){
        if (s[i].charCodeAt(0) < 58) s[i] = String.fromCharCode(s[i-1].charCodeAt(0) + Number(s[i]))
    }

    return s.join("")
};