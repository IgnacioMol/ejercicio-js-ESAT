/*
  2. Crea un array que contenga un listado de 5 tareas. Las tareas tienen un texto y pueden estar completadas o pendientes. A continuación filtra el array para mostrar todas las 
  tareas que están completadas y luego todas las tareas que están pendientes. Usa .filter
*/

const tasks = [
  { task: 'Deberes Wakkos', state: 0 },
  { task: 'Deberes Josmi', state: 1 },
  { task: 'Deberes Diego', state: 0 }
];

const completed = tasks.filter(element => element.state === 1);
const notCompleted = tasks.filter(element => element.state === 0);

console.log(completed, notCompleted);