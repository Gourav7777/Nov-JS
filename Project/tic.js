
let cells = document.querySelectorAll(".cell")
console.log(cells);


for(let cell of cells){

    cell.addEventListener("click", handleClick)
}

let value = confirm("You want to start with X")
console.log(value)
let circleTurn
if(value==true){
    circleTurn=false
}
else{
    circleTurn= true
}
// let circleTurn = true



function handleClick(e){



   let clickedCell = e.target

   let cellText = circleTurn?  "O" :  "X"

    //  console.log(cellText)
   clickedCell.innerHTML = cellText

   if(checkWin(cellText)){

       document.querySelector(".winner").classList.add("show")
       document.querySelector(".result-text").innerHTML = `${cellText} won the game`
   }

   else if(checkDraw()){
     document.querySelector(".winner").classList.add("show")
     document.querySelector(".result-text").innerHTML = ` Game-Draw `
   }
   else{

       circleTurn = !circleTurn
   }
  
}

let winCondition = [

      [0,1,2],
      [3,4,5],
      [6,7,8],
      [0,4,8],
      [2,4,6],
      [0,3,6],
      [1,4,7],
      [2,5,8]
]

function checkWin(text){



     return winCondition.some((item)=>{

        return item.every((el)=>{
  
              return cells[el].innerHTML == text
        })
        
     })


}


let finalCells = []


for(let cell of cells){
    finalCells.push(cell)
}

console.log(finalCells)
function checkDraw(){

    return finalCells.every((cell)=>{

          return cell.innerHTML == "X" || cell.innerHTML == "O"
    })
}

let btn = document.querySelector("button")

btn.addEventListener("click",function(){


    window.location.reload()
})