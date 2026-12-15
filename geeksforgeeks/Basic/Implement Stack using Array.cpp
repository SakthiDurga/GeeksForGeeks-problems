class myStack {
    private int[] arr;
    private int capacity;
    private int topIndex;
    public myStack(int n) {
        // Define Data Structures
        this.capacity = n;
        this.arr = new int[n];
        this.topIndex = -1;
    }

    public boolean isEmpty() {
        // check if the stack is empty
        return topIndex == -1;
    }

    public boolean isFull() {
        // check if the stack is full
        return topIndex == capacity - 1;
    }

    public void push(int x) {
        // Inserts x at the top of the stack
        if(isFull()) return;
        arr[++topIndex] = x;
    }

    public void pop() {
        // Removes an element from the top of the stack
        if(isEmpty()) return;
        topIndex--;
    }

    public int peek() {
        // Returns the top element of the stack
        if(isEmpty()) return -1;
        return arr[topIndex];
    }
}