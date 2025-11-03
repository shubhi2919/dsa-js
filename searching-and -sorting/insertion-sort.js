const a = [7, 4, 3, 5, 1, 2];

function insertionSort(a) {
    for (let i = 1; i < a.length; i++){
    let prev = i-1;
    let curr = a[i];
    //shift prev till prev < curr
    while (a[prev] > curr && prev >= 0) {
        a[prev + 1] = a[prev]; 
        prev--;
    }
    a[prev + 1] = curr;
    }
    return a;

}
console.log(insertionSort(a));
