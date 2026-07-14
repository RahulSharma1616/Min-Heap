# Top 11 Algorithm Patterns in JavaScript with Jest Test Cases

This repository contains implementations of 11 patterns that triggers 11 algorithms and data structures in **JavaScript**, along with comprehensive **Jest** test cases.

## Project Structure

```text
.
├── src/        # Algorithm implementations
├── test/       # Jest test cases
└── README.md
```

## Getting Started

Install dependencies:

```bash
npm install
```

---

## 1. Next Greater Element in Array

**Source:** `./src/next-greater-element.js`

Find the **Next Greater Element (NGE)** for every element in an array using a **Monotonic Stack**.

### Complexity

- **Time Complexity:** `O(n)`
- **Space Complexity:** `O(n)`

### Test Cases

**File:** `./test/findNextLargestElement.test.js`

Run the test suite:

```bash
npm test -- .\test\findNextLargestElement.test.js
```

### Reference

https://www.geeksforgeeks.org/dsa/next-greater-element/

---

## 2. Heap Implementation in JavaScript

**Source:** `./src/heap.js`

A generic heap implementation that supports both **Min Heap** and **Max Heap** using a customizable comparator function.

### Comparator Functions

#### Min Heap

```js
(a, b) => a - b;
```

#### Max Heap

```js
(a, b) => b - a;
```

### Features

- Generic heap implementation
- Min Heap support
- Max Heap support
- Insert operation
- Remove operation
- Peek operation

### Applications

#### Kth Largest Element

Use a **Min Heap** of size `k`.

```text
Min Heap → Kth Largest Element
```

#### Kth Smallest Element

Use a **Max Heap** of size `k`.

```text
Max Heap → Kth Smallest Element
```

### Complexity

| Operation | Time Complexity |
| --------- | --------------- |
| Insert    | O(log n)        |
| Remove    | O(log n)        |
| Peek      | O(1)            |
| Heapify   | O(n)            |

---

## 3. Binary Search in JS

**Source** `./src/binarySearch.js`

Binary Search implement on arrays with already sorted elements in increasing order.

### Complexity

### Iterative approach

- **Time Complexity:** `O(log n)`
- **Space Complexity:** `O(1)`

### Test Cases

```bash
npm test -- .\test\binarySearch.test.js
```

### Reference

https://www.geeksforgeeks.org/dsa/binary-search/

---

## 4. Max Sum in Sub Array using Sliding Window

#### Source `./src/sliding-window.js`

Iterative approach to calculate sum in a sliding window of specified size.

### Complexity

- **Time Complexity:** `O(log n)`
- **Space Complexity:** `O(1)`

### Reference

https://www.geeksforgeeks.org/dsa/window-sliding-technique/

## Running All Tests

```bash
npm test
```

## Running a Specific Test File

```bash
npm test -- .\test\<test-file>.test.js
```

Example:

```bash
npm test -- .\test\findNextLargestElement.test.js
```
