// Problem 1: Check if a string has an even or odd number of characters

/*
function isEvenLength(str) {
  // If the length of the string is divisible by 2, it's even
  return str.length % 2 === 0 ? "Even" : "Odd";
}
console.log(isEvenLength("JavaScript")); // Output: Odd

*/
function evenVSodd(string){

const result= string.length%2===0?"even":"odd";
return result;

}
console.log(evenVSodd('kakoly'));


function addOreven(str){
  return str.length%2===0?"even":"odd";
}
console.log(addOreven('kakkakaakakkaka'));
