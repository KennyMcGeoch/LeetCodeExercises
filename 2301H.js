/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 * Runtime 553ms Beats 14.29%
 * Memory 65.05MB Beats 42.86%
 */
var matchReplacement = function(s, sub, mappings) {
    let hash = {}

    for (let i=0; i<mappings.length; i++){
        if (hash[mappings[i][1]] === undefined) hash[mappings[i][1]] = {}
        hash[mappings[i][1]][mappings[i][0]] = true
    }

    for (let i=0; i<s.length - sub.length + 1; i++){
        if (check(i)) return true
    }

    function check(ind){
        for (let j=0; j<sub.length; j++){
            if (sub[j] !== s[ind+j]){
                if (hash[s[ind+j]] === undefined) return false
                else if (hash[s[ind+j]][sub[j]] === undefined) return false
            }
        }
        return true
    }

    return false
};

/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 * Runtime 493ms Beats 14.29%
 * Memory 64.12MB Beats 57.14%
 */
var matchReplacement = function(s, sub, mappings) {
    let hash = {}

    for (let i=0; i<mappings.length; i++){
        if (hash[mappings[i][1]] === undefined) hash[mappings[i][1]] = new Set()
        hash[mappings[i][1]].add(mappings[i][0])
    }

    for (let i=0; i<s.length - sub.length + 1; i++){
        if (check(i)) return true
    }

    function check(ind){
        for (let j=0; j<sub.length; j++){
            if (sub[j] !== s[ind+j]){
                if (hash[s[ind+j]] === undefined) return false
                else if (hash[s[ind+j]].has(sub[j]) === false) return false
            }
        }
        return true
    }

    return false
};