---
created: '2021-10-29'
---

```python title="Python"
class Solution:
    def minMovesToSeat(self, seats: List[int], students: List[int]) -> int:
        seats.sort()
        students.sort()
        print(seats, students)
        cnt = 0
        for i in range(len(seats)):
            cnt += abs(seats[i] - students[i])
        return cnt
```
