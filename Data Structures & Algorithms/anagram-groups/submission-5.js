class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let anagrams = {}

        for (let str of strs) {
            let check = str.split("").sort().join("")
            if (check in anagrams) {
                anagrams[check].push(str)
            } else {
                anagrams[check] = [str]
            }
        }

        return Object.values(anagrams)
    }
}
