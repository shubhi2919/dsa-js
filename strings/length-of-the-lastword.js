//https://leetcode.com/problems/length-of-last-word/

//with js methods trim and split
var lengthOfLastWord = function(s) {
     s = s.trim().split(" ");
     return s[s.length-1].length
};


//reverse loop
var lengthOfLastWord = function(s) {
    let i = s.length-1 // last index
    //trim extra spaces from last
    while(i>=0){
        if(s[i]===" "){
            i--;
        }else{
            break;
        }
    }
    //count the letters of last word
    let count = 0;
    while(i>=0){
       if(s[i]!==" "){
        i--;
        count++
       }
       else{
        break;
       }
    }
    return count;
};

