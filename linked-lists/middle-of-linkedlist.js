/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
//  if ye likha hota  -->  @return {Number} toh humhe slow.val return karna hota
 */
var middleNode = function(head) {
    let slow = head;
    let fast = head;
    //we dont write fast.next!=null before fast!=null because js reads from left to right
    //and it will start finding null.next!=null at the end of loop which is stupid!
    // while(fast!=null && fast.next!=null){
        //below code is same as above as we are check if fast and fast.next exists or not
    while(fast && fast.next){
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
};