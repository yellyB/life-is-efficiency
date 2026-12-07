---
created: '2021-11-15'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        length = len(s)
        left = 0
        maxVal = 0
        for right in range(length):
            findIdx = s[left:right].find(s[right])
            if findIdx == -1:
                maxVal = max(maxVal, len(s[left:right]) + 1)
            else:
                left += findIdx + 1

        return maxVal

    # left랑 right 두개를 사용할거임
    # s의 길이만큼 돌린게 right이고
    # left는 지금까지의 서브리스트중에 새로 추가될 값이(right) 들어있지 않다면 left를 변화시키지 않고 maxVal을 갱신해줌
    #                                                     들어있다면 left를 그 중복값이 있는 그 다음 인덱스부터 새로 검사하기 위해
    #                                                     left + 중복값이 있는 인덱스 + 1 로 갱신 해줄거임
    # 예를들어 pwwkew를 보자면
    # 맨 첨에는 p에(0번) w(1번)가 없으니까 maxVal은 2가 됨.
    # 근데 그 다음 2번인덱스 w가 pw(s[0:1])에 있으니까 left = left+1(중복되는w의 인덱스)+1해줌
    # 그래서 left는 2이 되었음
    # 계속해서 left가 2이니까... 쓰기 귀찮
```

```javascript title="JavaScript"
/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function (s) {
  let max = 0;
  let l = 0;
  for (let r = 0; r < s.length; r++) {
    const idx = s.slice(l, r).indexOf(s[r]);
    if (idx === -1) {
      max = Math.max(max, r + 1 - l);
    } else {
      l += idx + 1;
    }
  }
  return max;
};
```

---

이전 풀이는 시간복잡도가 O(n²)이라서, O(n)으로 새로 풀었다.

이전 풀이는 right인덱스를 이동할때마다 새로운 구간에 대해 문자열의 위치를 다시 탐색한다. 때문에 최악의 경우는 이중루프나 마찬가지가 된다.
그래서 이를 방지하기 위해, 마지막 확인한 문자열의 위치를 딕셔너리로 저장하고 있어서 인덱스를 바로 찾도록 한다.

```python title="Python"
class Solution:
    # 슬라이딩 윈도우. left~right는 중복 없는 구간을 관리한다.
    # right 증가시키면서,
    # 새로 만나는 문자가 이전에 만난적이있다면 그 위치를 알아오고,
    # 지난 위치가 left 보다 뒷 인덱스라면, 새로만난 문자랑 동일한게 이미 윈도우 안에 있는것이니, 중복이 생긴것.
    # 그러므로 left를 중복 이후 인덱스로 조정한다.
    def lengthOfLongestSubstring(self, s: str) -> int:
        last_seen = {}
        left = 0
        max_len = 0
        for right, ss in enumerate(s):
            previous_idx = last_seen.get(ss)
            if previous_idx is not None and previous_idx >= left:
                left = previous_idx + 1
            last_seen[ss] = right
            max_len = max(max_len, right - left + 1)

        return max_len
```

```javascript title="JavaScript"
/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    const lastSeen = new Map();
    let maxLen = 0;
    let left = 0;
    for (let i=0; i<s.length; i++) {
        const prevIdx = lastSeen.get(s[i]);
        if (prevIdx !== undefined && prevIdx >= left) {
            left = prevIdx + 1;
        }
        lastSeen.set(s[i], i);
        maxLen = Math.max(maxLen, i - left + 1);
    }
    return maxLen;
};
```
