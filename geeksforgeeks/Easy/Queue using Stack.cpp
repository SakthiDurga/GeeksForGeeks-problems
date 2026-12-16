class myQueue {

    // Initialize your data members
    Stack<Integer> input = new Stack<>();
    Stack<Integer> output = new Stack<>();
    void enqueue(int x) {
        // Implement enqueue operation
        input.push(x);
    }

    void dequeue() {
        // Implement dequeue operation
        if(input.isEmpty() && output.isEmpty()) return;
        if(output.isEmpty()){
            while(!input.isEmpty()){
                output.push(input.pop());
            }
        }
        output.pop();
    }

    int front() {
        // Implement front operation
        if(input.isEmpty() && output.isEmpty()) return -1;
        if(output.isEmpty()){
            while(!input.isEmpty()){
                output.push(input.pop());
            }
        }
        return output.peek();
    }

    int size() {
        // Implement size operation
        return output.size() + input.size();
    }
}
