---
created: '2021-08-25'
updated: '2026-12-11'
---
121. Best Time to Buy and Sell Stock

https://leetcode.com/problems/best-time-to-buy-and-sell-stock/description/

**문제 요약**
주식을 딱 한번 사고 팔 수 있다. 최대가 되는 이익 금액을 찾아라.



```python title="Python"
class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        # 첫 가격을 최소가격으로 임시 저장
        # 반복문돌면서 지금까지이익, 오늘팔았을때 이익 중 큰 가격 저장
        # 그리고 현재 가격이 임시최소가격보다 작으면 교체
        profit = 0
        tempMinPrice = prices[0]
        for price in prices:
            tempProfit = price - tempMinPrice
            profit = max(profit, tempProfit)
            if price < tempMinPrice:
                tempMinPrice = price
        return profit
```

```python title="Python"
/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    /**
    i+x 에서 i 를 뺀게 가장 큰 케이스를 알아내면 된다.
     */
     let minCost = Infinity;
     let maxProfit = 0;
     for (const price of prices) {
        minCost = Math.min(minCost, price);
        const expectingProfit = price - minCost;
        maxProfit = Math.max(maxProfit, expectingProfit);
     }
     return maxProfit;
};
```
