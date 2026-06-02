const form = document.getElementById("form");

const name = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){

  e.preventDefault();

  let isValid = true;

  // Name validation
  if(name.value.trim().length < 3){
    showError(name, "Name must be at least 3 characters");
    isValid = false;
  } else {
    showSuccess(name);
  }

  // Email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if(!email.value.match(emailPattern)){
    showError(email, "Enter a valid email");
    isValid = false;
  } else {
    showSuccess(email);
  }

  // Phone validation
  const phonePattern = /^[0-9]{10}$/;
  if(!phone.value.match(phonePattern)){
    showError(phone, "Phone must be 10 digits");
    isValid = false;
  } else {
    showSuccess(phone);
  }

  // Message validation
  if(message.value.trim() === ""){
    showError(message, "Message cannot be empty");
    isValid = false;
  } else {
    showSuccess(message);
  }

  if(isValid){
    alert("Form submitted successfully!");
    form.reset();
  }

});

function showError(input, message){
  const box = input.parentElement;
  const small = box.querySelector("small");

  small.innerText = message;
  small.style.visibility = "visible";
  input.style.border = "1px solid red";
}

function showSuccess(input){
  const box = input.parentElement;
  const small = box.querySelector("small");

  small.innerText = "";
  small.style.visibility = "hidden";
  input.style.border = "1px solid green";
}