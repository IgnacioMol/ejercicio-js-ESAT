
const order = {
  id: 'A-1023',
  customer: { name: 'Gutufacio', address: 'Calle Falsa 123' },
  items: ['Pizza barbacoa', 'Refresco'],
  status: 'Preparando',
  total: 18.5,
}

/*
1 Muestra el nombre del cliente, el número de productos y el segundo producto.
2 Cambia el estado a 'Enviado'.
3 Añade la propiedad deliveryMinutes con valor 30.
4 Añade 'Helado' a los productos y suma 3,5 € al total.
5 Muestra el objeto final.
*/

console.log(`EJECICIO 1 || Nombre: ${order.customer.name}, nº productos: ${order.items.length}, segundo producto: ${order.items[1]}`);

order.status = 'Enviado';
console.log(`EJECICIO 2 || ${order.status}`);

const newOrder = { ...order, deliveryMinutes: 30}

newOrder.items.push('Helado');
newOrder.total += 3.5;
console.log(`EJECICIO 4 || ${newOrder.items}, ${newOrder.total}`);

console.log(newOrder);