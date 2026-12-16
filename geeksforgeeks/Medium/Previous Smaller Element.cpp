class Solution {
    public static ArrayList<Integer> prevSmaller(int[] arr) {
        // code here
        ArrayList<Integer> output = new ArrayList<>();
        int n = arr.length;
        Stack<Integer> stack = new Stack();
        for(int i=0; i<n; i++){
            while(!stack.isEmpty() && stack.peek() >= arr[i]){
                stack.pop();
            }
            output.add(stack.isEmpty() ? -1 : stack.peek());
            stack.push(arr[i]);
        }
        return output;
    }
}