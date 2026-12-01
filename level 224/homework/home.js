// 1. Queue-ის შექმნა და რიცხვების დამატება
const queue1 = [];

queue1.push(10);
queue1.push(20);
queue1.push(30);
queue1.push(40);
queue1.push(50);

console.log(queue1);


// 2. პირველი ელემენტის ამოღება
const queue2 = [10, 20, 30, 40, 50];

const first = queue2.shift();

console.log(first);


// 3. FIFO-ის შემოწმება
const queue3 = [];

queue3.push("Giorgi");
queue3.push("Nika");
queue3.push("Luka");

console.log(queue3.shift());
console.log(queue3.shift());
console.log(queue3.shift());


// 4. ახალი ელემენტის დამატება
const queue4 = [10, 20, 30];

queue4.push(40);

console.log(queue4);


// 5. ორი ელემენტის ამოღება
const queue5 = [10, 20, 30, 40, 50];

queue5.shift();
queue5.shift();

console.log(queue5);
