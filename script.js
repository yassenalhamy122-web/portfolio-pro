// TYPING EFFECT

const text =
"Web Developer | Front-End Designer | UI Creator";

let i = 0;

// GET ELEMENT

const typing =
document.getElementById("typing-text");

// FUNCTION

function typeEffect() {

  if (typing && i < text.length) {

    typing.innerHTML += text.charAt(i);

    i++;

    setTimeout(typeEffect, 50);

  }

}

// START EFFECT

if (typing) {

  typing.innerHTML = "";

  typeEffect();

}

// NAVBAR EFFECT

window.addEventListener("scroll", function () {

  const header =
  document.querySelector("header");

  if (window.scrollY > 50) {

    header.style.background =
    "rgba(10,15,10,0.95)";

  }

  else {

    header.style.background =
    "rgba(18,25,18,0.8)";

  }

});