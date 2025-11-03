//bubble sort
let arr = [5,4,9,1,0];

function bubbleSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n; i++){
        //to break the loop if no swapping happens
        let isSwapped = false;
        for (let j = 0; j < n - 1 - i; j++){
            if (arr[j] > arr[j + 1]) {
                //swap
                let temp = arr[j];//9
                arr[j] = arr[j+1];//0
                arr[j + 1] = temp;//9
                isSwapped = true;
            }

        }
        //  break the loop i if no swapping happens
        if (!isSwapped) {
            break;
        }
    }
    return arr;
}
const result = bubbleSort(arr)
console.log(result)