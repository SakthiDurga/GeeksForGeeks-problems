/*Structure of the doubly linked list  Node
class Node {
  public int data;
  public Node next;
  public Node prev;

  public Node(int x) {
      data = x;
      next = null;
      prev = null;
  }
};*/

class Solution {
    public Node deleteAllOccurOfX(Node head, int x) {
        // code here
        if(head == null) return null;
        Node curr = head;
        while(curr != null){
            if(curr.data == x){
                if(curr == head){
                    head = head.next;
                }
                Node nextNode = curr.next;
                Node prevNode = curr.prev;
                if(nextNode != null){
                    nextNode.prev = prevNode;
                }
                if(prevNode != null){
                    prevNode.next = nextNode;
                }
                curr = nextNode;
            } else{
                curr = curr.next;
            }
        }
        return head;
    }
}