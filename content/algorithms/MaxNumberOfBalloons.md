---
created: '2022-07-17'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def maxNumberOfBalloons(self, text: str) -> int:
        wDict = defaultdict(int)
        for t in text:
            wDict[t] += 1
            
        res = float('inf')
        for w in 'ban':
            res = min(res, wDict[w])
        for w in 'lloo':
            res = min(res, wDict[w] // 2)
            
        
        return res
```
