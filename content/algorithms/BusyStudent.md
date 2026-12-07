---
created: '2021-11-02'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def busyStudent(self, startTime: List[int], endTime: List[int], queryTime: int) -> int:
        cnt = 0
        for i in range(len(startTime)):
            if startTime[i] <= queryTime and endTime[i] >= queryTime:
                cnt += 1
        return cnt
```
