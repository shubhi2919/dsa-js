//https://leetcode.com/problems/linked-list-cycle/description/
//Approach 1 : Using Hash table - SET
var hasCycle = function(head) {
    let seenNodes = new Set();
    let curr = head;
    while(curr!=null){
       if(seenNodes.has(curr)){
        return true;
       }else{
        seenNodes.add(curr);
        curr = curr.next;
       }
    }
    return false;
    
};


//Approach 2 : Using Floyd's Cycle Detection Algorithm
var hasCycle = function(head) {
   let fast = head;
   let slow = head;
   while(fast!=null && fast.next!=null){
    fast = fast.next.next;
    slow = slow.next;
    if(slow == fast){
    return true;
   }
   }
  
   return false;
};