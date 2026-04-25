const imgOpen = document.getElementById("imgOpen");
const imgContainer = document.getElementById("imgContainer");
const containerNum1 = document.getElementById("container1");
const containerNum2 = document.getElementById("container2");
const containerNum3 = document.getElementById("container3");
const containerNum4 = document.getElementById("container4");
const containerNum5 = document.getElementById("container5");
const containerNum6 = document.getElementById("container6");
const containerNum12 = document.getElementById("container");
const myContainers = document.getElementsByClassName("containers")
const contentDetails = document.getElementById("contentDetails");
const myAudio = document.getElementById("myAudio");
const myBlushy = document.getElementById("myBlushy");

imgOpen.addEventListener('click', () =>{
  imgOpen.textContent = "Every pic may hidden message><";
  if(imgContainer.style.opacity="0"){
    imgContainer.style.opacity="1";
    myAudio.play();
  }
  else{
    imgContainer.style.opacity="0";
  }
});

myBlushy.addEventListener('click', () =>{
  window.location.href="blushy.html";
});
