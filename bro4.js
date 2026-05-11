// switch case statements // can be used in place of if else 

let testscore=78
let grade

switch(true){
    case testscore>=90:
    grade="a";
    break;

    case testscore==90:
    grade="f";
    break;

    case testscore<=90:
    grade="b";
    break;


}

console.log(`your grade is ${grade}`);

