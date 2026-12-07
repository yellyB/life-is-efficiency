---
created: '2021-06-05'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def runningSum(self, nums: List[int]) -> List[int]:
        for i in range(1, len(nums)):
            nums[i] = nums[i-1]+nums[i]
        return nums
```
