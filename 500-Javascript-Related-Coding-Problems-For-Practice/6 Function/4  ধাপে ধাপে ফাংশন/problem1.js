// 1. Array of numbers, calculate the cumulative sum and log each intermediate sum


function cumulative(array){
let sum=0;
for (const num of array) {
  sum=sum+num;
  
}
return sum;
}
console.log(cumulative([1,2,3,4,5,6,7,8]));






















// function cumulativeSum(numbers) {
//   let sum = 0;
//   for (const num of numbers) {
//     sum += num;
//     console.log("Intermediate Sum:", sum); // Log intermediate sums
//   }
//   return sum;
// }
// cumulativeSum([12, 45, 6, 8, 14]); // Testing the function

