---
created: '2026-12-08'
---

https://www.hackerrank.com/contests/mock-interviews-software-engineer-coding/challenges/string-difference-1-4/problem?isFullScreen=true

**문제 요약**

문자열 str1은 str2이 주어짐. str1에서 1개 문자를 제거할때, 두 문자열이 같아지게하는 모든 인덱스 경우의 수를 오름차순으로 반환. 만약 한 문자를 제거로는 해결이 안되면 -1을 반환

---

### 풀이

**직관**

처음에는 약간 다르게 접근했는데:

- 하나씩 순서대로 비교하다가 서로 다른 문자를 발견했다면, 그 문자가 제거가능 시작지점으로 볼수는 없음
    - 그 이전에 같은 문자가 있었다면 그쪽도 제거 가능 대상이기 때문
- 그럼 문자열이 등장하는 모든 인덱스를 딕셔너리로 갖고 있어야 하나? 그래서 그 인덱스로 시작 점을 찾기,,,?
- 근데 -1 리턴하는 경우도 있어서, 한번 삭제가능 범위를 찾았다고 해서 끝이 아니라, 그 이후도 봐야한다.

이렇게 시작했다.

그런데 두번째 항목 내용의 시작지점을 어떻게 찾을건지 문제였다. 달라지는 위치를 발견하는건 쉽지만, 그래서 그 문자가 어느 위치부터 제거 가능했었는지는 과거로 다시 돌아가봐야한다.

또, 세번째 항목처럼 -1인 경우를 알아내기 위해서는 어디까지가 제거 가능범위인지 알아내야만 이후 범위에 또 제거 가능 경우가 있는지를 검사 할 것이기 때문에 이 부분도 문제였다.

그런데 생각을 조금 다르게 해보면, 제거가 가능한 구간을 찾지 말고 앞쪽과 뒷쪽에서 각각 동일한 구간을 찾으면, 가운데 남은 범위가 서로 다른 부분인것이다.

그 가운데 범위에는, 한 문자만 있지 않을수도 있다. 우선 양 끝에 동일한 부분을 알아내고 나면, 가운데 부분을 전부 정답으로 제출해도 될지, 아니면 그 중에 -1 경우가 있을지 판단하면 된다.

따라서 다음과 같이 정리해볼 수 있다.

1. 문자를 만났는데, 그 문자가 중복이 되는 문자인지 아닌지 모름.

2. 각 문자열에서 다른 문자를 만나게 되면, 그 문자는 다시 동일한 부분이 나오기 전까진 제거할 수 있다.

3. 또한, 앞에서 이미 지나갔지만 그 제거문자가 나왔었다면 그 문자도 지울 수 있다.(하지만 연속되지 않은 앞쪽은 제거 불가)

4. 1~3번까지 중복제거할 문자의 끝 위치를 알아낸다. (=정답 대상 인덱스들중 마지막)

5. 근데 거기서 끝나면 안되고 그 뒤도 또 검사해서, 만약에 또 불일치 문자가 등장하면, -1로 리턴해야함

6. 5번을 알아내기 위해, 4번에서 알아낸 방식처럼 뒤에서부터 비교한다.

7. `4로 알아낸 제거 가능 마지막 인덱스` < `6으로 알아낸 제거 시작가능 인덱스` => -1 리턴 (왜냐면, 제거범위가 겹쳐야 하는데 안겹친다는 뜻이니까 서로 다른 문자를 제거하게 되는 경우란것이다.)

```python
def getRemovableIndices(str1, str2):
    removeable_last_idx, removeable_first_idx = len(str1)-1, 0
    for i in range(len(str2)):
        if str1[i] != str2[i]:
            removeable_last_idx = i
            break
    for i in range(len(str2)-1, -1, -1):
        if str1[i+1] != str2[i]:
            removeable_first_idx = i+1
            break
        
    if removeable_first_idx > removeable_last_idx: return [-1]
    
    return list(range(removeable_first_idx, removeable_last_idx + 1))
```

```jsx
function getRemovableIndices(str1, str2) {
    let removableFirstIdx = 0;
    let removableLastIdx = str1.length-1;
    for (let i=0;i<str2.length;i++) {
        if (str1[i] !== str2[i]) {
            removableLastIdx = i;
            break;
        }
    }
    for (let i=str2.length-1;i>-1;i--) {
        if (str1[i+1] !== str2[i]) {
            removableFirstIdx = i+1;
            break;
        }
    }
    if (removableFirstIdx > removableLastIdx) {
        return [-1];
    }
    return Array.from({ length: removableLastIdx - removableFirstIdx + 1}, (_, i) => i + removableFirstIdx);
}
```

**시간복잡도**: O(n)
