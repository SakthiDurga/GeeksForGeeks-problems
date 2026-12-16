class Solution {
    static ArrayList<Integer> nextSmallerEle(int[] arr) {
        // code here
        int n = arr.length;
        ArrayList<Integer> output = new ArrayList<>();
        Stack<Integer> stack = new Stack();
        for(int i=n-1; i>=0; i--){
            while(!stack.isEmpty() && stack.peek() >= arr[i]){
                stack.pop();
            }
            output.add(stack.isEmpty() ? -1 : stack.peek());
            stack.push(arr[i]);
        }
        Collections.reverse(output);
        return output;
    }
}