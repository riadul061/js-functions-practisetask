function count_zero(binaryString) {
    let count = 0;

    for (let ch of binaryString) {
        if (ch === '0') {
            count++;
        }
    }

    return count;
}

console.log(count_zero("101001010")); // 4