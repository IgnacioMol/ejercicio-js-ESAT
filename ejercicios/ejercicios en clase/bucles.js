// Ejemplo calcular el precio total de un carrito de la compra
const shoppingCart = [
  { name: 'Red wine', price: 20, quantity: 5 },
  { name: 'water', price: 1, quantity: 1 },
  { name: 'Pizza carbonara', price: 10, quantity: 250 },
];

/*let total = 0;
shoppingCart.forEach(function (cartItem, index) {
    total = total + cartItem.price;
});

console.log(total);*/


function tellMeThePrice(cartItemName){
    shoppingCart.forEach(function (cartItem, index){
        if (cartItem.name.toLocaleLowerCase() === cartItemName.toLocaleLowerCase()){
            console.log(`Precio del item ${cartItem.name} es ${cartItem.price}`);
        }
    });
}

//tellMeThePrice('Pizza Carbonara');

const completeShippingCart = [];
function includeSubTotalInEachItem(originalCart){
    originalCart.forEach(function (cartItem, index){
        const cartElement = { name: cartItem.name, 
                                price: cartItem.price, 
                                quantity: cartItem.quantity , 
                                totalPrice: cartItem.price * cartItem.quantity};
        completeShippingCart.push(cartElement);
    });
}

//includeSubTotalInEachItem(shoppingCart);

//console.log(completeShippingCart);


function getItemsPriceBelow10(originalCart) {
    const newCart = [];
    originalCart.forEach(function (cartItem){
        if (cartItem.price < 10) {
            newCart.push(cartItem);
        }
    });
    return newCart;
}

console.log(getItemsPriceBelow10(shoppingCart));