//remove duplicates with 2 pointers - leetcode - https://leetcode.com/problems/remove-duplicates-from-sorted-array/description/?source=submission-ac

var removeDuplicates = function(nums) {
    //2 pointers
    //1st pointer for iteration and identifying duplicates-->i
    //2nd to maintain position for the unique element-->x
    let x = 0;
    for(let i = 0 ; i < nums.length ; i++){
        
        if(nums[i]>nums[x]){
           x = x+1;
           nums[x]=nums[i]
        }
    }
    return x+1
};


//leetcode aisehi streak - https://leetcode.com/problems/power-of-three/?envType=daily-question&envId=2025-08-13
var isPowerOfThree = function(n) {
   if(n<=0){
    return false;
   }
   while(n%3==0){
    n = n/3
   }
   return n===1;
};