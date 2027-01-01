/*
class Node {
    int data;
    Node left, right;

    Node(int val) {
        this.data = val;
        this.left = null;
        this.right = null;
    }
} */

class Pair{
    Node node;
    int line;
    public Pair(Node node, int line){
        this.node = node;
        this.line = line;
    }
}
class Solution {
    public ArrayList<Integer> topView(Node root) {
        // code here
        ArrayList<Integer> ans = new ArrayList<>();
        if(root == null) return ans;
        Map<Integer, Integer> map = new TreeMap<>();
        Queue<Pair> q = new LinkedList<>();
        q.offer(new Pair(root, 0));
        while(!q.isEmpty()){
            Pair pair = q.poll();
            Node node = pair.node;
            int line = pair.line;
            if(!map.containsKey(line)) map.put(line, node.data);
            if(node.left != null) q.offer(new Pair(node.left, line - 1));
            if(node.right != null) q.offer(new Pair(node.right, line + 1));
        }
        for(Map.Entry<Integer, Integer> entry : map.entrySet()){
            ans.add(entry.getValue());
        }
        return ans;
    }
}