const navBar = document.getElementById('navBar');
const showMenu = document.querySelector('.showMenu');
const hideMenu = document.querySelector('.hideMenu');

// Open menu
showMenu.addEventListener('click', () => {
    navBar.classList.add('open');
});

// Close menu
hideMenu.addEventListener('click', () => {
    navBar.classList.remove('open');
});

// Close when a link is clicked
document.querySelectorAll('#navBar ul a').forEach(link => {
    link.addEventListener('click', () => {
        navBar.classList.remove('open');
    });

});

// // Close when a link is clicked
// document.querySelectorAll('#navBar ul a').forEach(link => {
//     click.addEventListener('click', () => {
//         navBar.classList.remove('open');
//     });
// });

// FAQ FUNCTION
// FAQ 1 
const div = document.getElementById("q1");
const ans1 = document.getElementById("ans1");

function handleClick() {
    ans1.textContent = "ChargeX most commonly refers to electric vehicle (EV) charging initiatives, hardware, and software.";
    console.log("div clicked!");
}

div.addEventListener("click", handleClick);

// FAQ 2
const div2 = document.getElementById("q2");
const ans2 = document.getElementById("ans2");

function handleClick2() {
    ans2.textContent = "Delivery usually takes 2 - 5 working days depending on your location.";
    console.log("div2 clicked!");
}

div2.addEventListener("click", handleClick2);

// FAQ 3 
const div3 = document.getElementById("q3");
const ans3 = document.getElementById("ans3");

function handleClick3() {
    ans3.textContent = "Yes, you can buy through easyBuy and pay in installments.";
    console.log("div3 clicked!");
}

div3.addEventListener("click", handleClick3);


