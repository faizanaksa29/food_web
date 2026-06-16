/* ========================= */
/* LOADER */
/* ========================= */

window.addEventListener("load",()=>{

setTimeout(()=>{

document.querySelector(".loader").style.opacity="0";

setTimeout(()=>{

document.querySelector(".loader").style.display="none";

},800);

},1500);

});

/* ========================= */
/* STICKY NAVBAR */
/* ========================= */

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>100){

header.style.background="rgba(0,0,0,.85)";

}else{

header.style.background="rgba(0,0,0,.45)";

}

});

/* ========================= */
/* COUNTER ANIMATION */
/* ========================= */

const counters=document.querySelectorAll(".stat-card h2");

counters.forEach(counter=>{

const updateCounter=()=>{

const target=parseInt(
counter.innerText.replace(/\D/g,'')
);

let current=
+counter.getAttribute("data-count") || 0;

const increment=target/100;

if(current<target){

current+=increment;

counter.setAttribute(
"data-count",
current
);

if(counter.innerText.includes("+")){

counter.innerText=
Math.ceil(current)+"+";

}else if(counter.innerText.includes("★")){

counter.innerText=
(current/100).toFixed(1)+"★";

}else{

counter.innerText=
Math.ceil(current);

}

requestAnimationFrame(updateCounter);

}

};

updateCounter();

});

/* ========================= */
/* MENU FILTER */
/* ========================= */

const categoryButtons=
document.querySelectorAll(
".menu-categories button"
);

categoryButtons.forEach(button=>{

button.addEventListener("click",()=>{

categoryButtons.forEach(btn=>
btn.classList.remove("active")
);

button.classList.add("active");

});

});


const filterButtons =
document.querySelectorAll(".menu-categories button");

const menuItems =
document.querySelectorAll(".menu-item");

filterButtons.forEach(button=>{

button.addEventListener("click",()=>{

filterButtons.forEach(btn=>
btn.classList.remove("active"));

button.classList.add("active");

const category=
button.innerText.toLowerCase();

menuItems.forEach(item=>{

if(category==="all"){

item.style.display="block";

}else{

if(item.classList.contains(category)){

item.style.display="block";

}else{

item.style.display="none";

}

}

});

});

});

/* ========================= */
/* GALLERY EFFECT */
/* ========================= */

const galleryImages=
document.querySelectorAll(
".gallery-grid img"
);

galleryImages.forEach(img=>{

img.addEventListener("mousemove",(e)=>{

const x=e.offsetX;
const y=e.offsetY;

img.style.transform=
`perspective(1000px)
rotateY(${x/40}deg)
rotateX(${-y/40}deg)
scale(1.05)`;

});

img.addEventListener("mouseleave",()=>{

img.style.transform=
"perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)";

});

});

/* ========================= */
/* HERO PARALLAX */
/* ========================= */

document.addEventListener(
"mousemove",
(event)=>{

const burger=
document.querySelector(
".hero-image img"
);

if(!burger) return;

const x=
(event.clientX/window.innerWidth)-0.5;

const y=
(event.clientY/window.innerHeight)-0.5;

burger.style.transform=
`
translate(
${x*20}px,
${y*20}px
)
`;

});

/* ========================= */
/* SMOOTH REVEAL */
/* ========================= */

const observer=
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform=
"translateY(0)";

}

});

},

{
threshold:0.15
}

);

document.querySelectorAll(
"section"
).forEach(section=>{

section.style.opacity="0";
section.style.transform=
"translateY(50px)";
section.style.transition=
"all 1s ease";

observer.observe(section);

});

/* ========================= */
/* WHATSAPP ORDER */
/* ========================= */

function orderNow(item){

let msg=
`Hello Al Quds Fast Food,

I would like to order:

${item}

Please share availability and total bill.

Thank You`;

window.open(

`https://wa.me/923125757800?text=${encodeURIComponent(msg)}`,

"_blank"

);

}

/* ========================= */
/* MOBILE MENU */
/* ========================= */

const mobileBtn=
document.querySelector(
".mobile-menu-btn"
);

const navLinks=
document.querySelector(
".nav-links"
);

mobileBtn.addEventListener(
"click",
()=>{

if(navLinks.style.display==="flex"){

navLinks.style.display="none";

}else{

navLinks.style.display="flex";
navLinks.style.flexDirection="column";
navLinks.style.position="absolute";
navLinks.style.top="80px";
navLinks.style.left="0";
navLinks.style.width="100%";
navLinks.style.background="#000";
navLinks.style.padding="30px";

}

}
);