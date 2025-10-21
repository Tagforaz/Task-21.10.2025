//task1
function isPowerOfTwo(num) {
  if (num <= 0) return false; 
  while (num%2===0) 
  {
    num = num / 2; 
  }
  return num === 1; 
}
console.log(isPowerOfTwo(6));
console.log(isPowerOfTwo(8));
//task 1 alternativ
let num = 6;

if (num > 0) {
  while (num % 2 === 0) {
    num = num / 2; 
  }
  if (num === 1) {
    console.log("power of two");
  } else {
    console.log("not power of two");
  }
} else {
  console.log("not power of two");
}
//task2
function IsPrimeorComposite(num) {
    if(num<2) return false;
    if (num===2 || num===3) return false;
    if(num % 2===0 || num % 3===0) return true;
}
console.log(IsPrimeorComposite(3))
//task3
function countDigit(num) {
  if (num === 0) 
  {
    console.log(1);
    return;
  }
  let count = 0;
  while (num > 0)
  {
    num = (num - (num % 10)) / 10;
    count++;
  }
  console.log(count);
}
countDigit(334);
//task4
function sumDigit(num) {
  if (num < 10) return num;
  const end = num % 10;
  const last = (num - end) / 10;
  return end + sumDigit(last);
}
console.log(sumDigit(1230));