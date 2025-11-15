// 1. Create an array of 10 random integers between 1 and 100
let randomNumbers = [];

for (let i = 0; i < 10; i++) {
    let num = Math.floor(Math.random() * 100) + 1; 
    randomNumbers.push(num);
}

console.log("Random numbers:", randomNumbers);


// 2. Create three functions max1(), max2(), max3()

// max1(): Use a loop (for or while)
function max1(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// max2(): Use forEach()
function max2(arr) {
    let max = arr[0];
    arr.forEach(value => {
        if (value > max) {
            max = value;
        }
    });
    return max;
}

// max3(): Use reduce()
function max3(arr) {
    return arr.reduce((acc, value) => {
        return value > acc ? value : acc;
    });
}


// 3. Test the three functions
console.log("max1:", max1(randomNumbers));
console.log("max2:", max2(randomNumbers));
console.log("max3:", max3(randomNumbers));
