---
created: '2021-10-20'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def minCostClimbingStairs(self, cost: List[int]) -> int:
        for i in range(2, len(cost)):
            cost[i] = min(cost[i-2]+cost[i], cost[i-1]+cost[i])
        return min(cost[-1], cost[-2])
```
