//https://leetcode.com/problems/maximum-gap/description/

var maximumGap = function(nums) {
    let max = 0;
    const arr = nums.sort((a,b)=>{
    return a-b;
});
 if(arr.length<2){
       return 0;  
 }
for(let i = 0 ; i<arr.length ; i++){
    if(arr[i+1]-arr[i] > max){
        max = arr[i+1]-arr[i];
    }
}
return max;
};