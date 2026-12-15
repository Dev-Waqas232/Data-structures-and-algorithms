class Arr {
  private arr: number[];
  private length: number;
  private cap: number;

  constructor(array: Arr) {
    this.arr = [];
    this.length = 0;
    this.cap = array.cap;
  }

  public append(val: number) {
    if (this.length < this.cap) {
      this.addIntoArr(val);
      return;
    }

    this.cap *= 2;

    this.addIntoArr(val);
    return;
  }

  private addIntoArr(val: number) {
    this.arr.push(val);
    this.length += 1;
  }
}
