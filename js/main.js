
// TOGGLE THEME SCRIPT 1
/*
const toggleButton = document.getElementById('theme-toggle');
function themeToggler (){
    document.body.classList.toggle('dark-mode');
}
toggleButton.addEventListener("click", themeToggler);
*/



// TOGGLE THEME SCRIPT 2
const checkbox = document.getElementById("theme-toggle-checkbox");
checkbox.addEventListener("change", ()=> {
    document.body.classList.toggle("dark-mode")
})


// SMOOTH SCROLL NAVIGATION
document.querySelectorAll('nav a').forEach (anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault(); // This prevents the default instant jump scroll
        const targetSection = document.querySelector(this.getAttribute('href'));
        targetSection.scrollIntoView({behavior: 'smooth'});
    });
});





// NUMBER COUNTER JS

document.addEventListener("DOMContentLoaded", function () {
    const counters = document.querySelectorAll(".counter");
    let started = false;

    function startCounting() {
        if (!started) {
            counters.forEach(counter => {
                counter.innerText = "0";
                let target = +counter.getAttribute("data-target");
                let increment = target / 20;
                
                function updateCounter() {
                    let current = +counter.innerText;
                    if (current < target) {
                        counter.innerText = Math.ceil(current + increment);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target;
                    }
                }
                updateCounter();
            });
            started = true;
        }
    }

    function checkScroll() {
        const section = document.getElementById("stats");
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < window.innerHeight - 100) {
            startCounting();
            window.removeEventListener("scroll", checkScroll);
        }
    }

    window.addEventListener("scroll", checkScroll);
});


// Typing effect
document.addEventListener("DOMContentLoaded", function () {
    const text = "Praveen M"; // Text to be typed
    const speed = 100; // Typing speed (ms per letter)
    let index = 0;
    const typedTextElement = document.getElementById("typed-text");

    function typeEffect() {
        if (index < text.length) {
            typedTextElement.textContent += text.charAt(index); // Use textContent instead of innerHTML
            index++;
            setTimeout(typeEffect, speed);
        }
    }

    setTimeout(typeEffect, 800); // Start typing effect after page loads
});

// CONTACT FORM VALIDATION

document.getElementById("contact-form").addEventListener("submit", function(event){
    event.preventDefault();

    let isValid = true;

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();

    // Name Validation
    if (name === ""){
        document.getElementById("name-error").textContent="Name is required.";
        isValid = false;
    } else {
        document.getElementById("name-error").textContent="";
    }

    // Email Validation
    let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(email)){
        document.getElementById("email-error").textContent="Enter Valid Email Address";
        isValid = false;
    } else {
        document.getElementById("email-error").textContent="";
    }

    // If all fields valid, Submit form
    if (isValid){
        document.getElementById("success-message").style.display="block";
        document.getElementById("contact-form").reset();
    }
});

// Footer Credential Icon Tooltips

document.addEventListener('DOMContentLoaded', () => {
  const blrIcon = document.getElementById('blr-icon'); // or use querySelector('.blr-icon') if you prefer
  const cityToolTip = document.getElementById('city-tool-tip');

  if (!blrIcon || !cityToolTip) {
    console.warn('Tooltip elements missing:', blrIcon, cityToolTip);
    return;
  }

  function showToolTip () {
    cityToolTip.style.display = "inline"
  }

  function hideToolTip () {
    cityToolTip.style.display = "none"
  }

  let showTimer = null;
  let hideTimer = null;

  blrIcon.addEventListener("mouseenter", ()=>{
    clearInterval(hideTimer)
    showTimer = setTimeout(showToolTip, 200)
  })

  blrIcon.addEventListener("mouseleave", ()=>{
    clearInterval(showTimer)
    hideTimer = setTimeout(hideToolTip, 1000)
  })

});