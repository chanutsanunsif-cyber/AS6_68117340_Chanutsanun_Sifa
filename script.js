// Loading
window.addEventListener("load",()=>{
document.getElementById("loader").style.display="none";
});

// Dark Mode
const toggle=document.getElementById("darkToggle");

if(localStorage.getItem("dark")==="on"){
document.body.classList.add("dark");
}

toggle.addEventListener("click",()=>{
document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
localStorage.setItem("dark","on");
}else{
localStorage.setItem("dark","off");
}
});

// Scroll Reveal
const reveals=document.querySelectorAll(".reveal");

window.addEventListener("scroll",()=>{
reveals.forEach(el=>{
const top=el.getBoundingClientRect().top;
if(top<window.innerHeight-100){
el.classList.add("active");
}
});
});

// Back To Top
const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{
if(window.scrollY>300){
topBtn.style.display="block";
}else{
topBtn.style.display="none";
}
});

topBtn.addEventListener("click",()=>{
window.scrollTo({top:0,behavior:"smooth"});
});