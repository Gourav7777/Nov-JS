// let h1 = document.getElementById("hh");
// console.log(h1);

// let arr = [1, 2, 3, 4];
// console.log(arr);
//   h1.style.color="red"
//   h1.style.backgroundColor ="pink"
//   h1.style.fontSize="50px"
// console.log(h1);

// let para = document.getElementsByClassName("para");

// para[0].style.color ="green"
// para[0].style.backgroundColor ="orange"

// para[0].style.cssText = `
//  color:green;
//  background-color:orange;
// `


// para[1].style.color ="green"
// para[1].style.backgroundColor ="orange"


// let para = document.getElementsByClassName("para");

// for (let item of para) {
  

//      item.style.cssText = `
     
//         color: pink;
//         background-color: green
//      `
    
// }
// console.log(para);


// let para = document.getElementsByTagName("p");


// for (let item of para) {
  

//      item.style.cssText = `
     
//         color: pink;
//         background-color: green
//      `
// }
// console.log(para);




// let el = document.querySelector("#hh")
// let el = document.querySelector("p")


// let el = document.querySelectorAll("p")
// console.log(el)

// let el = document.querySelector("#pp")

// console.log(el.textContent , "TextContent")

// console.log(el.innerText , "Innertext")

// console.log(el.innerHTML)

// // el.innerText = "I am HARRY"

// el.innerHTML = " <div><p>I am inner para</p></div> "
// el.textContent = "I am HARRY"


// let el = document.querySelector("a")

// // console.log(el);
// console.log(el.getAttribute("href"));
// console.log(el.getAttribute("id"));
// el.setAttribute("href", "https://github.com")

let img = document.querySelector("img")

let images = ["https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8",

    "https://plus.unsplash.com/premium_photo-1668612078695-48b09fd23398?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8",
    "https://images.unsplash.com/photo-1762115960405-be316e817080?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0fHx8ZW58MHx8fHx8",
    "https://plus.unsplash.com/premium_photo-1751107029616-6428f406bfb5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMXx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1764617755316-ffb5ff87c2d7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMnx8fGVufDB8fHx8fA%3D%3D"
]
let i =0

let idd = setInterval(()=>{

    img.setAttribute("src", images[i])
    i++

    if(i==images.length){
        i=0
    }
     
},2000)


setTimeout(()=>{


    clearInterval(idd)
},20000)
