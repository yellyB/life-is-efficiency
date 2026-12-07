---
created: '2022-01-16'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def mostWordsFound(self, sentences: List[str]) -> int:
        maxCnt = 0
        for sen in sentences:
            cnt = len(sen.split(' '))
            maxCnt = max(maxCnt, cnt)
            
        return maxCnt
```
