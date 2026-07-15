
let heroTitle = document.getElementById("hero-title");

let orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(function (button) {
 button.addEventListener("click", function () {

    heroTitle.innerHTML = "Thank you for your order!!";
    heroTitle.style.color = "green";
    button.style.background = "green";
    button.innerHTML = "Order Placed";
    alert("Order placed");


    button.style.pointerEvents = "none";
    button.style.opacity = "0.6";
    button.style.cursor = "not-allowed";
  
   });

});


let heroOrder = document.querySelector(".quick-order");
heroOrder.classList.add("order");

let darkTheme = document.getElementById("theme-btn");
darkTheme.addEventListener("click", function(){
document.body.classList.toggle("dark-theme")
})




let searchBox = document.getElementById("search-food");
let cards = document.querySelectorAll(".card");

searchBox.addEventListener("input", function () {

    let searchText = searchBox.value.toLowerCase();

    cards.forEach(function (card) {

        
        let foodTitle = card.querySelector(".card-title").innerText.toLowerCase();

        if (foodTitle.includes(searchText)) {
            card.parentElement.style.display = "";
        } else {
            card.parentElement.style.display = "none";
        }

    });

});




let contactForm = document.getElementById("contact-form");

let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let subjectInput = document.getElementById("subject");
let messageInput = document.getElementById("message");

let nameError = document.getElementById("nameError");
let emailError = document.getElementById("emailError");
let subjectError = document.getElementById("subjectError");
let messageError = document.getElementById("messageError");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    nameError.innerText = "";
    emailError.innerText = "";
    subjectError.innerText = "";
    messageError.innerText = "";

    let userName = nameInput.value.trim();
    let userEmail = emailInput.value.trim();
    let userSubject = subjectInput.value.trim();
    let userMessage = messageInput.value.trim();

    let isValid = true;

    if (userName === "") {
        nameError.innerText = "Name is required.";
        isValid = false;
    } else if (userName.length < 3) {
        nameError.innerText = "Name must contain at least 3 characters.";
        isValid = false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (userEmail === "") {
        emailError.innerText = "Email is required.";
        isValid = false;
    } else if (!emailPattern.test(userEmail)) {
        emailError.innerText = "Enter a valid email address.";
        isValid = false;
    }

    if (userSubject === "") {
        subjectError.innerText = "Subject is required.";
        isValid = false;
    } else if (userSubject.length < 5) {
        subjectError.innerText = "Subject must contain at least 5 characters.";
        isValid = false;
    }

    if (userMessage === "") {
        messageError.innerText = "Message is required.";
        isValid = false;
    } else if (userMessage.length < 10) {
        messageError.innerText = "Message must contain at least 10 characters.";
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    emailjs.sendForm(
        "service_ol137zr",
        "template_0ikthyf",
        contactForm
    )
    .then(function () {
        alert("Message Sent Successfully!");
        contactForm.reset();
    })
    .catch(function (error) {
        alert("Failed to send message!");
        console.log(error);
    });

});