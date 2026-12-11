---
created: '2021-11-21'
updated: '2026-12-11'
---

235. Lowest Common Ancestor of a Binary Search Tree

https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/description/

**문제 요약**

바이너리 서치 트리에서, 따로 주어지는 두 값에 해당하는 이진트리의 공통최소조상(LCA)를 구하기

파이썬은 예전에 푼거고, 최근에 자바스크립트로 다시 푸는데, 처음에는 역시 재귀로 풀었다. 하지만 재귀로 풀면 트리+재귀로, 호출 깊이가 쌓이기 때문에 반복문으로 풀 수 있어서 개선도 같이 해봤다.

```python title="Python"
# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, x):
#         self.val = x
#         self.left = None
#         self.right = None

class Solution:
    def lowestCommonAncestor(self, root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':
        if p.val < root.val and q.val < root.val:
            return self.lowestCommonAncestor(root.left, p, q)
        elif p.val > root.val and q.val > root.val:
            return self.lowestCommonAncestor(root.right, p, q)
        else:
            return root

        # p랑 q가 둘다 현재노드보다 작다면 왼쪽탐색. 둘다 크면 오른쪽 탐색
        # 위 두조건에 안걸린다면 현재 노드가 알맞다는 뜻
```

최초 풀이) 재귀. 그리고 조건문이 복잡하다.

```javascript title="JavaScript"
var lowestCommonAncestor = function(root, p, q) {
    /**
    p, q 랑 트리의 노드값 비교해서, 아래 경우면 정답을 찾은것이다. 이때 루트밸류 리턴하면됨
        1. 둘 중 하나가 루트값
        2. 두개가 left, right에 나뉘어졌음.
            ㄴ> 이를 판단하려면 루트값이 p, q랑 비교해서 어떤지를 보면 , 이진트리기 떄문에 알 수 있다.
     */
    if ((p.val==root.val) || (q.val==root.val) || (p.val < root.val && q.val > root.val) || (p.val > root.val && q.val < root.val)) {
        return root;
    } else {
        if (p.val <= root.val) return lowestCommonAncestor(root.left, p, q);
        else return lowestCommonAncestor(root.right, p, q);
    }
};
```

풀이2) 조건문 정리: else조건이 더 간단하기 때문에 if-else를 반대 순서로 쓰고, 중복되던 조건은 합친다.

```javascript title="JavaScript"
var lowestCommonAncestor = function(root, p, q) {
    if (p.val < root.val && q.val < root.val) return lowestCommonAncestor(root.left, p, q);
    if (p.val > root.val && q.val > root.val) return lowestCommonAncestor(root.right, p, q);
    return root;
};
```

풀이3) 재귀를 반복문으로 변경.

```javascript title="JavaScript"
var lowestCommonAncestor = function(root, p, q) {
    while (root) {
        if (p.val < root.val && q.val < root.val) root = root.left;
        else if (p.val > root.val && q.val > root.val) root = root.right;
        else return root;
    }
};
```
