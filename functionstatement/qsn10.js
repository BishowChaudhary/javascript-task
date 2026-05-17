function sumOdd() {
    let sum = 0;

    for(let i = 1; i <= 50; i += 2) {
        sum += i;
    }

    return sum;
}

console.log(sumOdd());