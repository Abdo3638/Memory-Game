let startBtn = document.querySelector(".start-button");
let timeLeftSpan = document.querySelector(".time span");
let cardsContainer = document.querySelector(".cards-container");

let allImgsDivs = document.querySelectorAll(".card");
let allImgs = document.querySelectorAll(".card img");

let shuffledImgs = [...allImgs].sort(() => Math.random() - 0.5);

let firstCard = null;
let secondCard = null;

let isChecking = false;
let gameOver = false;

let gameWonSound = document.querySelector(".game-won-sound");
let gameOverSound = document.querySelector(".game-over-sound");
let gameStartSound = document.querySelector(".game-start-sound");
let wrongPictureSound = document.querySelector(".wrong-picture-sound");
let rightPictureSound = document.querySelector(".right-picture-sound");

let timer;

startBtn.addEventListener("click", () => {
  playSound(gameStartSound);
  startBtn.style.display = "none";
  cardsContainer.style.display = "flex";
  timer = setInterval(() => {
    if (gameOver) {
      clearInterval(timer);
      return;
    }
    timeLeftSpan.innerHTML--;
    if (Number(timeLeftSpan.innerHTML) === 0) {
      clearInterval(timer);
      gameOver = true;
      firstCard = null;
      secondCard = null;
      isChecking = false;
      Swal.fire({
        title: "Game Over!",
        text: "Better Luck Next Time!",
        icon: "error",
        confirmButtonText: "Play Again",
      }).then(() => {
        location.reload();
      });
      navigator.vibrate([200,100,200]);
      playSound(gameOverSound);
    }
  }, 1000);
});

allImgsDivs.forEach((div, index) => {
  div.appendChild(shuffledImgs[index]);
  div.addEventListener("click", () => {
    if (isChecking) return;
    if (gameOver) return;
    if(div.classList.contains("matched")) return;
    if (div === firstCard) return;
    div.classList.add("flipped");
    if (!firstCard) {
      firstCard = div;
    } else if (!secondCard && div !== firstCard) {
      secondCard = div;
      checker();
    }
  });
});

// checker function

function checker() {
  isChecking = true;

  let img1 = firstCard.querySelector("img");
  let img2 = secondCard.querySelector("img");
  let name1 = img1.src.split("/").pop().replace("-clone", "");
  let name2 = img2.src.split("/").pop().replace("-clone", "");

  if (name1 === name2) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    img1.style.pointerEvents = "none";
    img2.style.pointerEvents = "none";
    firstCard = null;
    secondCard = null;
    isChecking = false;
    playSound(rightPictureSound);
    navigator.vibrate(80);
    checkWin();
  } else if (name1 !== name2) {
    navigator.vibrate(300);
    setTimeout(function () {
      if (gameOver) return;
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      firstCard = null;
      secondCard = null;
      isChecking = false;
      playSound(wrongPictureSound);
    }, 2000);
  }
}

//check win
function checkWin() {
  let allMatched = [...allImgsDivs].every((card) => card.classList.contains("matched"));
  if (allMatched) {
    clearInterval(timer);
    gameOver = true;
    Swal.fire({
      title: "Congratulations!",
      text: "You Won!",
      icon: "success",
      confirmButtonText: "Play Again",
    }).then(() => {
      location.reload();
    });
    playSound(gameWonSound);
  }
}

// play sounds
function playSound(sound) {
  sound.currentTime = 0;
  sound.play();
}
