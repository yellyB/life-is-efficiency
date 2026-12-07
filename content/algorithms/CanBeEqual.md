---
created: '2022-05-12'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def canBeEqual(self, target: List[int], arr: List[int]) -> bool:
        return sorted(target) == sorted(arr)
```

```javascript title="JavaScript"
/**
 * @param {number[]} target
 * @param {number[]} arr
 * @return {boolean}
 */
var canBeEqual = function(target, arr) {
    target.sort((a,b)=>a-b);
    arr.sort((a,b)=>a-b);
    for (let i=0; i<target.length; i++){
        if(target[i] !== arr[i]) return false;
    }
    return true;
};
```
