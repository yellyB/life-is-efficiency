---
created: '2021-10-18'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def numJewelsInStones(self, jewels: str, stones: str) -> int:
        cnt = 0
        for stone in stones:
            if stone in jewels:
                cnt += 1
        return cnt
```
