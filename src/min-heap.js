class MinHeap {
  constructor() {
    this.heap = [];
  }

  // get the min element without removing it - O(1)
  peek() {
    return this.heap.length === 0 ? null : this.heap[0];
  }

  // Insert a new value into the heap - O(log N)
  insert(value) {
    this.heap.push(value);
    this.#heapifyUp(this.heap.length - 1);
  }

  // extract and return the minimum element - O(log N)
  extractMin() {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop();

    const min = this.heap[0];
    this.heap[0] = this.heap.pop(); // move last element to root
    this.#heapifyDown(0);
    return min;
  }

  #heapifyUp(index) {
    let parentIndex = Math.floor((index - 1) / 2);

    // if element is smaller than its parent, swap and climb up
    if (index > 0 && this.heap[index] < this.heap[parentIndex]) {
      [this.heap[index], this.heap[parentIndex]] = [
        this.heap[parentIndex],
        this.heap[index],
      ];
      this.#heapifyUp(parentIndex);
    }
  }

  #heapifyDown(index) {
    let leftChild = 2 * index + 1;
    let rightChild = 2 * index + 2;
    let smallest = index;

    //check if left child is smaller than current
    if (
      leftChild < this.heap.length &&
      this.heap[leftChild] < this.heap[smallest]
    ) {
      smallest = leftChild;
    }

    // check if right child is smaller than the smallest so far
    if (
      rightChild < this.heap.length &&
      this.heap[rightChild] < this.heap[smallest]
    ) {
      smallest = rightChild;
    }

    if (smallest !== index) {
      [this.heap[index], this.heap[smallest]] = [
        this.heap[smallest],
        this.heap[index],
      ];
      this.#heapifyDown(smallest);
    }
  }

  printTree() {
    if (!this.heap.length) {
      console.log("(empty)");
      return;
    }

    const maxWidth = Math.max(...this.heap.map((v) => String(v).length));

    const height = Math.floor(Math.log2(this.heap.length));

    const rows = (height + 1) * 2 - 1;
    const cols = Math.pow(2, height + 1) * maxWidth;

    const grid = Array.from({ length: rows }, () => Array(cols).fill(" "));

    const place = (index, row, col, gap) => {
      if (index >= this.heap.length) return;

      const value = String(this.heap[index]);

      const start = col - Math.floor(value.length / 2);

      for (let i = 0; i < value.length; i++) {
        if (start + i >= 0 && start + i < cols) {
          grid[row][start + i] = value[i];
        }
      }

      const left = index * 2 + 1;
      const right = index * 2 + 2;

      if (row + 1 < rows) {
        if (left < this.heap.length) {
          grid[row + 1][col - gap / 2] = "/";
        }

        if (right < this.heap.length) {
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

const myHeap = new MinHeap();
myHeap.insert(2);
myHeap.insert(20);
myHeap.insert(10);
myHeap.insert(3);
myHeap.insert(30);
myHeap.insert(50);
myHeap.insert(90);
myHeap.insert(22);
myHeap.insert(12);
myHeap.insert(7);

myHeap.printTree();
myHeap.extractMin();
myHeap.printTree();
