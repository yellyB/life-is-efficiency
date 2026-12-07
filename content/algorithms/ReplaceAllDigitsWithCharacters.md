---
created: '2023-02-22'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def replaceDigits(self, s: str) -> str:
        res = list(s)
        for i in range(1, len(s), 2):
            res[i] = chr(ord(s[i-1]) + int(s[i]))
        return ''.join(res)
```
