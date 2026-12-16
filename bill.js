// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText); // meore davaleba
const leftover = bill % friends;
// work out each share here

const gadasaxdeliMteli = (bill - leftover) / friends;
console.log(leftover, gadasaxdeliMteli); // mesame davaleba

console.log(friends % 2 === 0); // meotxe davaleba

console.log(wallet >= gadasaxdeliMteli + leftover && bill > 0); //meeqvse davaleba

console.log(Number("ten")); // achvenebs NaN_s
