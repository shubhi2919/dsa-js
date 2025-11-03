let n = 153;
let res = 0;
let sum = 0
while(n>0){
    let last = n%10;
    n = Math.floor(n/10)
    sum = sum + last*last*last
}
console.log(sum)