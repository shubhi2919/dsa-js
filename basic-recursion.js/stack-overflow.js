//recursion simple example
let count = 0;
function main() {
    recursiveFunc();
    console.log("recursion done!")
}
function recursiveFunc() {
    if (count === 4) {
        // if i dont add this base condition stack overflow will happen 
        console.log(count);
    } else {
        count++
        recursiveFunc();
    }
}

main();

// print name n times
let n = parseInt(prompt("Enter the number"))

function main(){
    func(1,n);
}
function func(i,n){
    if(i>n){
        return 0;
    }
    console.log("shubhi");
    func(i+1,n)
}
main();

//print 1 to n using recursion

// let n = parseInt(prompt("num?"));

const main = () =>{
    func(1,n);
}

const func = (i,n) =>{
    if(i>n){
        return 0;
    }
   console.log(i);
    func(i+1,n)
    
}

main()




//another way to print n to 1 using recursion
// let n = parseInt(prompt("num?"));

const main = () =>{
    func(n,n);
}

const func = (i,n) =>{
    if(i<1){
        return 0;
    }
  console.log(i);
    func(i-1,n)
}

main();


//print 1 to n using recursion - backtracking

// let n = parseInt(prompt("num?"));

function main(){
    func(n,n)
};
function func(i,n){
   if(i<1){
       return 0;
   }
   //idhar console ni likenge
   func(i-1,n);
   console.log(i)
}
main()

//print n to 1 using recursion -backtracking

// let n = parseInt(prompt("num?"));

const main = () =>{
    func(1,n);
}

const func = (i,n) =>{
    if(i>n){
        return 0;
    }
//   console.log(i);
    func(i+1,n)
      console.log(i);
    
}