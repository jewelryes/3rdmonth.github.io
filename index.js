alert("I know these past few days medyo mahirap");
alert("But I just want you to know that");
alert("You always have me kahit na ano man ang mangyari");
alert("Sana maging masaya ka ngayong araw");
alert("I love you so much bebiii!!!");

const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const num3 = document.getElementById("num3");
const num4 = document.getElementById("num4");
const num5 = document.getElementById("num5");
const num6 = document.getElementById("num6");
const num7 = document.getElementById("num7");
const num8 = document.getElementById("num8");
const num9 = document.getElementById("num9");
const num0 = document.getElementById("num0");
const loginSubmit = document.getElementById("loginSubmit");
const startLogin = document.getElementById("start-login");
const loginMain = document.getElementById("loginMain");
const myPass = "0126";
const myKeys = document.querySelectorAll('.button');
const myDisplay = document.getElementById("myDisplay");

myKeys.forEach(button => {
  button.addEventListener('click', () =>{
  myDisplay.value += button.value;
  });
});

loginSubmit.addEventListener('click', () =>{
  if(myDisplay.value == myPass){
    window.location.href="home.html";
  }
  else{
    alert("Uh oh, wrong password:(")
    myDisplay.value="";
  }
});

startLogin.addEventListener('click', () =>{
 loginMain.classList.add('visible');
 num1.textContent = "1";
 num2.textContent = "2";
 num3.textContent ="3";
 num4.textContent ="4";
 num5.textContent ="5"
 num6.textContent ="6";
 num7.textContent ="7";
 num8.textContent ="8";
 num9.textContent ="9";
 num0.textContent ="0";
 loginSubmit.textContent = "Submit";
});

