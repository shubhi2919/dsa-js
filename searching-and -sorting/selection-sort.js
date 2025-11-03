//bubble sort
let arr = [7,1,5,4,3,2];

function selectionSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++){
        let min = i;
        //compare min and rest of the arr after current min
        for (let j = i + 1; j < n; j++){
            if (arr[j] < arr[min]) {
                min = j;
            }
        }
        //swap arr[min] with arr[i] 
        //only swap if min and i are not equal
        if (min != i) {
            let temp = arr[i]; //7
            arr[i] = arr[min];//1
            arr[min] = temp//7
        }
      
    }
    return arr;
}

const result = selectionSort(arr)
console.log(result)