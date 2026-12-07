---
created: '2021-07-07'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def buildArray(self, nums: List[int]) -> List[int]:
        newList = []
        for num in nums:
            newList.append(nums[num])
        return newList
```
