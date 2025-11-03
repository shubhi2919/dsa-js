var reverseString = function(s) {
    let len = s.length;
    let half = Math.floor(len/2);
    for(let i = 0 ; i<half ; i++){
        //swap(i,n-i-1)
        let temp = s[i];
        s[i] = s[len-i-1];
        s[len-i-1] = temp;
    }
};