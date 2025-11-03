var isPalindrome = function(head) {
    //find middle element
    let slow = head;
    let fast = head;
    while(fast!=null && fast.next!=null){
        slow = slow.next;
        fast = fast.next.next;
    }
    //slow will contain mid element

    //reverse LL
    let prev = null;
    let curr = slow;
    while(curr){
        let temp = curr.next;
        curr.next = prev;
        prev = curr;
        curr = temp;
    }
    //check for palindrome
    //1st list 
    let start = head;

    //2nd list starts from prev after reversing
    let end = prev;
    while(end){
        if(start.val != end.val){
            return false;
        }
        start = start.next;
        end = end.next;
        
    }
    return true;
    
};