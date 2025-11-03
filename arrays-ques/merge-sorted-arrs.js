
//https://leetcode.com/problems/merge-sorted-array/
//approach 1 - with copy of nums1 which is extra space and 2 pointers
var merge = function(nums1, m, nums2, n) {
   let p1 = 0 ;
   let p2 = 0;
   nums1Copy = nums1.slice(0,m);
   for(let i = 0 ; i<m+n;i++){
    //if p2 is out of bounds or p1 is less than nums2[p2]

    if( p2>=n || (p1<m && nums1Copy[p1]<nums2[p2])){
        
        nums1[i] = nums1Copy[p1];
        p1++;
    }else{
        nums1[i] = nums2[p2];
        p2++
    }
   }
   return nums1;
    
};

//approach 2 - with 2 pointers and no extra space no copy of nums1
var merge = function(nums1, m, nums2, n) {
    //give p1 and p2 last values of arrs
    let p1 = m-1;
    let p2 = n-1;
    //total length = m+n //also reverse loop we need because we are filling from last
    for(let i = m+n-1 ; i>=0 ; i--){
        //corner case when p2 value goes -1 break the loop
        if(p2<0){
            break;
        }
        //corner case only do this when p1 is greater or = 0
        if(p1>=0 && nums1[p1]>nums2[p2]){
            nums1[i] = nums1[p1];
            p1--;
        }
        else{
            nums1[i] = nums2[p2];
            p2--;
        }
    }
    return nums1;
};
