/*
 * CODEWARS - Mean Square Error
 *
 * Complete the function that
 *
 *   - accepts two integer arrays of equal length
 *   - compares the value each member in one array to the corresponding member
 *     in the other
 *   - squares the absolute value difference between those two values
 *   - and returns the average of those squared absolute value difference
 *     between each member pair.
 *
 * Examples
 *     [1, 2, 3], [4, 5, 6]              -->   9   because (9 + 9 + 9) / 3
 *     [10, 20, 10, 2], [10, 25, 5, -2]  -->  16.5 because (0 + 25 + 25 + 16) / 4
 *     [-1, 0], [0, -1]                  -->   1   because (1 + 1) / 2
 */

const solution = function(firstArray, secondArray) {
  let newArray = [];
  let value = 0;
  if (firstArray.length !== secondArray.length){
   return -1;
 }

  for(let i = 0; i < firstArray.length; i++){
    newArray[i] = Math.abs(firstArray[i] - secondArray[i]);
  }

  for(let i = 0; i < newArray.length; i++){
    value += newArray[i]**2;
  }

  return value / newArray.length;
}
/*
 * [Comentario de Claude]
 *  - Los dos bucles podrían ser uno: restar, elevar al cuadrado y acumular en la misma vuelta (sobraría newArray).
 *  - Math.abs es redundante: el cuadrado ya elimina el signo.
 *  - El if del -1 no lo pide el enunciado (garantiza longitudes iguales).
 *  - Primer intento: "lenght" mal escrito -> undefined -> el for no se ejecutaba.
 */
