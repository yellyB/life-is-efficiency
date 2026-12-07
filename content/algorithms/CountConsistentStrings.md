---
created: '2021-10-14'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def countConsistentStrings(self, allowed: str, words: List[str]) -> int:
        notIn = 0
        for word in words:
            for w in word:
                if w not in allowed:
                    notIn += 1
                    break

        return len(words)-notIn
```
