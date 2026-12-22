class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let numsMap = {}

        for (let i = 0; i < nums.length; i++) {
            let check = target - nums[i]

            if (check in numsMap) {
                return [numsMap[check], i]
            } else {
                numsMap[nums[i]] = i
            }
        }
    }
}
