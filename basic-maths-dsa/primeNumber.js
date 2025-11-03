class Solution {
    isPrime(n) {
          //your code goes here
          let arr = [];
         for(let i = 0 ; i<=n ; i++){
            if(n%i === 0){
              arr.push(i)
            }
         }
         if(arr.length>2){
            return false;
         }else{
            return true;
         }
    }
}