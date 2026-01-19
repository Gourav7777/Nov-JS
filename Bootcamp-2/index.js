
let allProducts = []
fetch('https://dummyjson.com/products')
.then((res)=>{

  return res.json()
})

.then((data)=>{
    // console.log(data.products);

    displayData(data.products)
    allProducts = [...data.products]
})


let container = document.querySelector("#container")


function displayData(data){


    // console.log(data);
 
    container.innerHTML = ""
    
       data.forEach((el)=>{

        let child = document.createElement("div")
        child.classList.add("child")
        let img = document.createElement("img")

        let price = document.createElement("p")
        let title = document.createElement("h3")

        let category = document.createElement("p")

        img.setAttribute("src", el.images[0])

        price.innerText = `Price: ${el.price}`

        title.innerText = el.title

        category.innerText = `Category: ${el.category}`

        child.append(img, title, category, price)

        container.append(child)

          
       })
}


let sort = document.querySelector("#sort")
let category = document.querySelector("#category")

let search = document.querySelector("input")

function applyFilters(){


   let items = [...allProducts]

   // Searching

    
     if(search.value){


        items = items.filter((el)=>{
            return el.title.toLowerCase().includes(search.value.toLowerCase())
        })
     }



   // Filtering

   if(category.value){


       items= items.filter((el)=>{
        return el.category == category.value
       })
   }


   // Sorting
    if(sort.value=="low"){

         items.sort((a,b)=>{

               return a.price -  b.price
          })

           console.log(allProducts,"low to high")

           
    }

    else if(sort.value== "high"){

          items.sort((a,b)=>{

               return b.price -  a.price
          })

           console.log(allProducts,"high to low")
        }
        displayData(items)

}



sort.addEventListener("change", function(){

    applyFilters()
})

category.addEventListener("change", function(){

    applyFilters()
})

search.addEventListener("input", function(){
    applyFilters()
})