---
created: '2021-11-16'
updated: '2026-12-13'
---

383. Ransom Note
     
https://leetcode.com/problems/ransom-note/description/

**문제 요약**
매거진에서 글자를 오려서 랜섬노트를 만들 수 있으면 true반환

---

## 풀이
먼저 매거진에 있는 알파벳별로 개수를 세둔다.

그 후 똑같이 랜섬노트의 알파벳을 확인하는데, 사용할 알파벳이 없다면(0개) false 리턴.


```python title="Python"
class Solution:
    def canConstruct(self, ransomNote: str, magazine: str) -> bool:
        checked = []
        for r in ransomNote:
            if r not in checked and ransomNote.count(r) > magazine.count(r):
                return False
            else:
                checked.append(r)
        return True

    # ransomNote의 알파벳이 magazine에 없거나 숫자가 더 적으면 false임.
    # 그니까 둘한테서 알파벳 갯수 세서 비교하면 됨
    # 이미 체크한거는 또 할 필요 없음
```

```javascript title="JavaScript"
/**
 * @param {string} ransomNote
 * @param {string} magazine
 * @return {boolean}
 */
var canConstruct = function(ransomNote, magazine) {
    /**
    매거진에 있는 알파벳별로 개수를 세놓고, 랜섬노트의 알파벳을 확인할때, 사용할 알파벳이 없다면(0개) false
     */
    const cnt = {};
    for (const m of magazine) {
        console.log(m);
        cnt[m] = (cnt[m] || 0) + 1;
    }
    for (const r of ransomNote) {
        if (!cnt[r] || cnt[r] === 0) return false;
        cnt[r] = cnt[r] - 1;
    }
    return true;
};
```
