---
created: '2021-07-04'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def kidsWithCandies(self, candies: List[int], extraCandies: int) -> List[bool]:
        maxValue = max(candies)
        answer = []
        for cnt in candies:
            if cnt + extraCandies < maxValue:
                answer.append(False)
            else:
                answer.append(True)
        return answer
```
