function getFullName(name, lastName){
    return `${name} ${lastName}`;
}

const greet = (name, language = `es`) => {
    switch(language){
        case `en`:
            return `Hello, ${name}`;

        case `fr`:
            return `Bonjour, ${name}`;

        default:
            return `Hola, ${name}`;
    }
};

console.log(getFullName(`Godofredo`, `Pérez`));
console.log(greet(`Godofredo`));
console.log(greet(`Rodofasio`, `en`));
console.log(greet(`Ruperto`, `fr`));
console.log(greet(`Gutufacio`, `de`));
console.log(greet(getFullName(`Godofredo`, `Pérez`), `en`));
