
const obj = {};
const res = [];


// const arr = [1,2,3,2,1];
for(let i = 0 ; i< arr.length ; i++){
    if(obj[arr[i]]){
       res.push(arr[i]); // if element is already present in the object, push it to the result array
       obj[arr[i]]++ // increment the count of the element in the object
    } 
    else{
        obj[arr[i]] = 1 // if element is not present in the object, add it with count 1
    }    
}

console.log(obj);
console.log(res);






