const textbox = document.getElementById("textbox");
const button=document.getElementById("button");
const result=document.getElementById("result");


button.onclick=function(){age=textbox.value;
                          age=Number(age);

                          if(age>=18){
                            result.textContent="you can vote"}
                            else{
                                result.textContent="you cannot vote"
                            }

}

