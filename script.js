const messageElement = document.getElementById("message");
const envelopeWrapper = document.getElementById("envelope-wrapper");
const envelope = document.querySelector(".envelope");
const letterElement = document.getElementById("letter");
const bigMessageElement = document.getElementById("bigm");
const buttonRowElement = document.querySelector(".button-row");
const paperElement = document.querySelector(".paper");

const btnNo = document.getElementById("btn-right");
const btnYes = document.getElementById("btn-left");
const finalPage = document.getElementById("final-page");
const collageItems = document.querySelectorAll(".collage-item");

let currentIndex = 0;
let isAnimating = false;
let stage = "preamble";

// const messages = [
//     "click to continue",
//     "hi bee",
//     "wassup",
//     "i've never done this before",
//     "but i wanted to do something special for you",
//     "and ik ur gonna call me sappy for this but what the hell",
//     "anyways...",
//     "im gonna stop stalling for dramatic effect now",
//     "here goes nothing <3"
// ];

// const letter_to_bee = `
// Dear Nicole, 
// I'm not really the love letter type and I'm a horrible writer, but I wanted this to be special, so just bear with me here. 
// Today marks two weeks since our first date, and I already can't imagine myself with anyone else. Something about talking to you or even being near you just feels so right. I don't wanna waste another second without you. 
// So, bee, let's make this official, because I sure as hell know I want to. 
// `;

const messages = ["a"]
const letter_to_bee = "a"

// Setup
messageElement.textContent = messages[currentIndex];

// Typewriter helper function
function typeWriter(text, i = 0, callback) {
    if (i < text.length) {
        letterElement.textContent += text.charAt(i);
        
        let time = 35;
        if (text.charAt(i) === '\n') { time = 600; }
        else if (text.charAt(i) === '.' || text.charAt(i) === ','){ time = 200; }
        
        setTimeout(() => typeWriter(text, i + 1, callback), time); 
    } else if (callback) {
        callback();
    }
}

// Run on click
document.body.addEventListener("click", () => {
    if (isAnimating) return;

    if (stage === "preamble") {
        isAnimating = true;
        messageElement.classList.add("fade-out");

        setTimeout(() => {
            if (currentIndex < messages.length - 1) {
                currentIndex++;
                messageElement.textContent = messages[currentIndex];
                messageElement.classList.remove("fade-out");
                isAnimating = false;
            } 
            else {
                stage = "envelope";
                envelopeWrapper.classList.add("slide-in");
                
                setTimeout(() => {
                    isAnimating = false;
                }, 800); 
            }
        }, 500);
    }

    else if (stage === "envelope") {
        isAnimating = true;

        envelope.classList.add("open");

        setTimeout(() => {
            envelope.classList.add("slide-away");
            stage = "typing";

            setTimeout(() => {
                typeWriter(letter_to_bee, 0, () => {
                    setTimeout(() =>{
                        bigMessageElement.classList.add("show");
                        buttonRowElement.classList.add("show");
                        stage = "done";
                        isAnimating = false;
                    }, 500);
                });
            }, 800);

        }, 650);
    }
});


// Mouse dodge
btnNo.addEventListener("mouseenter", () => {
    if (stage !== "done") return;

    const randomX = Math.floor(Math.random() * 200) - 100;
    const randomY = Math.floor(Math.random() * 150) - 50;

    btnNo.style.transform = `translate(${randomX}px, ${randomY}px)`;
});
// Same in case its caught
btnNo.addEventListener("click", (e) => {
    e.stopPropagation();
    const randomX = Math.floor(Math.random() * 140) - 70;
    const randomY = Math.floor(Math.random() * 90) - 65;
    btnNo.style.transform = `translate(${randomX}px, ${randomY}px)`;
});

// FINAL PAGE YAYAYAYAY
btnYes.addEventListener("click", (e) => {
    e.stopPropagation();
    if (stage !== "done") return;

    stage = "celebrate";
    finalPage.classList.add("show");
    paperElement.classList.add("paper-exit");
});

collageItems.forEach(item => {
    item.addEventListener("click", (e) => {
        e.stopPropagation(); // Keeps the click from triggering body clicks
        item.classList.toggle("flipped");
    });
});