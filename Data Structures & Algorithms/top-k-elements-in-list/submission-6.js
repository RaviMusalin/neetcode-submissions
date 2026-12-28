class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let numsMap = {}

        for (let i = 0; i < nums.length; i++) {
            let check = nums[i]

            if (check in numsMap) {
                numsMap[check] += 1
            } else {
                numsMap[check] = 1
            }
        }

        let sortedArr = Object.entries(numsMap).sort((a, b) => b[1] - a[1])
        let sol = []

        for (let i = 0; i < k; i++) {
            sol.push(Number(sortedArr[i][0]))
        }

        return sol
    }
}
