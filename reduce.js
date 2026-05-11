// used to reduce to a single value

// used for sum avg count 

// processes elements one by one (accumulator)

// syntax

// array.reduce((accumulator, currentValue, index, array) => {
//   return updated accumulator;
// }, initialValue)

// example:


// const numbers = [1, 2, 3, 4, 5];
// const sum = numbers.reduce((accumulator, currentValue) => {
//   return accumulator + currentValue;
// }, 0);


// example sum of array

let numbers=[1,2,3,4]

let sum=numbers.reduce(function(total,num){
    return total+num;
},0);

console.log(sum);

// product of array

let numbers1=[2,3,4];

let product=numbers1.reduce(function(total,num){
    return total*num;
},1);

console.log(product);


// finding max value

let numbers2=[10,5,25,8];

let max=numbers2.reduce(function(a,b){
    return a>b? a:b;
});

console.log(max);

// counting occurences

let fruits=["apple","banana","apple","orange","banana"];

let count=fruits.reduce(function(acc,fruit){
    acc[fruit]=(acc[fruit]||0)+1;
    return acc;
},{});
console.log(count);