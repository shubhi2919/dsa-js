//https://leetcode.com/problems/rotate-list/description/

var rotateRight = function(head, k) {
    //corner case
    if(!head || !head.next){
        return head;
    }
    //calculate the length
    let len = 0;
    let curr = head;
    while(curr){
        curr = curr.next;
        len++;
    }
    k = k%len;
    let slow  = head;
    let fast = head;
    //move fast k steps ahead of slow
    for(let i = 0 ; i<k ; i++){
        fast = fast.next;
    }
    while(fast.next){
      fast = fast.next;
      slow = slow.next;
    }
      fast.next = head;
      let newHead = slow.next;
      slow.next = null;
      return newHead;
};