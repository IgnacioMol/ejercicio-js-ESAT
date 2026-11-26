// Versión 1: función con nombre
function getReadingTime(text, wordsPerMinute = 200){
    const cleanText = text.trim();

    if (cleanText === ``){
        return `0 min de lectura`;
    }

    const words = cleanText.split(` `).length;

    return `${Math.ceil(words / wordsPerMinute)} min de lectura`;
}

// Versión 2: arrow function
const getReadingTimeArrow = (text, wordsPerMinute = 200) => {
    const cleanText = text.trim();

    if (cleanText === ``){
        return `0 min de lectura`;
    }

    const words = cleanText.split(` `).length;

    return `${Math.ceil(words / wordsPerMinute)} min de lectura`;
};

const longText = `palabra `.repeat(450).trim();

console.log(getReadingTime(`Hola Godofredo`));
console.log(getReadingTime(longText));
console.log(getReadingTime(longText, 100));
console.log(getReadingTime(``));
console.log(getReadingTime(`   `));

console.log(getReadingTimeArrow(`Hola Godofredo`));
console.log(getReadingTimeArrow(longText));
console.log(getReadingTimeArrow(longText, 100));
console.log(getReadingTimeArrow(``));
console.log(getReadingTimeArrow(`   `));
