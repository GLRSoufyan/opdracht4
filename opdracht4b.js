import { capitalize, countChars } from './Strings.js';

const myString = "hello world";
const capitalized = capitalize(myString);
const charCount = countChars(myString);

console.log('Hoofdletterversie van de string:', capitalized);
console.log('Aantal tekens in de string:', charCount);