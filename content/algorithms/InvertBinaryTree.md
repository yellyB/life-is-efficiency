---
created: '2021-11-20'
updated: '2026-12-11'
---

226. Invert Binary Tree

https://leetcode.com/problems/invert-binary-tree/description/

**문제 요약**
이진 트리를 좌우반전.

---

이진 트리가 뎁스별로 모두 인버트 되어야 하기 때문에 재귀가 편하다.

두 언어 모두 재귀를 사용하는건 동일하지만, 파이썬은 재귀 반환값을 기존 트리에 반영하는 방식으로 풀었고, 자바스크립트는 현재 있는 값 자리에서 인버트 시키는 방식으로 풀었다.

```python title="Python"
# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right
class Solution:
    def invertTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        def doReverse(node):
            if node:
                node.left, node.right = doReverse(node.right), doReverse(node.left)
            return node

        return doReverse(root)
```

```javascript title="JavaScript"
/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
var invertTree = function(root) {
    const invert = (root) => {
        if (!root) return;
        const temp = root.left;
        root.left = root.right;
        root.right = temp;
        invert(root.left);
        invert(root.right);
    }
    invert(root);
    return root;
};
```
