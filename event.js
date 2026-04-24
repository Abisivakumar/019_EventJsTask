
let evt1=document.getElementById("box1")
evt1.addEventListener("click", function() {
        console.log("green");
    },true);

let evt2=document.getElementById("box2")
evt2.addEventListener("click", function() {
        console.log("yellow");
    },true);

let evt3=document.getElementById("box3")
evt3.addEventListener("click", function() {
        console.log("red");
    },true);

let nav=document.querySelector('#navi');
nav.addEventListener("click",function(event){
    if(event.target.tagName==="A"){
        if(event.target.innerText=="Home"){
            console.log("home page open");
        }else if(event.target.innerText=="About"){
            console.log("About page open");
        }else if(event.target.innerText=="Contect"){
            console.log("Contect page open");
        }
    }
     });










