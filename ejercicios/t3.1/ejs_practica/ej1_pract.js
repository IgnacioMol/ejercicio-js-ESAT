/*
  1. Dado el siguiente carrito de la compra, calcular el precio total y mostrarlo por pantalla con console.log
*/
const shoppingCart = [
	{ product: 'Red wine', price: 20, quantity: 1},
  { product: 'water', price: 1, quantity: 2 },
  { product: 'Pizza carbonara', price: 10, quantity: 3 },
  { product: 'Tiramisú', price: 5.99, quantity: 2 }
];

console.log(shoppingCart[0].price);
const total = shoppingCart.reduce(
    (acumulator, currentElement) => acumulator + currentElement.price * currentElement.quantity,
    0
);

console.log(Math.trunc(total * 100) / 100);