
// Spread Operator ( ... )

// let arr = [1,2,3,4]


// console.log(arr)

// console.log(...arr)


// Copy the arr

// let a = 10

// let b = a

// console.log(a, "a")


// console.log(b , "b");


// b = 56


// console.log(a, "a")


// console.log(b , "b");



// console.log(a==b)


// let arr = [1,2,3,4]

// let arr2 = arr

// console.log(arr)

// console.log(arr2, "arr2");


// arr2[0] =  56

// console.log(arr)

// console.log(arr2, "arr2");






// let arr = [1,2,3,4]

// let arr2 = [...arr]

// console.log(arr)

// console.log(arr2, "arr2");


// arr2[0] =  56

// console.log(arr)

// console.log(arr2, "arr2");


// Merging 


// let arr = [1,2,3]


// let arr2 = [4,5,6]

// let result = [...arr, ...arr2]


// console.log(result)




// Copy the Objects


// let obj={
//     name:"harry",
//     age:20
// }


// let obj2 = obj


// console.log(obj)

// console.log(obj2, "Obj2");

// obj2.name = "Garry"


// console.log(obj)

// console.log(obj2, "Obj2");


// let obj={
//     name:"harry",
//     age:20
// }


// let obj2 = {...obj}


// console.log(obj)

// console.log(obj2, "Obj2");

// obj2.name = "Garry"


// console.log(obj)

// console.log(obj2, "Obj2");


// let obj={
//     name:"harry",
//     age:20
// }


// let obj2 = {
//     name:"Garry",
//     age:20
// }




// let merge = {...obj, ...obj2}


// console.log(merge);






// function abc(a,...x){

//   console.log(a,x);
  
// }


// abc(10,11,12)



// let [a, ,...b] = [1,2,3,4]


// console.log(a,b)



//   const {age,name}=   {
//         age:30,
//         name:"garrry"
//     }


//     console.log(age,name)





fetch("https://fakestoreapi.com/products")
.then((res)=>{
  return res.json()
  
})
.then((data)=>{
 displayData(data)
})


let parent = document.querySelector(".parent")




function displayData(data){


    // console.log(data);


    data.forEach((el)=>{
      

        let childDiv = document.createElement("div")

        
        let img = document.createElement("img")
        img.setAttribute("src", el.image)


        let p = document.createElement("p")

        p.innerText = `Price: ${el.price}`

        let category = document.createElement("h3")
        category.innerText =  el.category


        childDiv.append(img, p, category)


      parent.append(childDiv)

    })
    

}