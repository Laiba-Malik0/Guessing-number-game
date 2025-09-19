var randomNumber; /// variable for generating random num
var maxNumber;    //max num user want

// Start Game
function startGame() {
  maxNumber = document.getElementById("difficulty").value;
  randomNumber = Math.floor(Math.random() * maxNumber) + 1;

  document.getElementById("gameArea").style.display = "block";
  document.getElementById("rangeText").textContent = "Guess a number between 1 and " + maxNumber;
  document.getElementById("result").textContent = "";
}

// guessing
function checkGuess() {
  var guess = document.getElementById("guess").value;

  if (guess == randomNumber) {
    document.getElementById("result").textContent = "Congratulation! You Win 🎉 🎉";
    document.getElementById("result").style.color = "#B9D9EB";
  } 
  else if (guess < randomNumber) {
    document.getElementById("result").textContent = "Opss! Try again 🥺🥺";
    document.getElementById("result").style.color = "#09253aff";
  } 
  else {
    document.getElementById("result").textContent = "It's too High! Try again 😯";
    document.getElementById("result").style.color = "black";
  }
}