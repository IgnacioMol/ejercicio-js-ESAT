let fruits = ['Manzana', 'Pera', 'Sandía', 'Kiwi'];

//1
console.log(fruits.length);
console.log(fruits);

//2
console.log(fruits[0]);
console.log(fruits);

//3
console.log(fruits[fruits.length-1]);
console.log(fruits);

//4
fruits[1] = 'Melon'
console.log(fruits);

//5
fruits.push('Plátano');
console.log(fruits);

//6
fruits.splice(0, 0, 'Fresa');
console.log(fruits);

//7
console.log(fruits.includes('Kiwi'));
console.log(fruits);

//8
console.log(fruits.indexOf('Sandía'));
console.log(fruits);

//9
fruits.splice(fruits.indexOf('Sandía'),1);
console.log(fruits);

//10
