---
created: '2022-06-02'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def transpose(self, matrix: List[List[int]]) -> List[List[int]]:
        answer = [[] for _ in range(len(matrix[0]))]
        for i in range(len(matrix)):
            for j in range(len(matrix[0])):
                answer[j].append(matrix[i][j])
                
        return answer
```
