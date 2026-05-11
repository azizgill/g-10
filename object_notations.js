// basic usage

let student={name:"aziz",
    age:25
};

console.log(student["name"]);

// using variables

let key="age";

console.log(student[key]);// 25

// property with space

let person={"full name":"harjap singh gill"};

console.log(person["full name"]);

// adding / updating value

student["marks"]=90;// add

student["age"]=26;// update

// adding dynamic property

let student={};

let prop="age";

student[prop]=22;

console.log(student); //{age:22}

// using variables

let keyName="marks";

let student={
    name:"Aman",
    [keyName]:90 // dynamic property

};

console.log(student);

// {name:"Aman, marks:90"}

//
let students=[
    {name:"aziz gill", marks:60},
    {name:"Harjap gill",marks:80},
    {name:"milo",marks:90},
];

console.log(students[0].name);// access

students[1].marks=85; //update

students[2].grade="A"; // add

delete students[0].marks; // delete

console.log(students);