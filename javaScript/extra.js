
// 1. TABS FUNCTION 
// Features / Benefits / Pricing

const tabBtns = document.querySelectorAll(".tabBtn");
const featuresSection = document.getElementById("features");
const benefitSection = document.getElementById("benefit");
const pricingSection = document.getElementById("pricing");


// Hide Benefits and Pricing at start, show only Features
if (benefitSection) {
    benefitSection.style.display = "none";
}
if (pricingSection) {
    pricingSection.style.display = "none";
}


tabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-target");

        // Hide all first
        if (featuresSection) featuresSection.style.display = "none";
        if (benefitSection) benefitSection.style.display = "none";
        if (pricingSection) pricingSection.style.display = "none";
     

        // Show the one clicked
        if (target === "features" || target === "features") {
            featuresSection.style.display = "block";
        }

        if (target === "benefit") {
            benefitSection.style.display = "block";
        }

        if (target === "pricing") {
            pricingSection.style.display = "block";
        }
    

        // Make clicked button active
        tabBtns.forEach(function (b) {
            b.classList.remove("active");
        });
        btn.classList.add("active");
    });
});

//   2. LEARN MORE BUTTON  
// In About section

const learnMoreBtn = document.querySelector(".about button");
const aboutText = document.querySelector(".about p");

if (learnMoreBtn && aboutText) {
    learnMoreBtn.addEventListener("click", function () {
        aboutText.textContent = "ChargeX is a modern wireless charger. Just place your phone on it and it starts charging. No cables, no stress. It has fast charging, temperature control and a compact design you can carry anywhere.";
        learnMoreBtn.textContent = "Thanks for reading";
    });
}

            //  CHOOSE PLAN BUTTONS 
// When a plan is chosen, highlight it and go to Waitlist

const planBtns = document.querySelectorAll(".plans button");
const contactSection = document.getElementById("contact");

planBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        // Remove highlight from all plans
        const allPlans = document.querySelectorAll(".plans");
        allPlans.forEach(function (plan) {
            plan.style.border = "none";
        });

        // Highlight the plan that was clicked
        const thisPlan = btn.parentElement;
        thisPlan.style.border = "3px solid #facc15";
        thisPlan.style.borderRadius = "10px";

        btn.textContent = "Plan Selected ✓";

        // Scroll to Waitlist form
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: "smooth" });
        }
    });
});

//           5. WAITLIST FORM  
// Show success message instead of just reloading

const waitlistForm = document.querySelector("#contact form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");

if (waitlistForm) {
    waitlistForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();

        if (name === "" || email === "") {
            alert("Please enter your full name and email.");
            return;
        }

        if (!email.includes("@")) {
            alert("Please enter a valid email.");
            return;
        }

        // Create success message if it doesn't exist yet
        let successMsg = document.getElementById("waitlistMsg");
        if (!successMsg) {
            successMsg = document.createElement("p");
            successMsg.id = "waitlistMsg";
            successMsg.style.color = "green";
            successMsg.style.fontWeight = "bold";
            waitlistForm.appendChild(successMsg);
        }

        successMsg.textContent = "Thank you " + name + "! You have joined the ChargeX Waitlist.";
        waitlistForm.reset();
    });
}