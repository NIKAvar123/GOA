class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class Queue {
    constructor() {
        this.front = null;
        this.rear = null;
    }

    enqueue(data) {
        let node = new Node(data);

        if (this.front === null) {
            this.front = node;
            this.rear = node;
        } else {
            this.rear.next = node;
            this.rear = node;
        }
    }

    dequeue() {
        if (this.front === null) {
            return null;
        }

        let data = this.front.data;
        this.front = this.front.next;

        return data;
    }

    peek() {
        return this.front.data;
    }

    isEmpty() {
        return this.front === null;
    }
}
