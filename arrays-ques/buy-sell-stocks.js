
// leetcode - https://leetcode.com/problems/best-time-to-buy-and-sell-stock/

var maxProfit = function(prices) {

    let min = prices[0];
    let maxProfit = 0;
    //keeping max profit 0 checks the corner case
    for(let i = 0 ; i<prices.length ; i++){
        if(prices[i]-min>maxProfit){
            maxProfit = prices[i]-min;
        }
        //check min val in the arr if 1st val is not min
        if(prices[i]<min){
            min = prices[i];
        }
    }
    return maxProfit;
    
};