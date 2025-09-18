// Problem 7: যেকোনো দুই সংখ্যার যোগফল, বিয়োগফল, গুণফল, ভাগফল রিটার্ন করবে
// function calculateOperations(num1, num2) {
//   const sum = num1 + num2;
//   const difference = num1 - num2;
//   const product = num1 * num2;
//   const division = num1 / num2;
//   return { sum, difference, product, division };
// }
// console.log("Problem 7:", calculateOperations(10, 2));


function ami(num1,num2){
  const sum=num1+num2;
  const sum2=num1-num2;
  const sum3=num1*num2;
  const sum4=num1/num2;

return {sum,sum2,sum3,sum4}
}
console.log(ami(2,2));
