//তোর বাসায় 20টা বই আছে। তুই প্রতিদিন 2টা করে বই পড়ে শেষ করছিস। একটা while লুপ লিখে দেখ কত দিন লাগবে সব বই শেষ করতে।
let book=20;
let day=0;
while(book>0){
  book-=2;
  day++;
}
console.log(day);


















let books = 20;
let days = 0;

while (books > 0) {
  books -= 2;
  days++;
}

console.log("সব বই শেষ করতে সময় লাগবে:", days, "দিন");
