// //print n to 1 nums
// function fun(num) {
//     if (num == 0) return;
//     console.log(num)
//     num = num - 1;
//     fun(num)
// }
// let num = 5;
// fun(num)

//print 1 to n nums
// function fun(num,n) {
//     if (num > n) { return; } //fun(6) par return happens
//     console.log(num);
//     num = num + 1;
//     fun(num,n)
// }
// let num = 1; let n = 5;
// fun(num,n);


//sum of n numbers

function sum(n) {
    if (n == 0) {
        return 0;
    }
    return n + sum(n - 1);
}
console.log(sum(5));


//sum of all numbers in an array
// let arr = [5, 3, 2, 0, 1];

function sum(n) {
    if (n == 0) { return arr[0] } //the sum for 0th element will be element itself
    return arr[n] + sum(n-1)
}

console.log(sum(arr.length-1))
//we pass last index ie 4 so it runs from 4 to 0 index


//sum of odd numbers in an array
let arr = [5, 3, 2, 0, 1];

function sum(n) {
    //check if odd num is there at index
    let isOdd = arr[n] % 2 != 0 ? true : false;
    //base condition - arr[0] is odd? if not odd return 0
    if (n == 0) {
        if (isOdd) {
            return arr[0]
        } else {
            return 0;
        }
    }
    //recursive condition
    return isOdd ? arr[n] + sum(n - 1) : 0 + sum(n - 1);
   
}


console.log(sum(arr.length-1))
//we pass last index ie 4 so it runs from 4 to 0 index


//factorial

//n = 5 //5! = 5*4*3*2*1 = 120
//3! = 3x2x1 = 6

function fact(n) {
    //base condition
    if (n == 1) {
        return 1;
    }
    //recursive condition
    return n*fact(n-1)
}
console.log(fact(3))