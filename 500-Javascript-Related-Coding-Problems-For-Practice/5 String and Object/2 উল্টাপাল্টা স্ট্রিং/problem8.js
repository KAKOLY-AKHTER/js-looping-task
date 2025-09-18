//তোর কাছে একটা স্ট্রিং এর লিস্ট আছে, "moon", "stars", "sun". প্রতিটি শব্দ উল্টে দেখ কি হয়। এজন্য একটা লুপের মাধ্যমে চেষ্টা কর।

let arryyy=["moon", "stars", "sun"];
let revvvvv=[];

for (const word of arryyy) {

  let rev=''
  for (const letter of word) {
    rev=letter+rev;
    
  }
  
  revvvvv.push(rev);
}
console.log(revvvvv);










/*

let arrrr=["moon", "stars", "sun"];

let revv=[];
for (const word of arrrr) {
  

  let revLet=''
  for (const letter of word) {
    revLet=letter+revLet;
    
  }

  revv.push(revLet)
  
}
console.log(revv);


















/*

const lists=[ "moon", "stars", "sun"];
let reverselist=[]

for (const list of lists) {

  let reverseLetter='';
  for (const letter of list) {
    reverseLetter=letter+reverseLetter;
  }

reverselist.push(reverseLetter)

  
}
console.log(reverselist);
*/
/*

let words=["moon", "stars", "sun"];

let wordsArray=[];
for (const word of words) {

let reserve='';
  for (const letter of word) {
    reserve=letter+reserve;
    
  }
wordsArray.push(reserve)
}

console.log(wordsArray);

*/






















// const words = ["moon", "stars", "sun"];
// const reversedWords = [];
// for (const word of words) {
//   let reversedWord = "";
//   for (const letter of word) {
//     reversedWord = letter + reversedWord;
//   }
//   reversedWords.push(reversedWord);
// }
// console.log("Problem 8:", reversedWords); // Output: ["noom", "srats", "nus"]
