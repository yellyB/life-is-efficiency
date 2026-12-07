---
created: '2021-11-21'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def combine(self, n: int, k: int) -> List[List[int]]:
        if k == 0:
            return [[]]
        return [pre + [i] for i in range(k, n + 1) for pre in self.combine(i - 1, k - 1)]

    # 통과용
```
