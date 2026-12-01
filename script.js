const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

menuToggle.addEventListener("click", function() {
    nav.classList.toggle("active");

    const isOpen = nav.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Stäng menyn" : "Öppna menyn");
});


/* Stjärnbetyg för hotellrummen */

// Hämtar alla betygsgrupper
const ratings = document.querySelectorAll(".rating");

// Går igenom varje hotellrum
ratings.forEach(function(rating) {

    // Hämtar stjärnknapparna för det aktuella rummet
    const stars = rating.querySelectorAll("button");

    // Går igenom varje stjärna
    stars.forEach(function(star, index) {

        // När besökaren klickar på en stjärna
        star.addEventListener("click", function() {

            // Färgar alla stjärnor fram till det valda betyget
            stars.forEach(function(s, i) {
                if (i <= index) {
                    s.classList.add("selected");
                } else {
                    s.classList.remove("selected");
                }
            });

        });
    });
});