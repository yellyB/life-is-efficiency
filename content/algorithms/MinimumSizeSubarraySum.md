---
created: '2022-03-16'
updated: '2026-12-09'
---

https://leetcode.com/problems/minimum-size-subarray-sum/description/

**문제 요약**

양의 정수 배열에서, 합이 target 이상인 부분배열을을 구하는데, 부분배열 길이가 가장 짧은걸 리턴하라. 만약 아예 없다면 0 리턴

---

### 풀이

1. 부분배열의 길이가 가장 짧아야 하니까, 부분배열 요소 개수의 min값을 관리해야 한다.
2. 정답이 없는 경우도 있으니, min값은 Infinity로 초기화하자. 만약 끝까지 Infinity였다면, 이는 0으로 리턴해준다.
3. target이 되는 부분배열 요소 개수가 1개일수도 있으니 이 점 고려해야 한다.
4. 투포인터로, 갖고있는 범위내의 합계를 따로 관리하면서 left, right 포인터 둘다 조건에 따라 1씩 증가하며 검사


```python title="Python"
class Solution:
    def minSubArrayLen(self, target: int, nums: List[int]) -> int:
        start = 0
        end = 0
        sums = 0
        minLen = len(nums) + 1
        
        while end < len(nums):
            sums += nums[end]
            while sums >= target:
                minLen = min(minLen, end-start+1)
                sums -= nums[start]
                start += 1
            end += 1
            
        return minLen if minLen < len(nums)+1 else 0
```

```javascript title="JavaScript"
/**
 * @param {number} target
 * @param {number[]} nums
 * @return {number}
 */
var minSubArrayLen = function(target, nums) {
    /**
    부분배열 길이가 가장 짧아야함
    근데 정답이 없을수도 있음
    정답은 부분배열 1개일수도 있으니, 이 부분 고려
    투포인터
    계속 합계를 관리하면서 인덱스도 관리. 글고 부분배열 개수 min으로 계속 유지
     */
     let left = 0;
     let minLen = Infinity;
     let sum = 0;
     for (let right=0; right<nums.length; right++) {
        sum = sum + nums[right];
        while (sum >= target) {
            const currRange = right + 1 - left;
            minLen = Math.min(minLen, currRange);
            sum = sum - nums[left];
            left ++;
        }
     }

     return minLen == Infinity? 0 : minLen;
};
```
