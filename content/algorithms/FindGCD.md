---
created: '2021-10-15'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def findGCD(self, nums: List[int]) -> int:

        maxNum = max(nums)
        minNum = min(nums)
        for i in range(minNum, 0, -1):
            if minNum % i == 0 and maxNum % i == 0:
                return i
```
