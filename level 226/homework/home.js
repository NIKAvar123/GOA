// class Queue:
//     def __init__(self):
//         self.items = []

//     
//     def enqueue(self, item):
//         self.items.append(item)

//     
//     def dequeue(self):
//         if self.is_empty():
//             return "Queue is empty"

//         return self.items.pop(0)

//     
//     def peek(self):
//         if self.is_empty():
//             return "Queue is empty"

//         return self.items[0]

//     
//     def is_empty(self):
//         return len(self.items) == 0

//     
//     def size(self):
//         return len(self.items)

//     # Queue-ის ყველა ელემენტის ჩვენება
//     def display(self):
//         print(self.items)


// # Queue-ის შექმნა
// queue = Queue()

// # ელემენტების დამატება
// queue.enqueue("Giorgi")
// queue.enqueue("Nino")
// queue.enqueue("Luka")

// # Queue-ის ჩვენება
// queue.display()

// # პირველი ელემენტის ნახვა
// print(queue.peek())

// # პირველი ელემენტის ამოღება
// print(queue.dequeue())

// # დარჩენილი ელემენტების ჩვენება
// queue.display()

// # რაოდენობის შემოწმება
// print(queue.size())

// # ცარიელია თუ არა?
// print(queue.is_empty())
