// https://leetcode.com/problems/remove-linked-list-elements/description/

var removeElements = function(head, val) {
    let sentinel = new ListNode();
    //point it to head
    sentinel.next = head;
    let prev = sentinel;
    //IMP-whenever prev.next.next is present always add && prev.next!=null
    while(prev!=null && prev.next!=null){
        if(prev.next.val === val){
            //remove elem
            prev.next = prev.next.next;
        }
        else{
            prev = prev.next;
        }
    }
    //sentinel.next is pointing to head so just return that
    return sentinel.next;
};