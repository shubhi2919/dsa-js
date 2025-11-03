//https://leetcode.com/problems/sort-an-array/

//merge-sort

var sortArray = function(nums) {
    
    //merge sort
    //base condition
    if(nums.length<=1){
        return nums;
    }
    let mid = Math.floor(nums.length/2);
    let left = sortArray(nums.slice(0,mid));
    let right = sortArray(nums.slice(mid));
    
    return merge(left,right);
  

};
  //merge helper function
    function merge(left,right){
        let m = left.length; let n = right.length;
        let leftCopy = left.slice(0,m);
        let p1 = 0;
        let p2 = 0;
        for(let i=0;i<m+n;i++){
            if(p2>=n || (p1<m && leftCopy[p1]<right[p2])){
                left[i] = leftCopy[p1];
                p1++;
            }else{
                 left[i] = right[p2];
                 p2++;
            }
        }
        return left; //this is our single sorted arr of left and right elems
    }