class Solution {
    reverseNumber(n) {
        let reverse =[]
        while(n>0){
          let lastDigit = n%10; //extract 5//2
          reverse.push(lastDigit);
          n = Math.floor(n/10);
         
        }
       return parseInt(reverse.join('')) // convert array to string with join and then to number with parseInt
       
        
    }
}

//with a variable
var reverse = function(x) {
    let revNum = 0
        while(x>0){
          let lastDigit = x%10; //extract 5//2
          x = Math.floor(x/10);
          revNum = (revNum*10)+lastDigit
        }
       return revNum
};

// if num = -1234, then we can do it like this
var reverse = function(x) {
    let revNum = 0
    let sign = x<0?-1:1; //preserve the sign
    x = Math.abs(x);
        while(x>0){
          let lastDigit = x%10; //extract 5//2
          x = Math.floor(x/10);
          revNum = (revNum*10)+lastDigit
        }
       return sign*revNum // to restore the sign
//This line checks if the reversed number is within the 32-bit signed integer range:
// return revNum < Math.pow(-2,31) || revNum > Math.pow(2,31)-1 ? 0 : sign*revNum; // to handle overflow 

//  Math.pow(-2,31) is the minimum value for a 32-bit signed integer: -2147483648
// Math.pow(2,31)-1 is the maximum value: 2147483647
// The line means:

// If revNum is less than -2147483648 or greater than 2147483647, return 0 (to indicate overflow).
// Otherwise, return the reversed number with its original sign (sign * revNum).
    
};