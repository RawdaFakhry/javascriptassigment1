let btn= document.getElementById("toggleTheme");
if (localStorage.getItem("theme")=="dark"){
document.body.classList.add("dark-mode");
}
btn.addEventListener("click", function(){
document.body.classList.toggle("dark-mode");
if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
} else {
    localStorage.setItem("theme", "light");
  }
});

let section = document.getElementById("mySection");

if(localStorage.getItem("sectionColor")){
  section.style.backgroundColor = localStorage.getItem("sectionColor");
}

function changeColor(color){
  section.style.backgroundColor = color;
  localStorage.setItem("sectionColor", color)};


  let hamburger = document.getElementById("hamburger");
let navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", function(){
  navLinks.classList.toggle("active");
});
