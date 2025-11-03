//https://leetcode.com/problems/majority-element/description/?envType=study-plan-v2&envId=top-interview-150
//with hashmap - 6ms
var majorityElement = function(nums) {

    const hash = {};
    for(let i = 0 ; i<nums.length ; i++){
        if(!hash[nums[i]]){
            //keys value that maintains the count of occurence
            hash[nums[i]] = 1;
        }else{
            hash[nums[i]]++;
        }
        if(hash[nums[i]]>Math.floor(nums.length/2)){
            return nums[i];
        }
    }
    
};