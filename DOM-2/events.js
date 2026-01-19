

let btn = document.querySelector("button")



// console.log(btn);

// btn.onclick = handleClick


function handleClick(){
    console.log("I am clicked")
}


function handleDiv(){

    console.log("i am div")
}

// btn.onclick = handleClick

// btn.onclick = handleDiv  // overriding


// Event-listener way

// btn.addEventListener("click", function(){
//     handleClick()
//     handleDiv()
// })


// let red = document.querySelector(".red")

// let green = document.querySelector(".green")

// let blue = document.querySelector(".blue")


// red.addEventListener("click", function(){
//     document.body.style.backgroundColor ="red"
// })


// green.addEventListener("click", function(){
//     document.body.style.backgroundColor ="green"
// })

// blue.addEventListener("click", function(){
//     document.body.style.backgroundColor ="blue"
// })



// Input Event

let h1 = document.querySelector("h1")
let input = document.querySelector("input")

// console.log(input.value)


input.addEventListener("input", function(e){

   h1.textContent =  e.target.value
})