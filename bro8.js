// while loops : repeat some condition while its true

let logged_in=false;
let username;
let password;

while(!logged_in){
    username=window.prompt("enter your username");
    password=window.prompt("enter your password");
    if(username==="username" && password==="password"){
        logged_in=true
        console.log("logged in!!!")
    }
    else{
        console.log("not logged in")
    }
}

// do while loop  loop runs atlleast once cosntion is checked afterwards

do{
    username=window.prompt("enter your username");
    password=window.prompt("enter your password");
    if(username==="username" && password==="password"){
        logged_in=true
        console.log("logged in!!!")
    }
    else{
        console.log("not logged in")
    }
}while(!logged_in)