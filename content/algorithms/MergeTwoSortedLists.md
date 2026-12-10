---
created: '2021-11-16'
updated: '2026-12-10'
---
https://leetcode.com/problems/merge-two-sorted-lists/description/

**문제 요약**

정렬된 두 연결 리스트를, 정렬된 하나의 리스트로 합치는 문제

---

## 풀이

두 리스트의 맨 앞 노드를 비교해서 더 작은 노드를 고르고 나머지는 재귀함수로 보내서 앞의 과정을 반복.

더 작은 노드를 고른다는건, 정확히는 작은 노드의 next에 리커젼 결과를 붙이는 것.

재귀 종료는, 더이상 노드가 없는 리스트가 생기면 한쪽이 리스트 끝까지 순회했단것이니, 상대방 리스트를 반환하고 종료한다.





```python title="Python"
# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next
class Solution:
    def mergeTwoLists(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        if (not l1) or (l2 and l1.val > l2.val):
            l1, l2 = l2, l1
        if l1:
            l1.next = self.mergeTwoLists(l1.next, l2)
        return l1

    # l1에는 l1랑l2중 첫 값이 더 작은애로 계속 유지.
    # l1에 첫 값 놔두고 그 다음값들 부터 다시 정렬 ㄱㄱ
```



```javascript title="JavaScript"
/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */
var mergeTwoLists = function(list1, list2) {
    /**
    각 리스트의 첫번째 노드를 비교해서, 작은 수를 붙이고 나머지는 다시 비교한다.
    엣지1: 하나가 다 순회한 경우 -> 나머지 노드들은 쭉 붙여도됨
    엣지2: 둘다 빈 경우
     */
    const recursion = (list1, list2) => {
        if (!list1) {
            return list2;
        }
        if (!list2) {
            return list1;
        }

        if (list1.val <= list2.val) {
            list1.next = recursion(list1.next, list2);
            return list1;
        }
        if (list1.val > list2.val) {
            list2.next = recursion(list1, list2.next);
            return list2;
        }
    }
    return recursion(list1, list2);
};
```
