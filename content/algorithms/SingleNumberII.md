---
created: '2021-12-07'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def singleNumber(self, nums: List[int]) -> int:
        freq = collections.defaultdict(int)
        for num in nums:
            freq[num] += 1

        for item in freq.items():
            if item[1] == 1:
                return item[0]
```
