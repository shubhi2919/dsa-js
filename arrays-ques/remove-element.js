//My solution with count - https://leetcode.com/problems/remove-element/
var removeElement = function(nums, val) {
    let numsLen = nums.length;
    let count = 0;
    for(let i = 0 ; i<nums.length ; i++){
        if(nums[i]==val){
            nums.splice(i,1);
            i--;
            count++
        }
    }
    return numsLen-count
};

//two pointers solution

var removeElement = function(nums, val) {
    let x = 0;
    for(let i = 0 ; i < nums.length ; i++){
        if(nums[i]!=val){
            nums[x]=nums[i];
            x++
        }
      
    }
      return x
};