class Arr {
  private arr: number[];
  private length: number;
  private cap: number;

  constructor(array: Arr) {
    this.arr = [];
    this.length = 0;
    this.cap = array.cap;
  }
}
