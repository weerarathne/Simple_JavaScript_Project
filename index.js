const myText = document.getElementById("myText");
const mySubmit = document.getElementById("mySubmit");
const resultElement = document.getElementById("resultElement");
let age = 0;

mySubmit.onclick = function(){

    age = myText.value;
    age = Number(age);

    if (age >= 100){
    //console.log("You are old enough to enter this site");
    resultElement.textContent= `You are old enough to enter this site`;

    } else if(age == 0){
    //console.log("You can't enter. you were just born.");
    resultElement.textContent= `You can't enter. you were just born. Enter your Age`;

    }else if(age >=18){
    //console.log("You are old enough to enter this site");
      resultElement.textContent= `You are old enough to enter this site`;

    } else if(age < 0){
    //console.log("your age can't be below 0");
     resultElement.textContent= `your age can't be below 0`;

    }else{
    //console.log("you must be 18+ to enter this site");
    resultElement.textContent= `you must be 18+ to enter this site`;
    }
    
}