---
created: '2021-10-18'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def fib(self, n: int) -> int:
        if n == 1:
            return 1
        elif n == 0:
            return 0

        return self.fib(n - 1) + self.fib(n - 2)
```
