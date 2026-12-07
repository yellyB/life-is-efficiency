---
created: '2021-10-20'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def climbStairs(self, n: int) -> int:
        steps=[1,1]
        for i in range (2,n+1):
            steps.append(steps [i-2]+steps [i-1])
        return steps[n]
```
