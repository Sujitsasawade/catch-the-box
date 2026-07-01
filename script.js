document.body.style.margin = "0";
document.body.style.background = "#222";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.height = "100vh";
document.body.style.overflow = "hidden";

let score = 0;

const scoreText = document.createElement("h1");
scoreText.innerText = "Score: 0";
scoreText.style.position = "absolute";
scoreText.style.top = "20px";
scoreText.style.color = "white";
document.body.appendChild(scoreText);

const box = document.createElement("div");
box.style.width = "60px";
box.style.height = "60px";
box.style.background = "red";
box.style.position = "absolute";
box.style.borderRadius = "10px";
box.style.cursor = "pointer";
document.body.appendChild(box);

function moveBox() {
    const x = Math.random() * (window.innerWidth - 60);
    const y = Math.random() * (window.innerHeight - 60);

    box.style.left = x + "px";
    box.style.top = y + "px";
}

box.onclick = () => {
    score++;
    scoreText.innerText = "Score: " + score;
    moveBox();
};

moveBox();
setInterval(moveBox, 1000);