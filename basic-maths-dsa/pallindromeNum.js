/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function(x) {
    let rev = 0;
    let ogNum = x;
    while(x>0){
        let last = x%10;
        x = Math.floor(x/10);
        rev = rev*10+last;
    }
    if(rev===ogNum){
        return true;//121
    }else {
        return false; //-121//10
    }
};