/*
  1. Crea un array que contenga un listado de tareas. Las tareas tienen un texto y pueden estar completadas o pendientes. 
*/

const tareas = ['tarea1', 'tarea2', 'tarea3'];
const estado = ['pendientes', 'completadas'];

/*
  2. Crea un array que contenga un listado de vehículos. Usa al menos 5 propiedades en cada vehículo. 
*/

const vehicles = ['nissan', 'tesla', 'bmw', 'opel', 'kia'];

/*
  3. Imagina que estás en un supermercado haciendo la compra y tienes que comprar lo que está 
  en la variable shoppingList.

  Crea una función a la que le pases dos parámetros, el array de la compra, y el elemento que has comprado
  esa función debe buscar el elemento en el array y eliminarlo.

  Por ejemplo, si le paso un array ['pepino', 'tomate', 'sandía'] y el string 'tomate', debe devolver un array ['pepino', 'sandía']
*/
const shoppingList = [
  'x2 leche de coco',
  'pimiento rojo',
  'pimiento verde',
  'x6 garrafas de agua',
  'aguacates',
  'avena',
  'tomate frito',
  'pepino'
];

function deleteElement(cart, element){
    const indexOfElement = cart.indexOf(element);
    const cartWithoutElement = cart.toSpliced(indexOfElement, 1);
    return cartWithoutElement;
}

console.log(shoppingList);
console.log(deleteElement(shoppingList, 'avena'));

/**
 * 4. Repite el ejercicio anterior sin modificar el array que le pasas como parámetro a la función.
 * Si ya has hecho el ejercicio anterior sin modificar el array, hazlo modificándolo.
 */

function deleteElementModified(list, element){
    return list.splice(list.indexOf(element), 1);
}

console.log(shoppingList);
deleteElementModified(shoppingList, 'pepino');
console.log(shoppingList);