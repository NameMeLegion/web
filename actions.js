const quitBtn = document.getElementById("quit-btn");

const popup = document.getElementById("popup");

const noBtn = document.getElementById("no-btn");

const yesBtn = document.getElementById("yes-btn");

const success = document.getElementById("success");

const confirmBtn = document.getElementById("confirm-btn");

const overlay = document.getElementById("overlay");

console.log(quitBtn);
quitBtn.addEventListener("click", () => {
    popup.style.display = "block";
    overlay.classList.add("show");
});

noBtn.addEventListener("click", () => {
    popup.style.display = "none";
    overlay.classList.remove("show");
})
yesBtn.addEventListener("click", () => {
    popup.style.display = "none";
    success.style.display = "block";
    overlay.classList.add("show")
})
confirmBtn.addEventListener("click", () => {
    success.style.display = "none";
    overlay.classList.remove("show");
})