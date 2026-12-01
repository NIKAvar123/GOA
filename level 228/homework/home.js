// Level 228 — Binary Search

// რა არის Binary Search?

// Binary Search არის ძებნის ალგორითმი, რომელიც გამოიყენება **დალაგებულ მასივში** ელემენტის სწრაფად მოსაძებნად.

// ყოველ ნაბიჯზე ვიღებთ შუა ელემენტს და საძიებო სივრცეს ნახევრამდე ვამცირებთ.

// javascript
// const numbers = [2, 5, 8, 12, 16, 23, 38, 45, 56];


// // Recursive Binary Search
// function binarySearchRecursive(arr, target, left, right) {
//     if (left > right) {
//         return -1;
//     }

//     const middle = Math.floor((left + right) / 2);

//     if (arr[middle] === target) {
//         return middle;
//     }

//     if (target < arr[middle]) {
//         return binarySearchRecursive(
//             arr,
//             target,
//             left,
//             middle - 1
//         );
//     }

//     return binarySearchRecursive(
//         arr,
//         target,
//         middle + 1,
//         right
//     );
// }



// function binarySearchIterative(arr, target) {
//     let left = 0;
//     let right = arr.length - 1;

//     while (left <= right) {
//         const middle = Math.floor((left + right) / 2);

//         if (arr[middle] === target) {
//             return middle;
//         }

//         if (target < arr[middle]) {
//             right = middle - 1;
//         } else {
//             left = middle + 1;
//         }
//     }

//     return -1;
// }


// // Test
// const target = 23;

// const recursiveResult = binarySearchRecursive(
//     numbers,
//     target,
//     0,
//     numbers.length - 1
// );

// const iterativeResult = binarySearchIterative(
//     numbers,
//     target
// );

// console.log("Recursive:", recursiveResult);
// console.log("Iterative:", iterativeResult);
// ```

// შედეგი:

// ```text
// Recursive: 5
// Iterative: 5


// ორივე ფუნქცია `23`-ის ინდექსს აბრუნებს. Binary Search-ის დროითი სირთულეა `O(log n)`.
