---
created: '2023-02-08'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def sortTheStudents(self, score: List[List[int]], k: int) -> List[List[int]]:
        return sorted(score, key=lambda x:-x[k])
```

```javascript title="JavaScript"
function sortTheStudents(score: number[][], k: number): number[][] {
    return score.sort((a,b)=>b[k]-a[k])
};
```
