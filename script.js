let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const userImg = document.querySelector("#user-img");
const compImg = document.querySelector("#comp-img");

const choiceImages = {
  rock: "rock1.png",
  paper: "paper.jpeg",
  scissors: "scissor_u.png",
};

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  msg.innerText = "Game was Draw. Play again.";
  msg.style.backgroundColor = "#081b31";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    msg.innerText = `You lost. ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
};

const playGame = (userChoice) => {
  const options = ["rock", "paper", "scissors"];
  let index = 0;

  // Show user's choice immediately
  userImg.src = choiceImages[userChoice];

  // Start animation: rapidly change computer image
  const interval = setInterval(() => {
    const tempChoice = options[index % 3];
    compImg.src = choiceImages[tempChoice];
    index++;
  }, 100); // change image every 100ms

  // Stop animation after 1 second, then reveal actual choice and results
  setTimeout(() => {
    clearInterval(interval);

    const compChoice = genCompChoice();

    // Set final computer image
    compImg.src = choiceImages[compChoice];

    // Determine and show result
    if (userChoice === compChoice) {
      drawGame();
    } else {
      let userWin = true;
      if (userChoice === "rock") {
        userWin = compChoice === "paper" ? false : true;
      } else if (userChoice === "paper") {
        userWin = compChoice === "scissors" ? false : true;
      } else {
        userWin = compChoice === "rock" ? false : true;
      }
      showWinner(userWin, userChoice, compChoice);
    }
  }, 1000); // 1 second animation
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
