//https://leetcode.com/problems/fibonacci-number/description/

var fib = function(n) {
    if(n<=1){
        return n;
    }
    return fib(n-1) + fib(n-2);
};