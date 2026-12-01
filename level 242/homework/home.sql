
/*
LEVEL 242 — SORTING ALGORITHMS

Sorting არის მონაცემების დალაგება ზრდადობით ან კლებადობით.

მაგალითად:
[5, 3, 8, 1, 2]

ზრდადობით:
[1, 2, 3, 5, 8]

სორტირების ალგორითმები:
1. Selection Sort
2. Insertion Sort
3. Merge Sort
4. Quick Sort
*/


// ========================================
// 1. SELECTION SORT
// ========================================

/*
Selection Sort ყოველ ეტაპზე ეძებს
ყველაზე პატარა რიცხვს და ათავსებს
მას სწორ პოზიციაზე.

როგორ მუშაობს:
1. ვიწყებთ მასივის პირველი ელემენტიდან.
2. ვეძებთ ყველაზე პატარა ელემენტს.
3. ვცვლით ადგილს მიმდინარე ელემენტთან.
4. ვაგრძელებთ შემდეგ პოზიციაზე.

Time Complexity:
Best: O(n²)
Average: O(n²)
Worst: O(n²)

Space Complexity: O(1)
*/

function selectionSort(arr) {
    for (let i = 0; i < arr.length; i++) {

        let minIndex = i;

        for (let j = i + 1; j < arr.length; j++) {

            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }

        let temp = arr[i];
        arr[i] = arr[minIndex];
        arr[minIndex] = temp;
    }

    return arr;
}

console.log("Selection Sort:");
console.log(selectionSort([5, 3, 8, 1, 2]));


// ========================================
// 2. INSERTION SORT
// ========================================

/*
Insertion Sort მუშაობს კარტის დალაგების მსგავსად.

როგორ მუშაობს:
1. პირველ ელემენტს ვთვლით დალაგებულად.
2. ვიღებთ შემდეგ ელემენტს.
3. ვადარებთ მარცხნივ მდებარე ელემენტებს.
4. დიდ ელემენტებს გადავწევთ მარჯვნივ.
5. მიმდინარე ელემენტს ვათავსებთ სწორ ადგილას.

Time Complexity:
Best: O(n)
Average: O(n²)
Worst: O(n²)

Space Complexity: O(1)
*/

