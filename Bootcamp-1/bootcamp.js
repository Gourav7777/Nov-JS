

// let div = document.querySelector("div")

// let btn = document.querySelector("button")


// div.addEventListener("click", function(e){


//     console.log(e.currentTarget)
// })


// btn.addEventListener("click", function(e){


//     console.log(e.currentTarget)
// })



// let ul = document.querySelector("ul")


// ul.addEventListener("click", function(e){



//     console.log(e)
//      if(e.target.tagName == "LI"){
//         console.log(e.target.innerText)

//         // window.location.href= `/${e.target.innerText}`
//      }
    
// })


let arr = ["apple", "banana", "apple", "orange", "banana", "apple"];


let obj ={

}

 

for(let i=0; i<arr.length; i++){


     if(obj[arr[i]]){
        obj[arr[i]]++
     }

     else{
        obj[arr[i]] = 1
     }
}

console.log(obj)