// Falling petals

function createPetal(){

const petal =
document.createElement("div");

petal.classList.add("petal");

petal.style.left =
Math.random() * window.innerWidth + "px";

petal.style.width =
(Math.random()*10+8)+"px";

petal.style.height =
petal.style.width;

petal.style.animationDuration =
(Math.random()*5+5)+"s";

document.body.appendChild(petal);

setTimeout(()=>{
petal.remove();
},10000);

}

setInterval(createPetal,300);


// Secret Letter Popup

const letterBtn =
document.getElementById("letterBtn");

const popup =
document.getElementById("letterPopup");

const closeBtn =
document.getElementById("closeBtn");

letterBtn.addEventListener("click",()=>{

popup.style.display="block";

});

closeBtn.addEventListener("click",()=>{

popup.style.display="none";

});

window.addEventListener("click",(e)=>{

if(e.target===popup){

popup.style.display="none";

}

});


// Open Button Scroll

const openBtn =
document.getElementById("openBtn");

const gallery =
document.querySelector(".gallery");

openBtn.addEventListener("click",()=>{

gallery.scrollIntoView({
behavior:"smooth"
});

});