// let person={name:"Aziz", age:18, city:"Moga"};

// let {name,age}=person;

// console.log(name);  //alice

// console.log(age);

// // renaming variables

// let student={name:"Harjap",
//     marks:90
// };

// let {name:studentName, marks:score}=student;

// console.log(score);

// // default values

// let student1={name:"Guraziz",marks=88}=student;

// nested obj destructuirng

// const marks={
//     section1:{alpha: 15, beta:16},
//     section2:{alpha: -31, beta:19},

// };

// const {section1 :{alpha1: alpha1, beta: beta1}}= marks;

// console.log(alpha1, beta1); //15 16

// let student={name:"Adam",
//     address:{
//         city:"Delhi",
//         pincode:110001
//     }
// };

// let {address:{city, pincode}}= student;

// console.log(city);

// console.log(pincode);

// rest operator example

// let student2={
//     name1:"Harjap",
//     marks:90,
//     age:14
// };

// let {name1,...rest}=student2;

// console.log(name1);

// console.log(rest);

//JSIN,stringify()

// let obj={name:"aziz", age:19};

// let jsonString=JSON.stringify(obj);

// console.log(jsonString);

// JSON.parse()

let jsonData='{"name":"John","age":34}';

let obj=JSON.parse(jsonData);

console.log(obj.name);

console.log(obj.age);