let Secretnumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

const textStart = (text) => {
  document.querySelector("#textStart").textContent = text;
};

document.querySelector("#chek").addEventListener("click", () => {
  const numberChek = Number(document.querySelector("#numberChek").value);
  console.log(numberChek);
  if (!numberChek) {
    textStart("⛔ no number!");
  } else if (numberChek === Secretnumber) {
    textStart("🎉 correct number!");
    document.querySelector("#numberChek").style.backgroundColor = "green";
    document.querySelector("#number").textContent = Secretnumber;
    if (highscore < score) {
      highscore = score;
      document.querySelector("#highscore").textContent = highscore;
    }
  } else if (numberChek !== Secretnumber) {
    if (score > 1) {
      textStart(numberChek > Secretnumber ? "📈 too high!" : "📉 too low!");
      score--;
      document.querySelector("#score").textContent = score;
    } else {
      textStart("💥 you lost the game!!! ");
      document.querySelector("#score").textContent = 0;
    }
  }
});
document.querySelector("#againbtn").addEventListener("click", () => {
  score = 20;
  Secretnumber = Math.trunc(Math.random() * 20) + 1;
  textStart("START GUESSING...");
  document.querySelector("#score").textContent = 20;
  document.querySelector("#number").textContent = "?";
  document.querySelector("#numberChek").value = "";
  document.querySelector("#numberChek").style.backgroundColor = "#939191";
});
