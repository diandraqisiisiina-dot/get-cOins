const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const restartBtn = document.getElementById("restartBtn");
const startBtn = document.getElementById("startBtn");
const showcase = document.querySelector(".showcase");
const gameOverText = document.querySelector(".game-over");
const winText = document.querySelector(".win-text");
const backToStart = document.getElementById("backToStart");
const coinSound = document.getElementById("coinSound");
const winSound = document.getElementById("winSound");
const loseSound = document.getElementById("loseSound");

let score = 0;
let timeleft = 60;
let gameState = "START"; // "START", "PLAYING", "GAME_OVER"
let timer = null;
let coinGet = 0;

const targetScore = 250;

const player = {
    x: 100,
    y: 200,
    width: 50,
    height: 50,
    speed: 5,
    color: "yellow"
};

const coins = [
    { x: 250, y: 100, width: 35, height: 35, color: "orange" },
    { x: 400, y: 180, width: 35, height: 35, color: "orange" },
    { x: 300, y: 300, width: 35, height: 35, color: "orange" }
];

const dangerObject = {
    x: 450,
    y: 80,
    width: 50,
    height: 50,
    color: "red"
};

const keys = {};

function getRandomPosition(obj) {
    return {
        x: Math.random() * Math.max(0, canvas.width - obj.width),
        y: Math.random() * Math.max(0, canvas.height - obj.height)
    };
}

function startTimer() {
    clearInterval(timer);

    timer = setInterval(() => {
        if (gameState === "PLAYING") {
            timeleft--;

            if (timeleft <= 0) {
                timeleft = 0;
                playLoseSound();
                finishGame("LOSE");
            }
        }
    }, 1000);
}

function finishGame(resultState) {
    gameState = resultState;
    clearInterval(timer);
    restartBtn.style.display = "inline-block";
    if (backToStart && resultState === "WIN") {
        backToStart.style.display = "inline-block";
    }
}

function resetGame() {
    score = 0;
    coinGet = 0;
    timeleft = 60;
    player.x = 100;
    player.y = 200;
    player.color = "yellow";

    coins.forEach(coin => {
        const pos = getRandomPosition(coin);
        coin.x = pos.x;
        coin.y = pos.y;
    });

    const dangerPos = getRandomPosition(dangerObject);
    dangerObject.x = dangerPos.x;
    dangerObject.y = dangerPos.y;

    setEndButtons("PLAYING");
    gameState = "PLAYING";
    startTimer();
}

// Taruh event listener tombol di sini (setelah resetGame & setEndButtons ada)
if (restartBtn) {
    restartBtn.addEventListener("click", function() {
        resetGame();
    });
}
// Tombol Start dari HTML: klik = mulai game
if (startBtn) {
    startBtn.addEventListener("click", function() {
        resetGame();
    });
}

if (backToStart) {
    backToStart.addEventListener("click", function() {
        clearInterval(timer);
        score = 0;
        coinGet = 0;
        timeleft = 60;
        player.x = 100;
        player.y = 200;
        player.color = "yellow";
        setEndButtons("START");
        gameState = "START";
    });
}

document.addEventListener("keydown", function(event) {
    keys[event.key] = true;
    }
);

document.addEventListener("keyup", function(event) {
    keys[event.key] = false;
});

document.addEventListener("DOMContentLoaded", () => {
    const title = document.querySelector(".game-over");
    const cursor = document.createElement("div");
    const cursorWidth = 25;
    const cursorHeight = 25;
    const cursorWidthMover = 100;
    const cursorHeightMover = 100;
    cursor.classList.add("cursor");
    document.body.appendChild(cursor);

    document.body.addEventListener("mousemove", (e) => {
        let x = e.clientX;
        let y = e.clientY;

        const rect = title.getBoundingClientRect();
        const inTitle = x > rect.left && x < rect.right && y > rect.top && y < rect.bottom;

        if (inTitle) {
            cursor.style.top = (y - cursorHeightMover / 2) + "px";
            cursor.style.left = (x - cursorWidthMover / 2) + "px";
            cursor.style.width = cursorWidthMover + "px";
            cursor.style.height = cursorHeightMover + "px";
        }else {
            cursor.style.top = (y - cursorHeight / 2) + "px";
            cursor.style.left = (x - cursorWidth / 2) + "px";
            cursor.style.width = cursorWidth + "px";
            cursor.style.height = cursorHeight + "px";
        }
    });
        });

