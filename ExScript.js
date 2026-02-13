
//Exercise 1

function leap_year() {
    const para=document.getElementById("leap");
    let input=prompt();
    if (input % 4 ==0) {
        para.innerHTML ="(" +input+")" +" is a Leap year!";
    }else{
        para.innerHTML ="(" +input+")" +" is NOT Leap Year!";
    }
}


//Exercise 2

function color() {
    let mycolor = ["Red", "Green", "White", "Black"];
    let result = "";
    let pool=document.getElementById("col")

    for (let i = 0; i < mycolor.length; i++) {
        if (i != mycolor.length-1){
            result += mycolor[i] + ", ";
        }else{
            result += mycolor[i];
        }

    }
    pool.innerHTML=result;
}
color();


//Exercise 3

    
function current_time(){
    const current=new Date();
    let time=document.getElementById("now");

    let hour=current.getHours();
    let minute=current.getMinutes();
    let second=current.getSeconds();

    hour=hour.toString().padStart(2, '0');
    minute=minute.toString().padStart(2, '0');
    second=second.toString().padStart(2, '0');

    time.innerHTML=  hour +':' + minute + ':' + second;
}

current_time();
setInterval(current_time, 1000);


function Greeting(){
    let time=new Date();
    let hour=time.getHours();
    let message="";
    let greeting=document.getElementById("greet");

 if (hour >=0 && hour <=12 ){
    message= "Good Morning!";
 }else if(hour > 12 && hour < 18 ){
    message= "Good Afternoon!";
 }else {
    message= "Good Evening!";
 }
 greeting.innerHTML=message;
}

//Exercise 4
function encrypt() {
  let text = document.getElementById("text").value;
  let shift = parseInt(document.getElementById("shift").value);

  let result = text.split("").map(function(char) {

    let code = char.charCodeAt(0);

    if (code >= 65 && code <= 90) {
      return String.fromCharCode(((code - 65 + shift + 26) % 26) + 65);
    }

    if (code >= 97 && code <= 122) {
      return String.fromCharCode(((code - 97 + shift + 26) % 26) + 97);
    }

    return char;

  }).join("");

  document.getElementById("result").textContent = result;
}

function decrypt() {
  let shift = parseInt(document.getElementById("shift").value);
  document.getElementById("shift").value = -shift;
  encrypt();
  document.getElementById("shift").value = shift;
}
