export class Arr {
  private arr: number[];
  private length: number;
  private cap: number;

  constructor(cap: number) {
    this.arr = [];
    this.length = 0;
    this.cap = cap;
  }

  public append(val: number) {
    if (this.length < this.cap) {
      this.arr.push(val);
      this.length += 1;
      return;
    }

    this.cap *= 2;

    let newArr = new Array<number>(this.cap);

    for (let idx = 0; idx < this.length; idx++) {
      newArr[idx] = this.arr[idx];
    }

    this.arr = newArr;
    this.arr[this.length] = val;
    this.length += 1;

    return;
  }

  public get(idx: number) {
    if (this.length <= idx || idx < 0) {
      this.throwError(`Index ${idx} is out of bound`);
      return;
    }

    return this.arr[idx];
  }

  public set(val: number, idx: number) {
    if (this.length <= idx || idx < 0) {
      this.throwError(`Index ${idx} is out of bound`);
      return;
    }

    this.arr[idx] = val;
    return;
  }

  public remove(idx: number) {
    if (this.length <= idx || idx < 0) {
      this.throwError(`Index ${idx} is out of bound`);
      return;
    }

    for (let index = idx; index < this.length - 1; index++) {
      this.arr[index] = this.arr[index + 1];
    }

    this.length -= 1;
    return;
  }

  private throwError(msg: string) {
    throw new Error(msg);
  }
}
