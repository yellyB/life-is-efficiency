---
created: '2022-03-11'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def interpret(self, command: str) -> str:
        return command.replace('()','o').replace('(al)','al')
```
