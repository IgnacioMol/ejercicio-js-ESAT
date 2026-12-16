const cart = [
  { name: "Funda de móvil", price: 12.5, quantity: 1, isPrime: true },
  { name: "Cargador USB-C", price: 9.75, quantity: 2, isPrime: true },
  {
    name: "Taza con tu meme favorito",
    price: 8.25,
    quantity: 1,
    isPrime: false,
  },
];
const smallCart = [
  { name: "Pilas AAA", price: 4.5, quantity: 2, isPrime: true },
  { name: "Pegatinas de gatos", price: 3.25, quantity: 1, isPrime: false },
];
const primeCart = [
  { name: "Auriculares", price: 19.75, quantity: 1, isPrime: true },
];


//1
function getCartTotal(cart) {
    let totalPrice = 0;
    cart.forEach(function (item) {
        totalPrice += item.price * item.quantity;
    });

    return totalPrice;
}
console.log(getCartTotal(cart));
console.log(getCartTotal(smallCart));
console.log(getCartTotal(primeCart));

//2
function countUnits(cart) {
    let totalUnits = 0;
    cart.forEach(function (item) {
        totalUnits += item.quantity;
    });
    return totalUnits;
}
console.log(countUnits(cart));
console.log(countUnits(smallCart));
console.log(countUnits(primeCart));

//3
function hasFreeShipping(cart) {
    let freeShipping = false;
    cart.forEach(function (item) {
        if(item.isPrime === true || getCartTotal(cart) >= 35){
            freeShipping = true;
        } else if (!item.isPrime) {
            freeShipping = false;
        }
    });
    return freeShipping;
}
console.log(hasFreeShipping(cart));
console.log(hasFreeShipping(smallCart));
console.log(hasFreeShipping(primeCart));

//4
function getCartSummary(cart) {
    return 'Subtotal (' + countUnits(cart) + ' productos): ' + getCartTotal(cart) + '€';
}
console.log(getCartSummary(cart));
console.log(getCartSummary(smallCart));
console.log(getCartSummary(primeCart));
