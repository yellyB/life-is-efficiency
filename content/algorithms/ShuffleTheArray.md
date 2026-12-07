---
created: '2021-06-08'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def shuffle(self, nums: List[int], n: int) -> List[int]:
        answer = []
        for i, j in zip(nums[:n], nums[n:]):
            answer += [i, j]
        return answer
```
