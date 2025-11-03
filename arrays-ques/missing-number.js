//https://leetcode.com/problems/missing-number/
var missingNumber = function(nums) {
    let sumOfnum = 0;
    let sumOfn = Math.floor((nums.length)*(nums.length+1)/2); 
    for(let i = 0 ; i < nums.length ; i++){
        sumOfnum = sumOfnum + nums[i]
    }
    return sumOfn-sumOfnum;
};