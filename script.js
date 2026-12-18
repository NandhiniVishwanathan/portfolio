let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  menuIcon.classList.toggle("bx-x");   
  navbar.classList.toggle("active");  
};


    let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");


window.onscroll = () => {
    sections.forEach(section => {
        let top = window.scrollY;
        let offset = section.offsetHeight;
        let height = section.offsetTop - 150;
        let id = section.getAttribute("id");


        if(top >= height && top < height + offset) {
            navLinks.forEach(links => {
                links.classList.remove("active");
                document.querySelector("header nav a[href*=" + id + "]").classList.add("active");
            });
        };
    });



let header = document.querySelector("header");

header.classList.toggle("sticky", window.scrollY > 100);


};