---
created: '2021-11-02'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        nums.sort()
        return (nums[-1]-1) * (nums[-2]-1)
```
