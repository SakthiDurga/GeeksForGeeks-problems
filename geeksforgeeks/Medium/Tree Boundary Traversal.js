/* Structure of a Binary Tree node
class Node {
    int data;
    Node left, right;

    Node(int val) {
        data = val;
        left = right = null;
    }
} */

class Solution {
    public ArrayList<Integer> boundaryTraversal(Node root) {
        // code here
        ArrayList<Integer> list = new ArrayList<>();
        if(root == null) return list;
        if(!isLeaf(root)){
            list.add(root.data);
        }
        addLeftBoundary(root.left, list);
        addLeaf(root, list);
        addRightBoundary(root.right, list);
        return list;
    }
    public boolean isLeaf(Node node){
        return node.left == null && node.right == null;
    }
    public void addLeftBoundary(Node left, ArrayList<Integer> list){
        while(left != null){
            if(!isLeaf(left)) list.add(left.data);
            if(left.left != null) left = left.left;
            else left = left.right;
        }
    }
    public void addLeaf(Node node, ArrayList<Integer> list){
        if(node == null) return;
        addLeaf(node.left, list);
        if(isLeaf(node)) list.add(node.data);
        addLeaf(node.right, list);
    }
    public void addRightBoundary(Node right, ArrayList<Integer> list){
        ArrayList<Integer> rightBoundary = new ArrayList<>();
        while(right != null){
            if(!isLeaf(right)) rightBoundary.add(right.data);
            if(right.right != null) right = right.right;
            else right = right.left;
        }
        Collections.reverse(rightBoundary);
        list.addAll(rightBoundary);
    }
}