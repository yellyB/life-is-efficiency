---
created: '2021-11-16'
updated: '2026-12-13'
---

232. Implement Queue using Stacks

https://leetcode.com/problems/implement-queue-using-stacks/description/

**문제 요약**
스택 두 개만 써서 FIFO 큐를 구현하는 문제.

---
## 풀이

파이썬으로 푼거는 문제의 조건인 스택 두개를 쓰는걸 만족하지 못했다.
자바스크립트로 제대로 풀었는데, in에는 일반 배열에 값 넣듯이 쌓고, 대신 pop이나 peek를 할때, out에서 팝해서 꺼낸다.
근데 in에만 쌓여있을것이기 때문에 in에 있는걸 팝해서 out으로 다시 쌓음으로써 마치 LIFO -> FIFO 순서가 되는것처럼 팝되는 순서가 바뀌도록 이 작업을 거친다.

```python title="Python"
class MyQueue:

    def __init__(self):
        self.stack = []

    def push(self, x: int) -> None:
        self.stack.append(x)

    def pop(self) -> int:
        if self.stack:
            return self.stack.pop(0)
        else:
            return []

    def peek(self) -> int:
        if self.stack:
            return self.stack[0]
        else:
            return []

    def empty(self) -> bool:
        if self.stack:
            return False
        else:
            return True

# Your MyQueue object will be instantiated and called as such:
# obj = MyQueue()
# obj.push(x)
# param_2 = obj.pop()
# param_3 = obj.peek()
# param_4 = obj.empty()
```

```javascript title="JavaScript"
var MyQueue = function() {
    this.in = [];
    this.out = [];
};

/** 
 * @param {number} x
 * @return {void}
 */
MyQueue.prototype.push = function(x) {
    this.in.push(x);
    return;
};

MyQueue.prototype.move = function() {
    if (this.out.length === 0) {
        while (this.in.length > 0) {
            this.out.push(this.in.pop());
        }
    }
};

/**
 * @return {number}
 */
MyQueue.prototype.pop = function() {
    this.move();
    return this.out.pop();
};

/**
 * @return {number}
 */
MyQueue.prototype.peek = function() {
    this.move();
    return this.out[this.out.length-1]
};

/**
 * @return {boolean}
 */
MyQueue.prototype.empty = function() {
    return this.out.length === 0 && this.in.length === 0;
};

/** 
 * Your MyQueue object will be instantiated and called as such:
 * var obj = new MyQueue()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.peek()
 * var param_4 = obj.empty()
 */
```
