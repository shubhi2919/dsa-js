//https://leetcode.com/problems/find-words-containing-character/description/

//with js methods
var findWordsContaining = function(words, x) {
    let res = [];
    for(let i = 0 ; i <words.length ; i++){
        if(words[i].includes(x)){
             res.push(i)
        }
    }
    return res
};

// with loop
var findWordsContaining = function(words, x) {
    let res = [];
    for(let i = 0 ; i <words.length ; i++){
      for(j = 0 ; j < words[i].length ; j++){
        if(words[i][j] == x){
            res.push(i);
            break; // even if single occurence of x is found break as no need to run rest of the loop
        }
      }
    }
    return res
};