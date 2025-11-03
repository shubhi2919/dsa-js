//https://leetcode.com/problems/remove-nth-node-from-end-of-list/

//Approach 1: Using 2 passes
var removeNthFromEnd = function (head, n) {
    let sentinel = new ListNode();
    sentinel.next = head;
    let length = 0;
    //find length
    while (head) {
        head = head.next;
        length++;
    }
    //find previous position before the deleleting elem(len-n)
    prevPos = length - n;
    let prev = sentinel;
    for(let i = 0 ; i<prevPos ; i++){
        prev = prev.next;
    }
    //now prev would have reached to a place before the deleting elem
    prev.next = prev.next.next;
    return sentinel.next;
};

//Approach 2: Using 1 pass and 2 pointers