// NAVBAR TOGGLE
console.log("JS LOADED");
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
}


// FILTER PROJECTS
const buttons = document.querySelectorAll(".skills-tabs button");
const cards = document.querySelectorAll(".card");

// Default
filterProjects("playwright");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {

    const category = btn.dataset.category;

    // filter
    filterProjects(category);

    // active button
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

function filterProjects(category) {
  cards.forEach(card => {
    if (card.dataset.category === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
  // SAFE NAVBAR
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
}

// TAB SWITCHING (MAIN FEATURE)
console.log("JS LOADED");

window.showProjects = function(type, element) {

  document.querySelectorAll('.project-grid')
    .forEach(grid => grid.classList.remove('active'));

  document.querySelectorAll('.tab')
    .forEach(tab => tab.classList.remove('active'));

  document.getElementById(type).classList.add('active');

  element.classList.add('active');
};


}

/*  Email JS codes */
const form = document.getElementById("contact-form");

if (form && typeof emailjs !== "undefined") {

  (function () {
    emailjs.init("VLu4KoL5GX9-wmCYS");
  })();

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm(
      "service_jjzikc8",
      "template_e691k0v",
      this
    )
    .then(() => {
      alert("Thank you! Message sent successfully");

      form.reset(); 
    })
    .catch((error) => {
      console.error("FAILED...", error);
    });

  });
}

// =========================
// CUSTOM CURSOR (ADDed HERE)
// =========================
document.addEventListener("DOMContentLoaded", () => {

  const cursor = document.querySelector(".custom-cursor");

  if (cursor) {
    document.addEventListener("mousemove", (e) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
    });
  }

});
// =========================
// skill section 
// =========================
// SKILL ANIMATION ON LOAD
window.addEventListener("load", () => {
  document.querySelectorAll(".progress").forEach(bar => {
    const width = bar.style.width;
    bar.style.width = "0";

    setTimeout(() => {
      bar.style.width = width;
    }, 200);
  });
});

