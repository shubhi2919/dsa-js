class Solution {
    countDigit(n) {
       let count = 0;
       while(n>0){
        lastDigit = n%10;//extract
        n = Math.floor(n/10); // next digit int part
        count++
       }
       return count;
    }
}

//logarthmic approach
let n = 2341;
let c = Math.floor(Math.log10(n)+1);
console.log(c)