let num1;
let num2;
let operator;
let score=0;
let time=30;

function generateQuestion(){

num1=Math.floor(Math.random()*20)+1;
num2=Math.floor(Math.random()*20)+1;

let ops=["+","-","*"];
operator=ops[Math.floor(Math.random()*3)];

document.getElementById("question").innerHTML=
num1+" "+operator+" "+num2+" = ?";
}

function checkAnswer(){

let userAnswer=document.getElementById("answer").value;
let correct;

if(operator=="+") correct=num1+num2;
if(operator=="-") correct=num1-num2;
if(operator=="*") correct=num1*num2;

if(userAnswer==correct){

score++;
document.getElementById("result").innerHTML="✅ Correct";

}else{

document.getElementById("result").innerHTML="❌ Wrong";

}

document.getElementById("score").innerHTML=score;

document.getElementById("answer").value="";

generateQuestion();

}

function startTimer(){

let timer=setInterval(function(){

time--;

document.getElementById("time").innerHTML=time;

if(time==0){

clearInterval(timer);

document.getElementById("question").innerHTML="Game Over";

}

},1000);

}

generateQuestion();
startTimer();