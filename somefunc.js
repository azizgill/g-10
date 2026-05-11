// if any numbers is greater tHan 20

let numbers=[10,15,25,5];

let result=numbers.some(function(num){
    return num>20;
});
console.log(result);

// if any student failed

let marks=[55,60,35,70];

let hasFailed=marks.some(function(mark){
    return mark<40;
});

console.log(hasFailed);

// when no element matches

let numbers1=[10,20,30];
    