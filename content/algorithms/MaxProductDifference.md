---
created: '2021-07-06'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def maxProductDifference(self, nums: List[int]) -> int:
        nums.sort(reverse=True)
        return nums[0]*nums[1] - nums[len(nums)-2] * nums[len(nums)-1]
```
