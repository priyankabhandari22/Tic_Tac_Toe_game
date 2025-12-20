let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newGameBTN=document.querySelector("#newbtn");
let msg_container=document.querySelector(".msgcontainer");
let paramsg=document.querySelector("#msg");

let turnO = true; //player X , player O
const winPattern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("Box was Clicked");
    if (turnO) {
      //player O ki bat horio hai
      box.innerText = "O";
      //iska kaam hone per ab isko stop karenge
      turnO = false;
    } else {
      //player X ki baat hogi
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    //ek function banna hai after doing this this function shoud run and perform the operation
    checkwinner(); //function call karre hai kaam karke k liye
  });
});

//winner show hoga at the screen 

const  showWinner=(winner)=>{
    paramsg.innerText=`Congratulation!,winner is  ${winner}`;
    msg_container.classList.remove("hide");
    disabledBoxes();
}



//jo ki yeha per define hai
const checkwinner = () => {
  //koi bhi ek pattern match hone ki condition from posi 0 to posi 2

  for (let pattern of winPattern) {
    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;

    //sabse phele koi bhi box khali nhi hona chhaiye

    if (pos1val != "" && pos2val != "" && pos3val != "") {
      //valus match karne ki condition

      if (pos1val === pos2val && pos2val === pos3val) {
        console.log("Wenner ", pos1val);
        showWinner(pos1val);
      }
    }
  }
};


const resetGame=()=>{
    turnO=true;
    //caaling enable btn

    enabledBoxes();
    //to hide msg container
    msg_container.classList.add("hide")

}
//newfunction
//winner hone k badd koi or button kaaam nhi karega
const disabledBoxes=()=>{
    for(let  box of boxes){
        box.disabled=true;
    }

}
//uske baad sidha new game button press karna hoga
//newfunction
//winner hone k badd koi or button kaaam nhi karega


//naya game suru karne k liye
const enabledBoxes=()=>{
    for(let  box of boxes){
        box.disabled=false;
        box.innerText="";
    }

}
// resetgame function is trigged when 
newGameBTN.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);