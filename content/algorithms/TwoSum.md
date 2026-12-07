---
created: '2021-08-24'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        restDict = {}
        for i, num in enumerate(nums):
            rest = target - num
            if rest in restDict:
                return [restDict[rest], i]
            else:
                restDict[num] = i

        # nums돌면서 타겟에서 숫자를 빼서 그 나머지값이랑 인덱스 저장
```

```javascript title="JavaScript"
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */

/**
가능한 솔루션은 오직 1개인 조건때문에,
각 숫자가 만약 정답 숫자 중 하나라면, 타겟이 되기 위한 자기 짝은 단 하나이다.
 */
var twoSum = function(nums, target) {
    const restMap = new Map();
    for (let i=0; i<nums.length; i++) {
        const num = nums[i]
        if (restMap.has(num)) {
            return [restMap.get(num), i];
        }
        restMap.set(target-num, i);
    }
};
```
