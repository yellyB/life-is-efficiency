---
created: '2021-11-02'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def countNegatives(self, grid: List[List[int]]) -> int:
        cnt = 0
        for i in range(len(grid)):
            for j in range(len(grid[0])):
                cnt += 1 if grid[i][j] < 0 else 0
        return cnt
```
