// array lenght 

// let arr=[10,20,30];

// console.log(arr.length());

// to string

// let arr=[1,2,3]

// console.log(arr.toString())

// at()

// let arr=[10,20,30];

// console.log(arr.at(1));

// join()

// let arr=["A","B","C"];

// console.log(arr.join("-"));

// pop()

// let arr=[1,2,3];

// arr.pop();

// console.log(arr);

// push()

// let arr=[1,2];

// arr.push(3);

// console.log(arr);

// shift()

// let arr=[1,2,3];

// arr.shift();

// console.log(arr);

// unshift()  adds 1, more elements to beginning of array and returns the new length

// let arr=[2,3];

// arr.unshift(1);

// console.log(arr);

// Arry .isArray()

//  let arr1=[1,2]

//  console.log(Array.isArray(arr1))

 // delete

//  let arr=[1,2,3];

//  delete arr[1];

//  console.log(arr);

// concat()

// let a =[1,2];
// let b =[3,4];

// console.log(a.concat(b));

//copyWithin() syntax=array.copyWithin(target,start,end)

// let arr=[1,2,3,4];

// arr.copyWithin(0,2);

// console.log(arr);

// flat() 




// toSpliced()

// let arr =[1,2,3];

// let newArr=arr.toSpliced(1,1);

// console.log(newArr);

// indexOf()

// let arr=[10,20,30,20];

// console.log(arr.indexOf(20));

// lastIndexof()

// console.log(arr.lastIndexOf(20));
// includes()

// console.log(arr.includes(20));

//findLast()

// let arr1=[10,25,30];

// let result=arr.findLast(x=>x>20);

// console.log(result);

// findLastIndex()

// let arr2=[10,25,30];

// let result1=arr.findLastIndex(x=>x>20);

// console.log(result);

//sort()

// let array=["aziz","singh","gill","moga"];
// array.sort();

// console.log(array);

// reverse()

// array.reverse()

// console.log(array)

// sorting objects

// sort by name

// let students=[{name:"aziz gill", marks:90},
//     {name:"harjap gill",marks:99},
//     {name:"milo",marks:100},
// ];

// students.sort((a,b)=>a.name.localeCompare(b.name));

// console.log(students)

/// by marks sort

// students.sort((a,b)=>a.marks-b.marks);  


// math.min()

// console.log(Math.min(10,5,20));

// let arr=[10,5,20];

// console.log(Math.min(...arr));

// Math.max()

// console.log(Math.max(10,5,20));

// let arr1=[10,5,20];

// console.log(Math.max(...arr));

// home made Min()

function myMin(arr)
{
    let min=arr[0];

    for(let i=1;i<arr.length;i++){
        if(arr[i]<min){
            min=arr[i];
        }
    }
    return min;
}

console.log(myMin([10,5,20]));

// flatMap() - map + flatten in one step

// Example 1: Simple flatMap
let arr = [1, 2, 3];
let result = arr.flatMap(x => [x, x * 2]);
console.log(result); // [1, 2, 2, 4, 3, 6]


/// keys()

let arr2=["A","B","C"];

for (let key of arr2.keys()){

console.log(key);
}

// entries()

let array=["A","B"];

for(let [i,val] of array.entries()){
    console.log(i,val);
}

// with()

let arra=[1,2,3];

let newArr=arra.with(1,99)
    console.log(newArr);

    //Array.from()

    let string="ABC";

    let arr3=Array.from(str);

    console.log(arr3);

// reduceRight()

let arr4=["A","B","C"];
 