document.addEventListener("DOMContentLoaded", () => {
    const title = document.querySelector(".win-text");
    const cursor = document.createElement("div");
    const cursorWidth = 25;
    const cursorHeight = 25;
    const cursorWidthMover = 100;
    const cursorHeightMover = 100;
    cursor.classList.add("cursor");
    document.body.appendChild(cursor);

    document.body.addEventListener("mousemove", (e) => {
        let x = e.clientX;
        let y = e.clientY;

        const rect = title.getBoundingClientRect();
        const inTitle = x > rect.left && x < rect.right && y > rect.top && y < rect.bottom;

        if (inTitle) {
            cursor.style.top = (y - cursorHeightMover / 2) + "px";
            cursor.style.left = (x - cursorWidthMover / 2) + "px";
            cursor.style.width = cursorWidthMover + "px";
            cursor.style.height = cursorHeightMover + "px";
        }else {
            cursor.style.top = (y - cursorHeight / 2) + "px";
            cursor.style.left = (x - cursorWidth / 2) + "px";
            cursor.style.width = cursorWidth + "px";
            cursor.style.height = cursorHeight + "px";
        }
    });
        });

function isColliding(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

function setEndButtons(state) {
    if (restartBtn) {
        restartBtn.style.display = (state === "WIN" || state === "LOSE")
            ? "inline-block"
            : "none";
    }

    if (backToStart) {
        backToStart.style.display = state === "WIN"
            ? "inline-block"
            : "none";
    }
}

function update() {
    if (gameState !== "PLAYING") return;

    if (keys["ArrowRight"]) player.x += player.speed;
    if (keys["ArrowLeft"]) player.x -= player.speed;
    if (keys["ArrowUp"]) player.y -= player.speed;
    if (keys["ArrowDown"]) player.y += player.speed;

    if (player.x < 0) player.x = 0;
    if (player.x + player.width > canvas.width) {
        player.x = canvas.width - player.width;
    }
    if (player.y < 0) player.y = 0;
    if (player.y + player.height > canvas.height) {
        player.y = canvas.height - player.height;
    }

    coins.forEach(function(coin) {
        if (isColliding(player, coin)) {
            score += 20;
            coinGet += 1;
            playCoinSound();
            const pos = getRandomPosition(coin);
            coin.x = pos.x;
            coin.y = pos.y;

            player.color = "#48f0ff";

            setTimeout(() => {
                player.color = "yellow";
            }, 350);
        }
    });

    if (isColliding(player, dangerObject)) {
        score = Math.max(0, score - 15);
        const pos = getRandomPosition(dangerObject);
        dangerObject.x = pos.x;
        dangerObject.y = pos.y;
    }

    if (score >= targetScore) {
        playWinSound();
        finishGame("WIN");
    }
}

function playCoinSound () {
    coinSound.currentTime = 0;
    coinSound.play().catch(() => {});
}

function playLoseSound () {
    loseSound.currentTime = 0;
    loseSound.play();
}

function playWinSound () {
    winSound.currentTime = 0;
    winSound.play();
}

function drawPlayer() {
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawCoins() {
    coins.forEach(function(coin) {
        ctx.fillStyle = coin.color;
        ctx.fillRect(coin.x, coin.y, coin.width, coin.height);
    });
}

function drawDanger() {
    ctx.fillStyle = dangerObject.color;
    ctx.fillRect(dangerObject.x, dangerObject.y, dangerObject.width, dangerObject.height);
}

function drawHUD() {
    ctx.fillStyle = "white";
    ctx.font = "18px Arial";
    ctx.fillText("Score: " + score, 15, 28);
    ctx.fillText("Target: " + targetScore, 15, 50);
    ctx.fillText("Time: " + timeleft, canvas.width - 105, 28);
    ctx.fillText("Coins: " + coinGet, canvas.width - 105, 48);
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (gameState === "START") {
        
    } else if (gameState === "PLAYING") {
        drawPlayer();
        drawCoins();
        drawDanger();
        drawHUD();
    } else if (gameState === "WIN") {
        ctx.save();
        ctx.textAlign = "center";

        ctx.fillStyle = "white";
        ctx.font = "18px Arial";
        ctx.fillText(
            "Score: " + score + " - click 'Restart' to play again.",
            canvas.width / 2,
            canvas.height / 2 + 25
        );

        ctx.restore();
    } else if (gameState === "LOSE") {
        ctx.save();
        ctx.textAlign = "center";
        ctx.fillStyle = "white";
        ctx.font = "18px Arial";
        ctx.fillText(
            "Score: " + score + " - click 'Restart' to play again.",
            canvas.width / 2,
            canvas.height / 2 + 25
        );

        ctx.restore();
    }

    // Tombol Back hanya tampil saat WIN
    if (typeof backToStart !== "undefined" && backToStart) {
        backToStart.style.display = gameState === "WIN" ? "block" : "none";
    }

    // Tombol Start hanya tampil di gameState START
    if (startBtn) {
        startBtn.style.display = gameState === "START" ? "block" : "none";
    }

     if (showcase) {
        showcase.style.display = gameState === "START" ? "block" : "none";
    }

    if(gameOverText) {
        gameOverText.style.display = gameState === "LOSE" ? "block" : "none";
    }

    if(winText) {
        winText.style.display = gameState === "WIN" ? "block" : "none";
    }
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}
document.fonts.load('28px "Londrina Shadow"');
gameLoop();