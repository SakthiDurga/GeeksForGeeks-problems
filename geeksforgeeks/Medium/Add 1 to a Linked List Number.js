/* Structure of linked list Node
class Node{
    int data;
    Node next;

    Node(int x){
        data = x;
        next = null;
    }
}
*/
class Solution {
    public Node addOne(Node head) {
        Node curr = reverse(head);
        Node dummy = curr;
        int carry = 1;
        while(dummy != null && carry > 0){
            int sum = dummy.data + carry;
            dummy.data = sum%10;
            carry = sum / 10;
            if (dummy.next == null && carry > 0){
                dummy.next = new Node(carry);
                carry = 0;
            }
            dummy = dummy.next;
        }
        return reverse(curr);
        
    }
    public Node reverse(Node head){
        Node curr = head;
        Node prev = null;
        while(curr != null){
            Node next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }
}