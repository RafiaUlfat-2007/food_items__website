AOS.init({
    duration: 800,
    once: true
});

// navsbr
const sections = document.querySelectorAll(".about, .menu, .reviews, .contact");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

//for scroll
window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });

    // back to top button
    if (scrollY > 500) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});
window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 80; // adjust for navbar height
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

//navbar
window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 80; 
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

//contact
const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault(); // prevent default form submit
    const name = form.querySelector("input[type=text]").value.trim();
    const email = form.querySelector("input[type=email]").value.trim();
    const message = form.querySelector("textarea").value.trim();
    
    if(name === "" || email === "" || message === "") {
        alert("Please fill out all fields!");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)){
        alert("Please enter a valid email address!");
        return;
    }

    alert("Message sent successfully! ✅");
    form.reset();
});

//back to top button 
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 500) { // if user scrolled down more than 500px
        backToTop.style.display = "block"; // show button
    } else {
        backToTop.style.display = "none"; // hide button
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: 'smooth' }); // scroll to top
});

//