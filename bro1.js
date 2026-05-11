// const pi=3.14; //constant value cannot be changed 
// let radius=window.prompt("enter the radius: ");
// radius=Number(radius);
// let circumference = 2*pi*radius;
// console.log(circumference);


const pi=3.14;


document.getElementById("calculate").onclick= function(){let circumference;
let radius=document.getElementById("textbox").value;
radius=Number(radius);
circumference=2*pi*radius;
document.getElementById("circumference").textContent=circumference;}

