//https://leetcode.com/problems/power-of-two/
//solution with using recursion
var isPowerOfTwo = function(n) {
   if(n==1) return true;
   if(n%2!==0 || n<=0){
    return false;
   }
   return isPowerOfTwo(n/2)
};