---
created: '2021-07-10'
updated: '2026-12-07'
---

```python title="Python"
class Solution:
    def defangIPaddr(self, address: str) -> str:
        return address.replace('.',"[.]")
```
