const buttonEl = document.querySelector("#rollButton");
const diceEl = document.querySelector(".dice");

const rollHistoryEl = document.querySelector("#roll-history");
let historyList = [];




function rollDice(){
   
   
    const randomNumber = Math.floor(Math.random() * 6) + 1;
    console.log(randomNumber);
    const dicefaces=getDiceFaces(randomNumber);
    diceEl.innerHTML = dicefaces;
  console.log(dicefaces);
  historyList.push( randomNumber);
  updateRandomHistory();
}

    function updateRandomHistory() {

rollHistoryEl.innerHTML="";
for( let i=0; i<historyList.length; i++){


    const listItem = document.createElement("li");
    listItem.innerHTML=`Roll ${i+1}:<span>${getDiceFaces(historyList[i])}</span>`;
    rollHistoryEl.appendChild(listItem);
}


    }





function getDiceFaces(randomNumber) {
    switch (randomNumber) {
        case 1:
            return "&#9856;";
        case 2:
            return "&#9857;";
        case 3:
            return "&#9858;";
        case 4:
            return "&#9859;";
        case 5:
            return "&#9860;";
        case 6:
            return "&#9861;";
        default:
            return "";
    }
}

buttonEl.addEventListener("click", () => {
    diceEl.classList.add("roll-animation");
    setTimeout(()=>{
        diceEl.classList.remove("roll-animation");
        rollDice();
    }, 1000);
});