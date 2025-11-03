//reverse an arr

//using for loop
let arr = [1, 2, 3, 4, 2];
let reverse=[];
for(let i = arr.length-1 ; i>=0;i--){
    reverse.push(arr[i]);
}
console.log(reverse); // [2, 4, 3, 2, 1]

//using 2 pointers
let left = 0;
let right = arr.length-1;
while(left<right){
    let temp = arr[left];
    arr[left] = arr[right];
    arr[right]= temp;
    left++;
    right--
    console.log(arr)
}


//using recursion in 2 pointers way

// const arr = [1,2,3,4,2];
// let left = 0;
// let right = arr.length-1;
function main(){
    func(0,arr.length-1);
      console.log(arr); // [2, 4, 3, 2, 1]  
    // return arr;
}
function func(left,right){
    if(left>=right){
        return 0;
    }
    //swap nums
        let temp = arr[left];
        arr[left] = arr[right];
        arr[right]= temp;
       
        func(left+1,right-1);
             
}
main();


//using recursion in 1 pointer way
// const arr = [1,2,3,4,2];
let i = 0;
let n = arr.length;
console.log(Math.floor(n/2))
function main(){
    func(0);
    console.log(arr);
}
function func(i){
    if(i>=Math.floor(n/2)){
        return 0;
    }
    //swap nums
        let temp = arr[i];
        arr[i] = arr[n-i-1];
        arr[n-i-1]= temp;
        func(i+1);
        //  console.log(arr);              
}
main();

//for leetcode
class Solution {
    reverse(arr, n) {
        function helper(i) {
            if (i >= Math.floor(n / 2)) {
                return;
            }
            // swap elements
            let temp = arr[i];
            arr[i] = arr[n - i - 1];
            arr[n - i - 1] = temp;
            helper(i + 1);
        }
        helper(0);
        return arr;
    }
}

//2 pointers way for leetcode
class Solution {
    reverse(arr, n) {
        function helper(left, right) {
            if (left >= right) {
                return;
            }
            // swap elements
            let temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;
            helper(left + 1, right - 1);
        }
        helper(0, n - 1);
        return arr;
    }
}

// Example usage:
// const arr = [1, 2, 3, 4, 2];
// let n = arr.length;
// let sol = new Solution();
// console.log(sol.reverse(arr, n)); // Output: [2, 4, 3, 2, 1]


//palindrome str check using recursion
// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler

let str= "112";//MADAM
let checker = false;

function func(left,right){
    if(left>=right){
        return 0;
    }
    //check equality
    if(str[left]===str[right]){
       checker = true
    } else{
        checker = false
    } // let str= "aabbaaa";
    func(left+1,right-1)
}
function main(){
    func(0,str.length-1)
    console.log(checker)
}
main();

//refactored version
class Solution {
    isPalindrome(str) {
        function helper(left, right) {
            if (left >= right) {
                return true; // Base case: all characters matched
            }
            if (str[left] !== str[right]) {
                return false; // Mismatch found
            }
            return helper(left + 1, right - 1); // Recursive call
        }
        return helper(0, str.length - 1);
    }
}



//fibonacci using multiple recursion calls
function func(n){
    if(n<=1){
        return n;
    }
     return func(n-1)+func(n-2); //lash and second last
}
function main(){
    func(4)
    console.log(func(4))
}

main();

//leetcode version
class Solution {
    fib(n) {
        function func(n){
            if(n<=1){
                return n;
            }
            return func(n-1)+func(n-2);
        }
        return func(n)
    }
}
