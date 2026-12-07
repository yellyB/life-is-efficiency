---
created: '2021-11-04'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def intersect(self, nums1: List[int], nums2: List[int]) -> List[int]:
        answer = []
        for num in nums1:
            if num in nums2:
                answer.append(num)
                nums2.remove(num)
        return answer
```
