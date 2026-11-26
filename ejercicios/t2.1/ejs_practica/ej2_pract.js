function calculateTip(bill, percent = 10){
    return Math.round(bill * percent) / 100;
}

function splitBill(bill, people, percent = 10){
    const total = bill + calculateTip(bill, percent);

    return Math.round((total / people) * 100) / 100;
}

console.log(calculateTip(45));
console.log(calculateTip(45, 15));
console.log(splitBill(45, 3));
console.log(splitBill(100, 3, 20));
console.log(splitBill(50, 3));
