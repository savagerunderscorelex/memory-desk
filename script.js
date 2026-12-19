// 1. grab the glass from the page

const glass = document.querySelector(".magnifying-glass");
const objects = document.querySelectorAll(".object");
const drawers = document.querySelectorAll(".drawer");
const stage = document.querySelector(".stage");

const openSound = new Audio("./audio/open.mp3");
const closeSound = new Audio("./audio/close.mp3");


// 2. remember where the glass is (x and y)

let x = 0;
let y = 0;

// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows
    if (event.key.includes("Arrow")){
        // b. update: change x and y
        if (event.key === "ArrowUp") y -= 10;
        if (event.key === "ArrowDown") y += 10;
        if (event.key === "ArrowLeft") x -= 10;
        if (event.key === "ArrowRight") x += 10;
        
        // c. limit: don't let them leave the desk
        if (x < 0) x = 0;
        if (x > 650) x = 650;
        if (y < 0) y = 0;
        if (y > 350) y = 350;

        // d. move: put the glass at the new position
        glass.style.left = x - 10 + "px";
        glass.style.top = y - 10 + "px";
        // e. check: is the glass on the website object?
        stage.className = "stage";

        for (const object of objects) {
            if (x === object.offsetLeft && y === object.offsetTop) {
                let drawer = document.getElementById(object.id + "-drawer");
                object.classList.add("big");
                stage.classList.add("open-" + object.id);
                drawer.addEventListener("transitionstart", () => {
                    openSound.play();
                });

            } 
            else {
                let drawer = document.getElementById(object.id + "-drawer");
                object.classList.remove("big");
                
            }
        }
        
    }

};
