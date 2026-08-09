const emojis = [
    "🍎",
    "🍌",
    "🍓",
    "🍇",
    "🍒",
    "🥝",
    "🍍",
    "🍉"
];

let cards = [...emojis, ...emojis];

const board = document.getElementById("gameBoard");
const movesText = document.getElementById("moves");
const restartBtn = document.getElementById("restart");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matchedPairs = 0;

function shuffle(array){
    return array.sort(()=>Math.random()-0.5);
}

function createBoard(){

    board.innerHTML="";

    matchedPairs=0;
    moves=0;
    movesText.textContent=moves;

    shuffle(cards);

    cards.forEach(emoji=>{

        const card=document.createElement("div");
        card.classList.add("card");

        card.innerHTML=`
        <div class="front">?</div>
        <div class="back">${emoji}</div>
        `;

        card.dataset.emoji=emoji;

        card.addEventListener("click",flipCard);

        board.appendChild(card);

    });

}

function flipCard(){

    if(lockBoard) return;
    if(this===firstCard) return;

    this.classList.add("flip");

    if(!firstCard){
        firstCard=this;
        return;
    }

    secondCard=this;
    moves++;
    movesText.textContent=moves;

    checkMatch();

}

function checkMatch(){

    if(firstCard.dataset.emoji===secondCard.dataset.emoji){

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matchedPairs++;

        resetTurn();

        if(matchedPairs===8){

            setTimeout(()=>{
                alert(`🎉 You Win!\nMoves: ${moves}`);
            },300);

        }

    }else{

        lockBoard=true;

        setTimeout(()=>{

            firstCard.classList.remove("flip");
            secondCard.classList.remove("flip");

            resetTurn();

        },800);

    }

}

function resetTurn(){

    firstCard=null;
    secondCard=null;
    lockBoard=false;

}

restartBtn.addEventListener("click",createBoard);

createBoard();