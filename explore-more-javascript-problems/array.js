const country = 'Bangladesh';
const age = 52;
const isIndependent = true;
const student = {id: 121, class: 11, name: 'Agun'};
// const friends = [13, 14, 11, 17, 21, 16, 15, 20];
function add(num1, num2){
    return num1 + num2;
}
console.log(typeof country);
console.log(typeof age);
console.log(typeof isIndependent);
console.log(typeof student);
// check array using Array.isArray
// console.log(Array.isArray(friends));
console.log(typeof add);

// ---------------------
// console.log(friends.includes(19));
// console.log(friends.includes(21));
// console.log(friends.includes(20));
// console.log(friends.includes(10));



// if(friends.indexOf(252) !== -1 ){

// }

let love=[1,2,3,4,5,6,7,20]
if(love.indexOf(200)!== -1){
    console.log(love);
    
}

let hello = [101, 253, 303];
if(hello.indexOf(252) !== -1){
   console.log("252 আছে বন্ধুর তালিকায়!");
}


// concat : 
// const newFriendsAge = [12, 13, 11, 13]
// const allFriends = newFriendsAge.concat(friends);
// console.log(allFriends)