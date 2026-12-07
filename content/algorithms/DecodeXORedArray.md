---
created: '2021-07-06'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def decode(self, encoded: List[int], first: int) -> List[int]:
        answer = [first]
        for code in encoded:
            xor = code^first
            answer.append(xor)
            first = xor
        return answer
```
