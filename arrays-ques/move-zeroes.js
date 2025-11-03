//https://leetcode.com/problems/move-zeroes/description/
var moveZeroes = function(nums) {
    let x = 0;
  
    for(let i = 0 ; i < nums.length ; i++){
        if( nums[i]!=0){
            nums[x] = nums[i];
            x++
        }
    }
    //once above loop ends we fill the remaining plave from x to n with 0
    for(let i = x; i<nums.length ; i++){
        nums[i] = 0;
    }
    return nums;
};

//my approach with 2 pointers and swapping takes even less time
// 1 thing to note is that when i was using nums[i]!=0 it was taking more time with !==0 0 ms
//In your code, both work for numbers, but !== is slightly faster because it skips type coercion. 
// On LeetCode, the difference is negligible, but sometimes strict checks (!==) 
// can be optimized better by JavaScript engines, resulting in 0 ms runtime.
var moveZeroes = function(nums) {
    let x = 0;
    for(let i = 0 ; i < nums.length ; i++){
        if( nums[i]!==0){
            let temp = nums[x]
            nums[x] = nums[i];
            nums[i] = temp
            x++
        }
    }
   
    return nums;
};
