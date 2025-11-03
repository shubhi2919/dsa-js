//https://leetcode.com/problems/swap-nodes-in-pairs/

//iterative approad
var swapPairs = function(head) {
    if(!head || !head.next){
        return head;
    }
    let dummy = new ListNode();
    dummy.next = head
    let prev = dummy;
    let curr = head;
    let n = head.next;

    while(curr&&n){
       //swap pointers 
       prev.next = n;
       curr.next = n.next;
       n.next = curr;
         prev = curr;
        curr = prev.next;
        n = curr && curr.next;

    }
  
    return dummy.next;
};