

// fetch("https://fakestoreapi.com/products")
// .then((res)=>{

//     return  res.json()
//        // json also returns a promise 
// })
// .then((data)=>{
//     console.log(data)
// })
// .catch((err)=>{
//     console.log(err)
// })


// async function getData(){

//     let res = await fetch("https://fakestoreapi.com/products")

//    let data = await res.json()

//    console.log(data)

// }

// getData()


// axios("https://fakestoreapi.com/products")
// .then((res)=>{

//     console.log(res.data)
//        // json also returns a promise 
// })


async function getData(){

    let res = await axios("https://fakestoreapi.com/products")

  
   console.log(res.data)

}

getData()