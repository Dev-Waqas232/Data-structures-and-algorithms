import { Arr } from ".";

const array = new Arr(8);

array.append(6);
array.append(9);
array.append(7);

array.remove(2);

console.log(array);
