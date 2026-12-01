class Queue {
  constructor() {
    this.items = {};
    this.head = 0;
    this.tail = 0;
  }

  enqueue(value) {
    this.items[this.tail] = value;
    this.tail++;
  }

  dequeue() {
    if (this.isEmpty()) {
      return undefined;
    }

    const value = this.items[this.head];
    delete this.items[this.head];
    this.head++;

    return value;
  }

  peek() {
    return this.items[this.head];
  }

  isEmpty() {
    return this.head === this.tail;
  }

  size() {
    return this.tail - this.head;
  }
}

const queue = new Queue();

queue.enqueue("Nika");
queue.enqueue("Gio");
queue.enqueue("Ana");

console.log(queue.dequeue()); 
console.log(queue.dequeue()); 
console.log(queue.peek());  
console.log(queue.size()); 
