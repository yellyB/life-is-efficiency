---
created: '2021-07-06'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def createTargetArray(self, nums: List[int], index: List[int]) -> List[int]:
        target = []
        for i in range(len(nums)):
            target.insert(index[i],nums[i])
        return target
```
