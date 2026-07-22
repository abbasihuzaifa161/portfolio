// ===============================
// Fade In Animation
// ===============================

const revealElements = document.querySelectorAll(
".hero, .about, .skills, .projects, .experience, .contact, .skill-card, .project-card, .timeline-item"
);

function revealOnScroll(){

    revealElements.forEach(element=>{

        const windowHeight = window.innerHeight;

        const elementTop = element.getBoundingClientRect().top;

        const revealPoint = 120;

        if(elementTop < windowHeight - revealPoint){

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(element=>{

    element.style.opacity = "0";
    element.style.transform = "translateY(60px)";
    element.style.transition = "all .8s ease";

});

window.addEventListener("scroll",revealOnScroll);

window.addEventListener("load",revealOnScroll);


// ===============================
// Floating Hero Image
// ===============================

const heroImage = document.querySelector(".hero-image");

if(heroImage){

setInterval(()=>{

heroImage.animate([

{
transform:"translateY(0px)"
},

{
transform:"translateY(-12px)"
},

{
transform:"translateY(0px)"
}

],{

duration:2500,
iterations:1

});

},2500);

}


// ===============================
// Mouse Glow Effect
// ===============================

document.addEventListener("mousemove",(e)=>{

document.documentElement.style.setProperty(
"--mouse-x",
e.clientX + "px"
);

document.documentElement.style.setProperty(
"--mouse-y",
e.clientY + "px"
);

});


// ===============================
// Button Ripple Effect
// ===============================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const diameter=Math.max(this.clientWidth,this.clientHeight);

const radius=diameter/2;

circle.style.width=circle.style.height=diameter+"px";

circle.style.left=e.clientX-this.offsetLeft-radius+"px";

circle.style.top=e.clientY-this.offsetTop-radius+"px";

circle.classList.add("ripple");

const ripple=this.getElementsByClassName("ripple")[0];

if(ripple){

ripple.remove();

}

this.appendChild(circle);

});

});


// ===============================
// Cursor Effect
// ===============================

document.body.style.cursor="default";


// ===============================
// Navbar Link Hover
// ===============================

const navItems=document.querySelectorAll(".nav-menu a");

navItems.forEach(item=>{

item.addEventListener("mouseenter",()=>{

item.style.color="#39ff14";

});

item.addEventListener("mouseleave",()=>{

if(!item.classList.contains("active")){

item.style.color="#ffffff";

}

});

});


// ===============================
// Image Hover Animation
// ===============================

const projectImages=document.querySelectorAll(".project-card img");

projectImages.forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.style.transform="scale(1.08)";
img.style.transition=".5s";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1)";

});

});


// ===============================
// Page Loader
// ===============================

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});


// ===============================
// Console
// ===============================

console.log("Animations Loaded Successfully");