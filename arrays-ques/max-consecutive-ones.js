//https://leetcode.com/problems/max-consecutive-ones/description/
//2ms my solution
var findMaxConsecutiveOnes = function(nums) {
    let x = 0;
    let max = 0;
    for(let i = 0 ; i<nums.length ; i++){
        if(nums[i]===1){
            x++;
        }
        if(x>max){
            max = x;
        }
        if(nums[i]!==1){
            x=0;
        }
    }
    return max;
};

//0 ms solution

var findMaxConsecutiveOnes = function(nums) {
    let x = 0;
    let max = 0;
    for(let i = 0 ; i<nums.length ; i++){
        if(nums[i]===1){
            x++;
            max = Math.max(x,max);
        } else{
            x=0;
        }
    }
    return max;
};