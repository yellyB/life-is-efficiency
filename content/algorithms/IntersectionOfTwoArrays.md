---
created: '2021-11-04'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def intersection(self, nums1: List[int], nums2: List[int]) -> List[int]:
        answer = []
        for num in nums1:
            if num in nums2 and num not in answer:
                answer.append(num)
        return answer
```
