myText = document.getElementById("introduce");
mySubmit = document.getElementById("my-Submit");
myImage = document.getElementById("image1");
myMesIntro = document.getElementById("introMessage");
clickMe = document.getElementById("clickMe");
positiveCheck = document.getElementById("positiveCheck");
negativeCheck = document.getElementById("negativeCheck");
submitFeel = document.getElementById("submitFeel");
feelingsSubmit = document.getElementById("feelingsSubmit");

feelingsSubmit.onclick = function(){
  if(positiveCheck.checked){
    submitFeel.textContent = "Yayyy!!! My Mami is Happyy!!";  
  }
  else if (negativeCheck.checked) {
    submitFeel.textContent = "Ahay, why are u sad man mami?.. You can read the message below";
  }
  else{
    submitFeel.textContent = "Please check one box mami";
  }
}
myImage.onclick = function swapPic(){
  if(myImage.src.match("blushy1.png")){
    myImage.src = "blushy2.png";
    myText.textContent = "Yay, I'm happy na! ";
    myMesIntro.textContent = "I have message din pala mami...";
    clickMe.textContent = "Click me ><"
  }
  else{
    myImage.src = "blushy1.png";
    myText.textContent = "Look, I'm sad. Can you make me happy?";
  }
}

mySubmit.onclick = function (){
  myText.textContent = "Look, I'm sad. Can you make me happy?";
}