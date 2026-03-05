import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  const suits = ["heart", "diamond", "spade", "club"];
  const values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  const icons = {
    heart: "♥",
    diamond: "♦",
    spade: "♠",
    club: "♣"
  };

  const randomSuit = suits[Math.floor(Math.random() * suits.length)];
  const randomValue = values[Math.floor(Math.random() * values.length)];

  const cardElement = document.querySelector("#card");
  cardElement.classList.add(randomSuit);

  document.querySelector(".number").innerHTML = randomValue;

  const suitIcons = document.querySelectorAll(".top-palo, .bottom-suit");
  suitIcons.forEach(el => el.innerHTML = icons[randomSuit]);
};
