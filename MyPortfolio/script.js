
const themeButton= document.getElementById("theme-toggle");
themeButton.addEventListener("click",function(){
    document.body.classList.toggle("light-mode");
});

const greetingButton=document.getElementById("greetingButton");
greetingButton.addEventListener("click",function(){
    document.getElementById("greetingMessage").textContent="Welcome to My Portfolio! Thanks for visiting.";
});

const messageBox=document.getElementById("message");
const charCount=document.getElementById("charCount");
messageBox.addEventListener("input",function(){
    charCount.textContent=messageBox.value.length+" Characters"
});

const colorButton=document.getElementById("colorButton");

colorButton.addEventListener("click",function(){
    document.body.classList.toggle("custom-background");
})