function insertionSort(arr) {

    for (let i = 1; i < arr.length; i++) {

        let current = arr[i];
        let j = i - 1;

        while (j >= 0 && arr[j] > current) {

            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = current;
    }

    return arr;
}

console.log("Insertion Sort:");
console.log(insertionSort([5, 3, 8, 1, 2]));


// ========================================
// 3. MERGE SORT
// ========================================

/*
Merge Sort იყენებს Divide and Conquer პრინციპს.

Divide and Conquer ნიშნავს:
დავყოთ დიდი პრობლემა პატარა ნაწილებად
და შემდეგ გავაერთიანოთ შედეგები.

როგორ მუშაობს:
1. მასივს ვყოფთ ორ ნაწილად.
2. თითოეულ ნაწილს ისევ ვყოფთ.
3. ვაგრძელებთ მანამ, სანამ თითო ნაწილში
   ერთი ელემენტი არ დარჩება.
4. ნაწილებს ვაერთიანებთ დალაგებული სახით.

Time Complexity:
Best: O(n log n)
Average: O(n log n)
Worst: O(n log n)

Space Complexity: O(n)
*/

function mergeSort(arr) {

    // თუ მასივში ერთი ან ნულოვანი ელემენტია,
    // მასივი უკვე დალაგებულია.
    if (arr.length <= 1) {
        return arr;
    }

    // ვპოულობთ მასივის შუა ინდექსს.
    let middle = Math.floor(arr.length / 2);

    // მასივს ვყოფთ მარცხენა და მარჯვენა ნაწილებად.
    let left = mergeSort(arr.slice(0, middle));
    let right = mergeSort(arr.slice(middle));

    // ორივე ნაწილს ვაერთიანებთ დალაგებულად.
    return merge(left, right);
}

function merge(left, right) {

    let result = [];

    // ვადარებთ ორივე მასივის პირველ ელემენტებს.
    while (left.length > 0 && right.length > 0) {

        if (left[0] < right[0]) {
            result.push(left.shift());
        } else {
            result.push(right.shift());
        }
    }

    // ვამატებთ დარჩენილ ელემენტებს.
    return [...result, ...left, ...right];
}

console.log("Merge Sort:");
console.log(mergeSort([5, 3, 8, 1, 2]));


// ========================================
// 4. QUICK SORT
// ========================================

/*
Quick Sort ასევე იყენებს Divide and Conquer პრინციპს.

მისი მთავარი ელემენტია Pivot.

Pivot არის მასივიდან არჩეული ელემენტი,
რომლის მიხედვითაც ვყოფთ დანარჩენ ელემენტებს.

როგორ მუშაობს:
1. ვირჩევთ Pivot-ს.
2. Pivot-ზე პატარა რიცხვებს ვათავსებთ მარცხნივ.
3. Pivot-ზე დიდ რიცხვებს ვათავსებთ მარჯვნივ.
4. იგივე პროცესს ვიმეორებთ ორივე ნაწილზე.

Time Complexity:
Best: O(n log n)
Average: O(n log n)
Worst: O(n²)

Space Complexity:
Average: O(log n) — რეკურსიის სტეკი.
*/

function quickSort(arr) {

    // თუ მასივში მაქსიმუმ ერთი ელემენტია,
    // ის უკვე დალაგებულია.
    if (arr.length <= 1) {
        return arr;
    }

    // ბოლო ელემენტს ვირჩევთ Pivot-ად.
    let pivot = arr[arr.length - 1];

    let left = [];
    let right = [];

    // Pivot-ის გარდა ყველა ელემენტს ვამოწმებთ.
    for (let i = 0; i < arr.length - 1; i++) {

        if (arr[i] < pivot) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }

    // ვალაგებთ მარცხენა და მარჯვენა ნაწილებს
    // და ვაერთიანებთ Pivot-თან.
    return [
        ...quickSort(left),
        pivot,
        ...quickSort(right)
    ];
}

console.log("Quick Sort:");
console.log(quickSort([5, 3, 8, 1, 2]));


// ========================================
// 5. BIG O NOTATION
// ========================================

/*
Big O Notation გამოიყენება ალგორითმის
დროითი სირთულის შესაფასებლად.

O(1) — Constant Time
მუდმივი დრო. მონაცემების რაოდენობა
შესრულების დროს არ ცვლის.

O(n) — Linear Time
დრო იზრდება მონაცემების რაოდენობის შესაბამისად.

O(n log n) — Linearithmic Time
ეფექტურია დიდი რაოდენობის მონაცემებისთვის.

O(n²) — Quadratic Time
მონაცემების ზრდასთან ერთად შესრულების დრო
უფრო სწრაფად იზრდება.
*/


// ========================================
// 6. SORTING ALGORITHMS COMPARISON
// ========================================

/*
Algorithm       Best       Average      Worst

Selection Sort  O(n²)      O(n²)         O(n²)

Insertion Sort  O(n)       O(n²)         O(n²)

Merge Sort      O(n log n) O(n log n)    O(n log n)

Quick Sort      O(n log n) O(n log n)    O(n²)


მთავარი განსხვავებები:

Selection Sort:
ყოველ ეტაპზე ეძებს ყველაზე პატარა ელემენტს.

Insertion Sort:
ელემენტს ათავსებს უკვე დალაგებულ ნაწილში
სწორ პოზიციაზე.

Merge Sort:
მასივს ყოფს პატარა ნაწილებად და
შემდეგ აერთიანებს დალაგებულად.

Quick Sort:
იყენებს Pivot-ს და მისი დახმარებით
ანაწილებს ელემენტებს.
*/


// ========================================
// 7. ALL ALGORITHMS TEST
// ========================================

let numbers = [5, 3, 8, 1, 2];

console.log("Original Array:", numbers);

console.log("Selection:", selectionSort([...numbers]));

console.log("Insertion:", insertionSort([...numbers]));

console.log("Merge:", mergeSort([...numbers]));

console.log("Quick:", quickSort([...numbers]));

/*
ყველა ალგორითმის საბოლოო შედეგი:

[1, 2, 3, 5, 8]

დასკვნა:

ყველა ალგორითმის მიზანია მონაცემების დალაგება,
მაგრამ ისინი განსხვავებული მეთოდებით მუშაობენ.

დიდი მასივებისთვის Merge Sort და Quick Sort
ზოგადად უფრო ეფექტურია, ვიდრე Selection Sort
და Insertion Sort.
*/
