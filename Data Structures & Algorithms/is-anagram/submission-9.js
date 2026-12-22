class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) return false

        let sMap = {}

        for (let i = 0; i < s.length; i++) {
            let char = s[i]
            if (char in sMap) {
                sMap[char] += 1
            } else {
                sMap[char] = 1
            }
        }

        for (let j = 0; j < t.length; j++) {
            let char = t[j]

            if (!(char in sMap)) {
                return false
            } else {
                sMap[char] -= 1
                if (sMap[char] < 0) {
                    return false
                }
            }
        }

        return true
    }
}
