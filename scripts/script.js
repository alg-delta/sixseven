let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".dot");
let next = document.querySelector(".nextBtn");
let back = document.querySelector(".backBtn");
let number = 0;
let menus = document.querySelectorAll(".menu-btn");

sixseven();
function sixseven() {
  for (let slide of slides) {
    slide.style.display = "none";
  }
  for (let dot of dots) {
    dot.classList.remove("active");
  }
  slides[number].style.display = "flex";
  dots[number].classList.add("active");
}

next.addEventListener("click", function () {
  number = number + 1;
  if (number === 4) {
    number = 0;
  }
  sixseven();
});

back.addEventListener("click", function () {
  number = number - 1;
  if (number === -1) {
    number = 3;
  }
  sixseven();
});

for (let i = 0; i <= 7; i = i + 1) {
  dots[i].addEventListener("click", function () {
    number = i;
    sixseven();
    for (let menu of menus) {
      menu.classList.remove("sixseven");
    }
    menus[i].classList.add("sixseven");
  });
}
for (let i = 0; i <= 7; i = i + 1) {
  menus[i].addEventListener("click", function () {
    number = i;
    sixseven();
    for (let menu of menus) {
      menu.classList.remove("sixseven");
    }
    menus[i].classList.add("sixseven");
  });
}
