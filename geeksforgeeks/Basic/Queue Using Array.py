class myQueue {
    int arr[];
    int capacity;
    int front;
    int size;
    // Constructor
    public myQueue(int n) {
        // Define Data Structures
        this.capacity = n;
        this.arr = new int[capacity];
        this.front = 0;
        this.size = 0;
    }

    public boolean isEmpty() {
        // Check if queue is empty
        return size == 0;
    }

    public boolean isFull() {
        // Check if queue is full
        return size == capacity;
    }

    public void enqueue(int x) {
        // Enqueue
        if(isFull()) return;
        int rear = (front + size)%capacity;
        arr[rear] = x;
        size++;
    }

    public void dequeue() {
        // Dequeue
        if(isEmpty()) return;
        front = (front + 1)%capacity;
        size--;
    }

    public int getFront() {
        // Get front element
        if(isEmpty()) return -1;
        return arr[front];
    }

    public int getRear() {
        // Get last element
        if(isEmpty()) return -1;
        int rear = (front + size -1)%capacity;
        return arr[rear];
    }
}
