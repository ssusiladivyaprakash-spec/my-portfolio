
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
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        formMessage.textContent = "Please enter valid details.";
        formMessage.style.color = "red";
        contactForm.reportValidity();
        return;
    }

    formMessage.textContent = "Your form is valid!";
    formMessage.style.color = "green";
    contactForm.reset();
    charCount.textContent = "0 Characters";
});