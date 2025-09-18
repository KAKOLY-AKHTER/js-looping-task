

/*const colors = ['red', 'blue', 'green', 'yellow', 'orange'];
let rev=[];
for (const col of colors) {
//    console.log(col);
rev.unshift(col)

}
console.log(rev);

*/

/*
const numbers = [12, 98, 5, 41, 23, 78, 46];
let rev=[];
for (const num of numbers) {
    if(num%2===0){
       rev.push(num)
        
    }
  
}
  console.log(rev);*/

//   ### Task 5

// Copy the given array into another array so that changing the copy does not affect the original.Change the first element of the copied array to 99.


// Input: [1, 2, 3]

// Expected Output:

// Original: [1, 2, 3]
// Copy: [99, 2, 3]

/*
let input=[1,2,3];
let result=[...input];
result[0]=99;
console.log(result);

*/


// ### Task 6
// Given an array of student objects, print each student’s name and marks.

// ```
// [
//   { name: "John", marks: 85 },
//   { name: "Alice", marks: 90 }
// ]
// ```

// # Expected ooutput: 
// ```
// John scored 85
// Alice scored 90
// ```


/*
let array=[
   { name: "John", marks: 85 },
  { name: "Alice", marks: 90 }
];

console.log(array[0].name + " score " + array[0].marks);
console.log(array[1].name + " score " + array[1].marks);

*/










// ### Task 7
// Given a 2D array, update the value at second row first item to 99 and print the updated array.

// input: 
// ```
// [
//   [1, 2],
//   [3, 4],
//   [5, 6]
// ]
// ```

// Expected Array: 
// ```
// [
//   [1, 2],
//   [99, 4],
//   [5, 6]
// ]
// ```


/*
let num=  [
  [1, 2],
  [3, 4],
  [5, 6]
];


num[1][0] = 99;
console.log(num);
*/








// # Simple function Related Practice Tasks

// ### Task-1  
// Take four parameters. Multiply the four numbers and then return the result 

// ---

/*
function malti(a,b,c,d){

    return a*b*c*d
}
console.log(malti(2,2,2,2));


*/

// ### Task-2
// Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.

// ---

/*
function num(a){
    if(a%2===1){
        return a*2
    }
    else{
        return a/2;
    }


}
console.log(num(10));

*/
// ### Task-3
// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.

// ---

/*
function avg(str){
    const size = str.length;
    console.log(size);
sum=0;
for (const num of str) {
    sum=sum+num;
}
   let avg=sum/size; 
   return avg;

}
console.log(avg([1,2,3,4,5]));

*/


// ### Task-4  
// Write a function called count_zero() which will take a binary string (Binary string is a string which is consist of only 0 and 1) as parameter and count how many 0’s are there in that string.
// ---
function num(binary){
    // console.log(binary);

    let count = (-0);
    for (const bin of binary) {
        console.log(bin);

        if(bin===0){
            count++

        }
        return count;
    }


}
let string='010101';
num(string);


// ### Task-5 
// Write a function called odd_even() which takes an integer value and tells whether this value is even or odd. If even return `Even`. If odd return `Odd`
/*
function num(a){
    if(a%2===0){
        console.log('even');
    
    }

      else{
            console.log('odd');
            
        }

}
num(20);
*/