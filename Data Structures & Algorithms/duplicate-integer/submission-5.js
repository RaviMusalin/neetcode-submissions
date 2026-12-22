class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let seen = {}

        for (let num of nums) {
            if (!(num in seen)) {
                seen[num] = "true"
            } else {
                return true
            }
        }

        return false
    }
}
