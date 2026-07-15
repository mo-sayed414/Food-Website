// NAV MENU
const menuBtn = document.getElementById("menu_btn");
const navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });
}


// NAV SCROLL EFFECT
const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
    if (!nav) return;

    if (window.scrollY > 50) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }
});


// TESTIMONIALS SLIDER
const cards = document.querySelectorAll(".testimonial_card");
const dotsContainer = document.getElementById("dots");

let currentIndex = 0;
let interval; // 

if (cards.length > 0 && dotsContainer) {

    // create dots
    cards.forEach((_, idx) => {
        const dot = document.createElement("span");

        dot.addEventListener("click", () => {
            showSlide(idx);
            resetAutoSlide();
        });

        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll("#dots span");


    function showSlide(index) {

        cards.forEach(card => card.classList.remove("active"));
        dots.forEach(dot => dot.classList.remove("active"));

        cards[index].classList.add("active");
        dots[index].classList.add("active");

        currentIndex = index;
    }


    function autoSlide() {
        currentIndex = (currentIndex + 1) % cards.length;
        showSlide(currentIndex);
    }

    function resetAutoSlide() {
        clearInterval(interval);
        interval = setInterval(autoSlide, 5000);
    }

    // start
    showSlide(currentIndex);
    interval = setInterval(autoSlide, 5000);
}

console.log("JS is working ");