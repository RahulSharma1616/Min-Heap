class Heap {
  constructor(compareFn) {
    this.data = [];
    // compareFn (a,b) < 0  means 'a' has higher priority than 'b'
    this.compareFn = compareFn;
  }

  size() {
    return this.data.length;
  }

  peek() {
    return this.data[0];
  }

  push(val) {
    this.data.push(val);
    this.heapifyUp(this.data.length - 1);
  }

  pop() {
    if (this.data.length === 0) return null;
    const top = this.data[0];
    const bottom = this.data.pop();

    if (this.size() > 0) {
      this.data[0] = bottom;
      this.heapifyDown(0);
    }

    return top;
  }

  heapifyUp(index) {
    while (index > 0) {
      const parentIndex = Math.floor(index - 1, 2);
      if (this.compareFn(this.data[index], this.data[parentIndex]) < 0) {
        this.swap(index, parentIndex);
        index = parentIndex;
      } else {
        break;
      }
    }
  }

  heapifyDown(index) {
    const length = this.data.length;
    while (true) {
      let targetIndex = index;
      const leftChild = 2 * index + 1;
      const rightChild = 2 * index + 2;

      if (
        leftChild < length &&
        this.compareFn(this.data[leftChild], this.data[targetIndex]) < 0
      ) {
        targetIndex = leftChild;
      }

      if (
        rightChild < length &&
        this.compareFn(this.data[rightChild], this.data[targetIndex]) < 0
      ) {
        targetIndex = rightChild;
      }

      if (targetIndex !== index) {
        this.swap(index, targetIndex);
        index = targetIndex;
      } else {
        break;
      }
    }
  }

  swap(i, j) {
    const temp = this.data[i];
    this.data[i] = this.data[j];
    this.data[j] = temp;
  }

  printTree() {
    if (!this.data.length) {
      console.log("(empty)");
      return;
    }

    const maxWidth = Math.max(...this.data.map((v) => String(v).length));

    const height = Math.floor(Math.log2(this.data.length));

    const rows = (height + 1) * 2 - 1;
    const cols = Math.pow(2, height + 1) * maxWidth;

    const grid = Array.from({ length: rows }, () => Array(cols).fill(" "));

    const place = (index, row, col, gap) => {
      if (index >= this.data.length) return;

      const value = String(this.data[index]);

      const start = col - Math.floor(value.length / 2);

      for (let i = 0; i < value.length; i++) {
        if (start + i >= 0 && start + i < cols) {
          grid[row][start + i] = value[i];
        }
      }

      const left = index * 2 + 1;
      const right = index * 2 + 2;

      if (row + 1 < rows) {
        if (left < this.data.length) {
          grid[row + 1][col - gap / 2] = "/";
        }

        if (right < this.data.length) {
          grid[row + 1][col + gap / 2] = "\\";
        }
      }

      place(left, row + 2, col - gap, Math.max(1, Math.floor(gap / 2)));

      place(right, row + 2, col + gap, Math.max(1, Math.floor(gap / 2)));
    };

    place(0, 0, Math.floor(cols / 2), Math.floor(cols / 4));

    console.log(grid.map((r) => r.join("").replace(/\s+$/, "")).join("\n"));
  }
}

/**
 * Finds the Kth Largest Element using a Min-Heap of size K
 */
function findKthLargest(nums, k) {
  // MIn-heap comparator : smaller numbers stay at the top (root);
  const minHeap = new Heap((a, b) => a - b);

  for (const num of nums) {
    minHeap.push(num);
    if (minHeap.size() > k) {
      minHeap.pop(); // Remove the smallest element
    }
  }
  return minHeap.peek(); // The root is the Kth largest element
}

/* Finds the Kth Smallest Element using a Max-Heap of size K*/
function findKthSmallest(nums, k) {
  // Max-heap comparator: largest numbers stay at the top (root)
  const maxHeap = new Heap((a, b) => b - a);

  for (const num of nums) {
    maxHeap.push(num);

    if (maxHeap.size() > k) {
      maxHeap.pop(); // Remove the largest element
    }
  }

  return maxHeap.peek(); // The root is the Kth smallest element
}

const nums = [12, 2, 5, 7, 8, 31, 15, 11, 6];
const myHeap = new Heap((a, b) => b - a); // max heap
for (const num of nums) {
  myHeap.push(num);
}
myHeap.printTree();
console.log(myHeap);

console.log("3rd Smallest: ", findKthSmallest(nums, 3));
console.log("4th Largest: ", findKthLargest(nums, 4));
