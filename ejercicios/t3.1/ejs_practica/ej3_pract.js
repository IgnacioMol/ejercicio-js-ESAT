/*
 3. Dado el listado de frutas que ponemos a continuación, recórrelo y crea otro array de igual longitud donde en cada elemento, 
 aparezca el nombre de la fruta y si crece o no en un árbol.
   - Las que crecen en los árboles son las manzanas, las peras, las granadas y los plátanos.
*/

const frutas = ['manzana', 'pera', 'uva', 'granada', 'platano', 'melón', 'sandía'];
const arbolFrutal = ['manzana','pera','granada','platano'];

frutas.forEach(fruit => {
    if (arbolFrutal.includes(fruit)){
        console.log(`${fruit} crece en un árbol`);
    } else {
        console.log(`${fruit} NO crece en un árbol`);
    }
});
