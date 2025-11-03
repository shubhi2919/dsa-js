//https://leetcode.com/problems/merge-two-sorted-lists/description/

//without dummy node
var mergeTwoLists = function(l1, l2) {
    //corner case if either of the list are empty
    if(!l1){
        return l2;
    }
    if(!l2) {
        return l1;
    }
    //starting point
    let curr = null;
 
    //1st comparison for finding start or curr
    if(l1.val < l2.val){
        curr = l1
        l1 = l1.next;
    }else{
        curr = l2;
        l2 = l2.next;
    }
       let startHead = curr;
    while(l1 && l2){
        if(l1.val < l2.val){
            curr.next = l1;
            l1 = l1.next;
        }
       else{
            curr.next = l2;
            l2 = l2.next;
        }
        curr = curr.next;
    }
    //if l1 or l2 ends
    if(!l1){
        curr.next = l2
    }
    if(!l2){
        curr.next = l1;
    }
    return startHead;
};

//with dummy node
//no first comparison needed
var mergeTwoLists = function(l1, l2) {
    let dummy  = new ListNode();
    let curr = dummy;
    while(l1 && l2){
        if(l1.val < l2.val){
            curr.next = l1;
            l1 = l1.next;
        }
       else{
            curr.next = l2;
            l2 = l2.next;
        }
        curr = curr.next;
    }
    //if l1 or l2 ends
    if(!l1){
        curr.next = l2
    }
    if(!l2){
        curr.next = l1;
    }
    return dummy.next;
};