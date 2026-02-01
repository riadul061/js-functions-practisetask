function oddEvenOperation(num) {
    if (num % 2 !== 0) {
        return num * 2;
    } else {
        return num / 2;
    }
}
console.log(oddEvenOperation(5));
console.log(oddEvenOperation(8));