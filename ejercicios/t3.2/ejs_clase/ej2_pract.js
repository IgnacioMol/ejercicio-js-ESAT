const tasks = [
  {task: 'Comprar pan', status: 'Completada'},
  {task: 'Llamar a Ruperta', status: 'Pendiente'},
  {task: 'Pasear al perro', status: 'Pendiente'}
];

console.log(tasks[0].task);
console.log(tasks[tasks.length-1].status);
tasks[1].status = 'Completada';
console.log(tasks[1].status);
tasks.push({task: 'Regar las plantas', status: 'pendiente'});
