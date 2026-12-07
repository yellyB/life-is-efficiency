---
created: '2021-07-10'
---

```python title="Python"
class Solution:
    def defangIPaddr(self, address: str) -> str:
        return address.replace('.',"[.]")
```
