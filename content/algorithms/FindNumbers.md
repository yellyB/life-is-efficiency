---
created: '2021-08-25'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def findNumbers(self, nums: List[int]) -> int:
        cnt = 0
        for num in nums:
            length =len(str(num))
            if length%2==0:
                cnt += 1
        return cnt
```
