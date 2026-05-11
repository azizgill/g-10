// // // function greet(name,callback){
// // //     console.log("Hello"+ name);
// // //     callback();
// // // }

// // // function sayBye(){
// // //     console.log("Goodbye!");

// // // }

// // // greet("Palak",sayBye);

// // function outer(){
// //     let count=0;

// //     function inner(){
// //         count++;
// //         console.log(count);
// //     }
// // return inner;
// // }
// // let counter=outer();
// // counter();//1
// // counter();//2
// // counter();//3

// function counter(){
//     let count=0;
//     return {
//         increment:function(){
//             count++;
//             console.log(count);
//         },
//         decrement:function(){
//             count--;
//             console.log(count);
        
//         } };
// }
// let c=counter();
// c.increment();
// c.increment();
// c.decrement();
// console.log(c.count);

// function greetFactory(greeting){
//     return function(name){
//         console.log(greeting+","+name);
//     };
// }
// let sayHello=greetFactory("Hello");
// let sayHi=greetFactory("Hi");
// sayHello("Angad");
// sayHi("Aryan");

// function createMultiplier(multiplier){
//     return function(number){
//         return number* multiplier;
//     };
// }
// let double = createMultiplier(2);
// let triple = createMultiplier(3);

// console.log(double(5));
// console.log(triple(5));

// let numbers=[1,2,3,4,5];

// let squares=numbers.map(num=>num*num);

// console.log(squares);


// let names=["aziz","gill","mehna"];

// let upperNames=names.map(name=>name.toUpperCase());

// console.log(upperNames);

// let numbers=[1,2,3,4,5,6];
// let evenNumbers=numbers.filter(num=>num%2==0);
// console.log(evenNumbers);

// let marks=[35,80,60,25,90];

// let passed=marks.filter(mark=>mark=>40);
// console.log(passed);


// let students=[
//     {name:"Mohak",makrs:85},
//     {name:"Chirag",makrs:35},
//     {name:"Kirti",makrs:75}
// ];

// let topstudents=students.filter(student=>student.makrs>70);

// console.log(topstudents); 



setTimeout(function(){console.log("hello after 3 seconds");},3000);

setTimeout(()=>{
    console.log("welcome abhey!");
},2000);