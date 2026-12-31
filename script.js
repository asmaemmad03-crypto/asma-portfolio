
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Asma's Portfolio!");

    const navigationLinks = document.querySelectorAll("nav a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            console.log("You clicked: " + link.textContent);

        });

    });

});
