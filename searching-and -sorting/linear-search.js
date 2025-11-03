//linear search
let arr = [4, 9, 0, 1, 2]
let target = 0;
function linearSearch(arr) {
    for (let i = 0; i < arr.length; i++){
        if (arr[i] == target) {
            return i;
        } 
    }
    return -1
}

console.log(linearSearch(arr))