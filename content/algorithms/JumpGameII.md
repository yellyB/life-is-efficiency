---
created: '2021-10-21'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def jump(self, nums: List[int]) -> int:
        if len(nums) <= 1: return 0
        l, r = 0, nums[0]
        times = 1
        while r < len(nums) - 1:
            times += 1
            nxt = max(i + nums[i] for i in range(l+1, r + 1))
            l, r = r, nxt
        return times
```
