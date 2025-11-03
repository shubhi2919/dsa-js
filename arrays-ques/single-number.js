//solution with hashmap 
//https://leetcode.com/problems/single-number/
var singleNumber = function(nums) {
    const hash = {

    }
    for(let i = 0 ; i < nums.length ; i++){
        //check if obj has the value if not give the count 1 
        //else increase count 
        if(!hash[nums[i]]){
           hash[nums[i]] = 1;   
        }else{
           hash[nums[i]]++;
        }
        
    }
    for(let i = 0 ; i < nums.length ; i++){
        if(hash[nums[i]]===1){
            return nums[i]
        }
    }

};

//solution with XOR
var singleNumber = function(nums) {
    let xor = 0;
    for(let i = 0 ; i < nums.length ; i++){
        xor = xor ^ nums[i];
    }
    return xor;

};