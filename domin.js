const counter = document.querySelector("#counter");
const btnIncr = document.querySelector("#btnIncr");
const btnDencr = document.querySelector("#btnDecr");
const btnRest = document.querySelector("#btnRest");
const ten = document.querySelector(".ten");
const towenty=document.querySelector(".towenty")
const thorty=document.querySelector(".thorty")
const fourty=document.querySelector(".fourty")
const fifty=document.querySelector(".fifty")
const seventy=document.querySelector(".seventy")
const hondred=document.querySelector(".hondred")


let currentValue = 0;

// INCREASE
btnIncr.addEventListener("click", () => {
    currentValue++;
    counter.innerHTML = currentValue;
   

    if (currentValue === 10) {
        ten.style.display = "block";
    } else {
        ten.style.display = "none";
    }
     if (currentValue === 20) {
        towenty.style.display = "block";
    } else {
        towenty.style.display = "none";
    }
     if (currentValue === 30) {
        thorty.style.display = "block";
    } else {
        thorty.style.display = "none";
    }
 
     if (currentValue === 40) {
        fourty.style.display = "block";
    } else {
       fourty.style.display = "none";
    }
     if (currentValue === 50) {
       fifty.style.display = "block";
    } else {
       fifty.style.display = "none";
    }
     if (currentValue === 70) {
        seventy.style.display = "block";
    } else {
        seventy.style.display = "none";
    }
        if (currentValue === 100) {
        hondred.style.display = "block";
    } else {
        hondred.style.display = "none";
    }

   if (currentValue===10 || currentValue===20 || currentValue===30 || currentValue===40 || currentValue===50 || currentValue===70 || currentValue===10){ 
    counter.style.color="red"

    }else{ counter.style.color="black" }
});

// DECREASE
btnDencr.addEventListener("click", () => {
    if (currentValue > 0) {
        currentValue--;
        counter.innerHTML = currentValue;
    }

    if (currentValue === 10) {
        ten.style.display = "block";
    } else {
        ten.style.display = "none";
    }
     if (currentValue === 20) {
        towenty.style.display = "block";
    } else {
        towenty.style.display = "none";
    }
     if (currentValue === 30) {
        thorty.style.display = "block";
    } else {
        thorty.style.display = "none";
    }
 
     if (currentValue === 40) {
        fourty.style.display = "block";
    } else {
       fourty.style.display = "none";
    }
     if (currentValue === 50) {
       fifty.style.display = "block";
    } else {
       fifty.style.display = "none";
    }
     if (currentValue === 70) {
        seventy.style.display = "block";
    } else {
        seventy.style.display = "none";
    }
        if (currentValue === 100) {
        hondred.style.display = "block";
    } else {
        hondred.style.display = "none";
    }

   if (currentValue===10 || currentValue===20 || currentValue===30 || currentValue===40 || currentValue===50 || currentValue===70 || currentValue===10){ 
    counter.style.color="red"

    }else{ counter.style.color="black" }
});

// RESET
btnRest.addEventListener("click", () => {
    currentValue = 0;
    counter.innerHTML = currentValue;
    ten.style.display = "none"; 
   
    if (currentValue === 10) {
        ten.style.display = "block";
    } else {
        ten.style.display = "none";
    }
     if (currentValue === 20) {
        towenty.style.display = "block";
    } else {
        towenty.style.display = "none";
    }
     if (currentValue === 30) {
        thorty.style.display = "block";
    } else {
        thorty.style.display = "none";
    }
 
     if (currentValue === 40) {
        fourty.style.display = "block";
    } else {
       fourty.style.display = "none";
    }
     if (currentValue === 50) {
       fifty.style.display = "block";
    } else {
       fifty.style.display = "none";
    }
     if (currentValue === 70) {
        seventy.style.display = "block";
    } else {
        seventy.style.display = "none";
    }
        if (currentValue === 100) {
        hondred.style.display = "block";
    } else {
        hondred.style.display = "none";
    }

   if (currentValue===10 || currentValue===20 || currentValue===30 || currentValue===40 || currentValue===50 || currentValue===70 || currentValue===10){ 
    counter.style.color="red"

    }else{ counter.style.color="black" }
});
