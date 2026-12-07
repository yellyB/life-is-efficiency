---
created: '2021-10-14'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def isValid(self, s: str) -> bool:
        lists=[]
        pair = {'(':')','[':']','{':'}'}
        for i in s:
            if i in pair:
                lists.append(i)
            else:
                # 닫힌거 만나면 저장해둔 앞 괄호 꺼내서 그거의 짝이랑 일치하는지?
                if len(lists) == 0:  # 닫힌거 만났는데 len=0이란건 열린괄호 없단거
                    return False
                closeParenthese = lists.pop()
                if pair[closeParenthese] != i:
                    return False
        # 남아있는 애 있으면 false
        if len(lists) != 0:
            return False
        return True
```

```javascript title="JavaScript"
/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    const stack = [];
    const pair = {'(':')', '{':'}', '[':']'};
    for (const ss of s) {
        if (ss in pair) {
            stack.push(ss);
        } else {
            const popped = stack.pop();
            if (!popped || ss !== pair[popped]) {
                return false;
            }
        }
    }
    return stack.length === 0;  // 끝까지 검사한후에 스택에 남아있는게 있으면 여는 괄호만 남아있단것.
};
```
