//https://leetcode.com/problems/intersection-of-two-linked-lists/description/

var getIntersectionNode = function(headA, headB) {
  let nodeSet = new Set();
  let curr1 = headA;
  while(curr1){
    nodeSet.add(curr1)
    curr1 = curr1.next;
  }
  let curr2 = headB;
  while(curr2){
    if(nodeSet.has(curr2)){
        return curr2;
    }
    curr2 = curr2.next;
  }
  return null;
};