//sum of n numbers using recursion
let n = parseInt(prompt("num?"));

function main(){
    func(n,0);
  
}
function func(i,sum){
    if(i<1){
        console.log(sum);
          return;
    }
    func(i-1,sum+i);
}
main()


// for leetcode
class Solution {
    NnumbersSum(N) {
         function func(i, sum) {
            if (i < 1) {
                return sum;
            }
            return func(i - 1, sum + i);
        }
        return func(N, 0);
    }
    
  
}


//functional recursion
// let n = parseInt(prompt("num?")) //3

function main(){
    function func(n){
        if(n === 0){
            return 0;
        }
        return n+func(n-1)
    }
    // return func(n);
    console.log(func(n))
}
main()


//factorial
// let n = parseInt(prompt("num?")) //3

function main(){
    function func(n){
        if(n === 1){
            return 1;
        }
        return n*func(n-1)
    }
    // return func(n);
    console.log(func(n))
}
main()