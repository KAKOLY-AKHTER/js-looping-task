//ধর তুই একটা কেক বানালি যার 100টা টুকরা আছে। তুই প্রতিদিন 5টা টুকরা করে খাচ্ছিস। একটি while লুপ লিখে দেখ, কত দিন লাগবে পুরো কেক শেষ করতে।

let cake=100;
let day=0;
while(cake>0){
  cake-=5;
  day++;

}
console.log(day);

















let pieces = 100;
let days = 0;

while (pieces > 0) {
  pieces -= 5;
  days++;
}

console.log("কেক শেষ করতে সময় লাগবে:", days, "দিন");

