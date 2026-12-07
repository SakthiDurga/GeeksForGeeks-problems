/* Structure of Linked List Node
class Node {
    int data;
    Node next;

    Node(int x) {
        data = x;
        next = null;
    }
}*/

class Solution {
    public int lengthOfLoop(Node head) {
        // code here
        Node slow = head;
        Node fast = head;
        while(fast != null && fast.next != null){
            slow = slow.next;
            fast = fast.next.next;
            if(slow == fast){
                return count(slow);
            }
        }
        return 0;
    }
    public int count(Node meetingPoint){
        int length = 1;
        Node current = meetingPoint.next;
        while(current != meetingPoint){
            length++;
            current = current.next;
        }
        return length;
    }
}