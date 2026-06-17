// TYPING EFFECT

const text = [

"Java Full Stack Developer",

"Information Technology Student",

"Frontend Developer",

"Spring Boot Learner",

"Software Engineer Aspirant"

];

let i=0;

let j=0;

let current="";

let isDeleting=false;

const typing=document.getElementById("typing");

function typeEffect(){

if(!typing) return;

if(!isDeleting){

current=text[i].substring(0,j+1);

typing.innerHTML=current;

j++;

if(j===text[i].length){

isDeleting=true;

setTimeout(typeEffect,1500);

return;

}

}

else{

current=text[i].substring(0,j-1);

typing.innerHTML=current;

j--;

if(j===0){

isDeleting=false;

i++;

if(i===text.length){

i=0;

}

}

}

setTimeout(typeEffect,isDeleting?50:100);

}

typeEffect();



// TOP BUTTON

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(document.documentElement.scrollTop>300){

topBtn.style.display="block";

}

else{

topBtn.style.display="none";

}

});

if(topBtn){

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

}



// ACTIVE NAVBAR

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

let currentSection="";

sections.forEach(section=>{

const sectionTop=section.offsetTop;

if(scrollY>=sectionTop-200){

currentSection=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+currentSection){

link.classList.add("active");

}

});

});



// SCROLL REVEAL

const revealElements=document.querySelectorAll(

".glassCard,.skillBox,.projectCard,.timelineCard,.certificateCard,.contactCard"

);

function reveal(){

revealElements.forEach(el=>{

const position=el.getBoundingClientRect().top;

const screen=window.innerHeight;

if(position<screen-120){

el.classList.add("show");

}

});

}

window.addEventListener("scroll",reveal);

reveal();



// HOVER TILT EFFECT

const cards=document.querySelectorAll(

".projectCard,.skillBox"

);

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const x=e.offsetX;

const y=e.offsetY;

const rotateY=(x-card.clientWidth/2)/12;

const rotateX=(card.clientHeight/2-y)/12;

card.style.transform=

`perspective(1000px)

rotateX(${rotateX}deg)

rotateY(${rotateY}deg)

translateY(-12px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform=

"perspective(1000px) rotateX(0deg) rotateY(0deg)";

});

});



// COUNTER ANIMATION

function counter(id,target){

let count=0;

let speed=30;

let value=document.getElementById(id);

if(!value) return;

let interval=setInterval(()=>{

count++;

value.innerHTML=count;

if(count===target){

clearInterval(interval);

}

},speed);

}



// CUSTOM CURSOR

const cursor=document.querySelector(".cursor");

if(cursor){

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

});

}



// NAVBAR SHRINK

window.addEventListener("scroll",()=>{

const nav=document.querySelector("nav");

if(scrollY>100){

nav.style.padding="15px 8%";

}

else{

nav.style.padding="22px 8%";

}

});



// PARALLAX EFFECT

window.addEventListener("scroll",()=>{

const image=document.querySelector(".heroImage");

if(image){

let value=window.scrollY;

image.style.transform=

`translateY(${value*0.08}px)`;

}

});



// LOADING ANIMATION

window.addEventListener("load",()=>{

document.body.style.opacity="1";

});



// SMOOTH NAVIGATION

document.querySelectorAll('a[href^="#"]')

.forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(

this.getAttribute("href")

).scrollIntoView({

behavior:"smooth"

});

});

});